import lernaJson from '../../../../lerna.json';
import { Button } from 'storybook/internal/components';
import { styled } from 'storybook/theming/emotion';
import { GithubIcon } from '@storybook/icons';

const StyledSpan = styled.span(({ theme }) => ({
    fontSize: theme.typography.size.s1,
    marginLeft: 10
}));

const StyledGhButtonContainer = styled.div`
    display: inline-block;

    > a {
        padding-top: 0;
        padding-bottom: 0;
        margin-top: 6px;
    }
`;

export default () => (
    <StyledGhButtonContainer>
        <Button asChild variant="ghost" padding="small" ariaLabel="GitHub">
            <a
                href={`https://github.com/SAP/fundamental-styles/tree/v${lernaJson.version}`}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
            >
                <GithubIcon />
                <StyledSpan>{`v${lernaJson.version}`}</StyledSpan>
            </a>
        </Button>
    </StyledGhButtonContainer>
);
