import collapsedExampleHtml from './collapsed.example.html?raw';
import expandedExampleHtml from './expanded.example.html?raw';
import contentPanelExampleHtml from './content-panel.example.html?raw';
import compactExampleHtml from './compact.example.html?raw';
import mobileExampleHtml from './mobile.example.html?raw';
import '../../../src/side-panel.scss';
import '../../../src/icon.scss';

export default {
    title: 'Components/Side Panel',
    parameters: {
        description: `
The Side Panel is a vertical action bar anchored to the start or end edge of a layout. It can show a content panel beside the bar, expand into a rail with labels, and turn into a bottom tab bar on phones.

> The component is JS-driven in frameworks such as fundamental-ngx (open/closed state, resizing, overflow handling and roving focus are handled by script). The examples below are static CSS state snapshots that show how each state looks.

## Anatomy
<ul>
  <li>**<code>.fd-side-panel</code>**: root. Side modifiers **<code>--right</code>** / **<code>--left</code>** anchor it to an edge; **<code>--open</code>** shows the content panel, **<code>--expanded</code>** turns the bar into a rail with labels, **<code>--mobile</code>** renders the phone tab bar and **<code>.is-compact</code>** applies compact density.</li>
  <li>**<code>.fd-side-panel__main-container</code>**: the page content next to the panel.</li>
  <li>**<code>.fd-side-panel__region</code>**: landmark wrapper around the action bar and the content panel.</li>
  <li>**<code>.fd-side-panel__action-bar</code>**: the bar. It contains the navigation arrow (**<code>.fd-side-panel__nav-arrow</code>**) and the toolbar (**<code>.fd-side-panel__toolbar</code>** &gt; **<code>.fd-side-panel__list</code>**) with its action items.</li>
  <li>**<code>.fd-side-panel__action-container</code>**: one row per item. Use **<code>.is-active</code>** on the container and on **<code>.fd-side-panel__action</code>** for the selected item, **<code>.is-disabled</code>** for a disabled one.</li>
  <li>**<code>.fd-side-panel__action-badge</code>**: attention dot (**<code>__action-badge-dot</code>**) with an optional count (**<code>__action-badge-count</code>**).</li>
  <li>**<code>.fd-side-panel__content-panel</code>**: header (**<code>__content-panel-header</code>**, **<code>__content-panel-title</code>**, **<code>__content-panel-close</code>**) and body (**<code>__content-panel-body</code>**).</li>
</ul>
`
    }
};

export const Collapsed = () => collapsedExampleHtml;

Collapsed.parameters = {
    docs: {
        description: {
            story: 'The default collapsed bar anchored to the right edge: navigation arrow, an active item, an item with a badge dot and count, a disabled item and the overflow toggle.'
        }
    }
};

export const Expanded = () => expandedExampleHtml;

Expanded.parameters = {
    docs: {
        description: {
            story: 'The expanded rail (`fd-side-panel--expanded`) shows a label next to each icon.'
        }
    }
};

export const ContentPanel = () => contentPanelExampleHtml;

ContentPanel.storyName = 'Content Panel';
ContentPanel.parameters = {
    docs: {
        description: {
            story: 'With `fd-side-panel--open` the content panel sits flush beside the bar. The panel width defaults to 15.75rem and can be overridden with the `--fd-side-panel-content-panel-width` custom property.'
        }
    }
};

export const Compact = () => compactExampleHtml;

Compact.parameters = {
    docs: {
        description: {
            story: 'Compact density (`is-compact`) uses a 4rem wide bar with smaller actions.'
        }
    }
};

export const Mobile = () => mobileExampleHtml;

Mobile.parameters = {
    docs: {
        description: {
            story: 'On phones (`fd-side-panel--mobile`) the bar becomes a bottom tab bar with labels under the icons.'
        }
    }
};
