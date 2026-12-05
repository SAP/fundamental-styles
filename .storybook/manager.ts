import { addons } from 'storybook/manager-api';
import './custom/addons/theme-switcher/register.js';
import './custom/addons/view-options/register.js';
import fundamentalTheme from '../packages/storybook/src/lib/fundamentals.js';

addons.setConfig({
  sidebar: {
    showRoots: false
  },
  theme: fundamentalTheme
});
