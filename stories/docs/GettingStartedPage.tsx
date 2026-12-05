import LinkTo from '@storybook/addon-links/react';
import { IntroductionPage, SAPContainer } from 'fundamental-styles/doc-ui';
import './getting-started.scss';

const componentLinks = [
    { title: 'SAP Design / Components/Buttons/Button', label: 'Button', description: 'Actions and calls to action' },
    { title: 'SAP Design / Components/Link', label: 'Link', description: 'Navigation between pages and destinations' },
    { title: 'SAP Design / Components/Forms/Input', label: 'Input', description: 'Text entry and form fields' },
    { title: 'SAP Design / Components/Forms/Checkbox', label: 'Checkbox', description: 'Selections in forms and settings' },
    { title: 'SAP Design / Components/Select', label: 'Select', description: 'Choose from a list of options' },
    { title: 'SAP Design / Components/Menu', label: 'Menu', description: 'Actions and navigation choices' },
    { title: 'SAP Design / Components/Table', label: 'Table', description: 'Structured data and row actions' },
    { title: 'SAP Design / Components/Side Navigation', label: 'Side Navigation', description: 'Move between sections of an application' },
    { title: 'SAP Design / Components/Dialog', label: 'Dialog', description: 'Focused tasks and confirmations' },
    { title: 'SAP Design / Components/Message Strip', label: 'Message Strip', description: 'Status and contextual feedback' },
    { title: 'SAP Design / Components/Avatar', label: 'Avatar', description: 'People, groups, and identity' }
];

const GettingStartedPage = () => (
    <SAPContainer>
        <IntroductionPage>
            <main className="fd-getting-started">
                <header className="fd-getting-started__hero">
                    <p className="fd-getting-started__eyebrow">Fundamental Library Styles</p>
                    <h1>Build with SAP Fiori components</h1>
                    <p>Explore live examples, compare component states, and find the markup and styles you need to get started.</p>
                </header>

                <section aria-labelledby="fd-getting-started-components">
                    <div className="fd-getting-started__section-heading">
                        <div>
                            <h2 id="fd-getting-started-components">Explore components</h2>
                            <p>Open a component to see its examples and usage guidance.</p>
                        </div>
                        <a className="fd-getting-started__text-link" href="https://github.com/SAP/fundamental-styles/tree/main/docs/components" target="_blank" rel="noreferrer">
                            Browse component reference <span aria-hidden="true">↗</span>
                        </a>
                    </div>

                    <div className="fd-getting-started__grid">
                        {componentLinks.map(({ title, label, description }) => (
                            <LinkTo key={title} title={title} name="Docs" className="fd-getting-started__card">
                                <span className="fd-getting-started__card-title">{label}</span>
                                <span className="fd-getting-started__card-description">{description}</span>
                                <span className="fd-getting-started__card-arrow" aria-hidden="true">→</span>
                            </LinkTo>
                        ))}
                    </div>
                </section>

                <section className="fd-getting-started__resources" aria-labelledby="fd-getting-started-resources">
                    <h2 id="fd-getting-started-resources">Guides and project resources</h2>
                    <div className="fd-getting-started__resource-links">
                        <a href="https://github.com/SAP/fundamental-styles#readme" target="_blank" rel="noreferrer">Full README <span aria-hidden="true">↗</span></a>
                        <a href="https://github.com/SAP/fundamental-styles/wiki/Contribution-Guidelines" target="_blank" rel="noreferrer">Contribution guidelines <span aria-hidden="true">↗</span></a>
                        <a href="https://github.com/SAP/fundamental-styles/wiki/Development-Guidelines" target="_blank" rel="noreferrer">Development guidelines <span aria-hidden="true">↗</span></a>
                    </div>
                </section>
            </main>
        </IntroductionPage>
    </SAPContainer>
);

export default GettingStartedPage;
