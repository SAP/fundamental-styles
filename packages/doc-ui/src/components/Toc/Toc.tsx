import {useEffect, useRef, useState} from 'react';
import tocbot from 'tocbot';
import './toc.scss';

const HEADING_SELECTOR = 'h2, h3, h4';
const IGNORE_SELECTOR = '.fddocs-community *, .fddocs-footer *, .sbdocs-preview *, .docs-story *';

const Toc = () => {
    const tocRef = useRef<HTMLElement>(null);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const wrapper = document.querySelector('.sbdocs-wrapper');
        if (!wrapper || !tocRef.current) return;

        let cleanupScrollSpy: (() => void) | null = null;
        let buildTimer: ReturnType<typeof setTimeout> | null = null;
        let linkController: AbortController | null = null;
        let tocbotInitialized = false;

        const destroyTocbot = () => {
            if (!tocbotInitialized) return;
            try { tocbot.destroy(); } catch { /* noop */ }
            tocbotInitialized = false;
        };

        const buildToc = () => {
            if (buildTimer !== null) {
                clearTimeout(buildTimer);
                buildTimer = null;
            }
            cleanupScrollSpy?.();
            linkController?.abort();

            destroyTocbot();
            if (tocRef.current) tocRef.current.innerHTML = '';

            tocbot.init({
                tocSelector: '.js-toc',
                contentSelector: '.sbdocs-wrapper',
                headingSelector: HEADING_SELECTOR,
                ignoreSelector: IGNORE_SELECTOR,
                orderedList: true,
                collapseDepth: 2,
                hasInnerContainers: true
            });
            tocbotInitialized = true;
            document.querySelectorAll('.toc-link').forEach((x) => x.setAttribute('target', '_self'));

            const tocHtml = tocRef.current?.innerHTML || '';
            destroyTocbot();
            if (tocRef.current) {
                tocRef.current.innerHTML = tocHtml;
            }

            linkController = new AbortController();
            tocRef.current?.querySelectorAll('.toc-link').forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const href = link.getAttribute('href');
                    if (href) {
                        const targetId = href.replace('#', '');
                        const targetElement = document.getElementById(targetId);
                        if (targetElement) {
                            // Use scrollIntoView with block: 'start' to respect scroll-margin-top
                            targetElement.scrollIntoView({
                                behavior: 'smooth',
                                block: 'start'
                            });
                            setIsOpen(false);
                        }
                    }
                }, {signal: linkController?.signal});
            });

            cleanupScrollSpy = setupScrollSpy(wrapper);
        };

        const scheduleBuild = () => {
            if (buildTimer !== null) clearTimeout(buildTimer);
            buildTimer = setTimeout(buildToc, 200);
        };

        const setupScrollSpy = (container: Element) => {
            const getHeadings = () => Array.from(
                container.querySelectorAll(HEADING_SELECTOR)
            ).filter(h => !h.matches(IGNORE_SELECTOR) && h.id) as HTMLElement[];

            const scrollContainer = container.closest('.os-viewport') || window;
            const topOffset = 64;

            const updateActive = () => {
                const headings = getHeadings();
                if (headings.length === 0) return;

                // Find the heading closest to the top offset (within a reasonable range)
                let activeId = '';
                let closestDistance = Infinity;

                for (const heading of headings) {
                    const rect = heading.getBoundingClientRect();
                    const distance = Math.abs(rect.top - topOffset);

                    // Only consider headings that are above or near the topOffset (within reasonable range)
                    if (rect.top <= topOffset + 50 && distance < closestDistance) {
                        closestDistance = distance;
                        activeId = heading.id;
                    }
                }

                tocRef.current?.querySelectorAll('.toc-link').forEach(link => {
                    const href = link.getAttribute('href');
                    if (activeId && href === `#${activeId}`) {
                        link.classList.add('is-active-link');
                    } else {
                        link.classList.remove('is-active-link');
                    }
                });
            };

            scrollContainer.addEventListener('scroll', updateActive, { passive: true });
            updateActive(); // Set initial state

            // Store cleanup ref
            return () => scrollContainer.removeEventListener('scroll', updateActive);
        };

        const mutationObserver = new MutationObserver((mutations) => {
            const headingsChanged = mutations.some(({target, addedNodes}) => {
                const targetElement = target instanceof Element ? target : target.parentElement;
                if (!targetElement || tocRef.current?.contains(targetElement)) return false;
                if (targetElement.closest(HEADING_SELECTOR)) return true;

                return Array.from(addedNodes).some(node =>
                    node instanceof Element && (node.matches(HEADING_SELECTOR) || node.querySelector(HEADING_SELECTOR))
                );
            });

            if (headingsChanged) scheduleBuild();
        });

        mutationObserver.observe(wrapper, { childList: true, subtree: true, characterData: true });
        scheduleBuild();

        return () => {
            if (buildTimer !== null) clearTimeout(buildTimer);
            mutationObserver.disconnect();
            linkController?.abort();
            cleanupScrollSpy?.();
            destroyTocbot();
        };
    }, []);

    return (
        <div className="fddocs-toc">
            <button
                className="fddocs-toc__toggle"
                type="button"
                aria-expanded={isOpen}
                aria-controls="fddocs-page-contents"
                onClick={() => setIsOpen(open => !open)}
            >
                Contents
                <span className="fddocs-toc__chevron" aria-hidden="true"/>
            </button>
            <nav
                id="fddocs-page-contents"
                ref={tocRef}
                className={['js-toc', 'toc', isOpen && 'is-open'].filter(Boolean).join(' ')}
                aria-label="On this page"
            />
        </div>
    );
};

Toc.displayName = 'Toc';

export default Toc;
