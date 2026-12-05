import GithubLink from './GithubLink';
import Versions from './Versions';

const Header = () => {
    return (
        <nav className="fddocs-doc-links" aria-label="Documentation resources">
            <Versions />
            <GithubLink />
        </nav>
    );
};

Header.displayName = 'Header';

export default Header;
