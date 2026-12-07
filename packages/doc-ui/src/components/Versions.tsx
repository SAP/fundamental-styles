import { previousVersions } from 'fundamental-styles/configuration';

const Versions = () => {
    return (
        <details className="fddocs-versions">
            <summary>Versions</summary>
            <ul>
                {previousVersions.map(({ url, version }) => (
                    <li key={version}>
                        <a href={url} target="_blank" rel="noopener noreferrer">
                            {version}
                        </a>
                    </li>
                ))}
            </ul>
        </details>
    );
};

Versions.displayName = 'Versions';

export default Versions;
