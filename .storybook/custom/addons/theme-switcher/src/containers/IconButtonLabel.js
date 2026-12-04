import { styled } from 'storybook/theming/emotion';

const IconButtonLabel = styled.div(({ theme }) => ({
    fontSize: theme.typography.size.s2 - 1,
    marginLeft: 10
}));

export default IconButtonLabel;
