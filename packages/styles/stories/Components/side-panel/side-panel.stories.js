import collapsedExampleHtml from './collapsed.example.html?raw';
import expandedExampleHtml from './expanded.example.html?raw';
import contentPanelExampleHtml from './content-panel.example.html?raw';
import compactExampleHtml from './compact.example.html?raw';
import mobileExampleHtml from './mobile.example.html?raw';
import statesExampleHtml from './states.example.html?raw';
import overflowMenuExampleHtml from './overflow-menu.example.html?raw';
import leftExampleHtml from './left.example.html?raw';
import singleActionExampleHtml from './single-action.example.html?raw';
import mobileOpenExampleHtml from './mobile-open.example.html?raw';
import mobileSingleActionExampleHtml from './mobile-single-action.example.html?raw';
import expandedStatesExampleHtml from './expanded-states.example.html?raw';
import badgesExampleHtml from './badges.example.html?raw';
import '../../../src/side-panel.scss';
import '../../../src/icon.scss';
import '../../../src/menu.scss';

export default {
    title: 'Components/Side Panel',
    parameters: {
        description: `
The Side Panel is a vertical action bar anchored to the start or end edge of a layout. It can show a content panel beside the bar, expand into a rail with labels, and turn into a bottom tab bar on phones.

> The component is JS-driven in frameworks such as fundamental-ngx (open/closed state, resizing, overflow handling and roving focus are handled by script). The examples below are static CSS state snapshots that show how each state looks.

## Anatomy
<ul>
  <li>**<code>.fd-side-panel</code>**: root. Side modifiers **<code>--right</code>** / **<code>--left</code>** anchor it to an edge; **<code>--open</code>** shows the content panel, **<code>--expanded</code>** turns the bar into a rail with labels, **<code>--mobile</code>** renders the phone tab bar and **<code>.is-compact</code>** applies compact density.</li>
  <li>**<code>.fd-side-panel\\_\\_main-container</code>**: the page content next to the panel.</li>
  <li>**<code>.fd-side-panel\\_\\_region</code>**: landmark wrapper around the action bar and the content panel.</li>
  <li>**<code>.fd-side-panel\\_\\_action-bar</code>**: the bar. It contains the navigation arrow (**<code>.fd-side-panel\\_\\_nav-arrow</code>**) and the toolbar (**<code>.fd-side-panel\\_\\_toolbar</code>** &gt; **<code>.fd-side-panel\\_\\_list</code>**) with its action items.</li>
  <li>**<code>.fd-side-panel\\_\\_action-container</code>**: one row per item. Use **<code>.is-active</code>** on the container and on **<code>.fd-side-panel\\_\\_action</code>** for the selected item, **<code>.is-disabled</code>** for a disabled one.</li>
  <li>**<code>.fd-side-panel\\_\\_action-badge</code>**: attention dot (**<code>\\_\\_action-badge-dot</code>**) with an optional count (**<code>\\_\\_action-badge-count</code>**).</li>
  <li>**<code>.fd-side-panel\\_\\_content-panel</code>**: header (**<code>\\_\\_content-panel-header</code>**, **<code>\\_\\_content-panel-title</code>**, **<code>\\_\\_content-panel-close</code>**) and body (**<code>\\_\\_content-panel-body</code>**).</li>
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

export const OverflowMenu = () => overflowMenuExampleHtml;

OverflowMenu.storyName = 'Overflow Menu';
OverflowMenu.parameters = {
    docs: {
        description: {
            story: 'Items that do not fit the bar move into an overflow menu (`fd-menu`) opened by the overflow toggle (`is-open`). Items with an attention dot or a count show them at the end of the row (`fd-side-panel__overflow-menu-indicator`; a cleared dot is `is-hidden`). The menu is rendered outside the panel, so it carries the `fd-side-panel__overflow-menu-body` class plus a side (`--right` / `--left`) and density (`--cozy` / `--compact`) modifier, which shift it flush against the bar.'
        }
    }
};

export const States = () => statesExampleHtml;

States.storyName = 'States';
States.parameters = {
    docs: {
        description: {
            story: 'Interaction states. The `is-hover` and `is-focus` classes (and `is-focused` on the item row, which frameworks set for the roving focus) are for demo purposes: apply `is-hover` to an item row (`fd-side-panel__action-container`), the navigation arrow or the overflow toggle, and `is-focus` to the navigation arrow. The selected item uses `is-active`, a disabled item `is-disabled`. The close button of the content panel takes `is-hover` and `is-focus` too.'
        }
    }
};

export const ExpandedRailStates = () => expandedStatesExampleHtml;

ExpandedRailStates.storyName = 'Expanded States';
ExpandedRailStates.parameters = {
    docs: {
        description: {
            story: 'The expanded rail in its states: active (`is-active`), hover (`is-hover`), focus (`is-focused`), disabled (`is-disabled`), an item with a badge, a label that is truncated with an ellipsis and the overflow row with its Show more label.'
        }
    }
};

export const Badges = () => badgesExampleHtml;

Badges.parameters = {
    docs: {
        description: {
            story: 'An item badge (`fd-side-panel__action-badge`) is an attention dot (`__action-badge-dot`) with an optional count (`__action-badge-count`). Omit the count for a dot only, add `is-hidden` to the dot for a count only, and use `9+` for large counts. The badge is shown in the bar, in the expanded rail and on the overflow toggle.'
        }
    }
};

export const Compact = () => compactExampleHtml;

Compact.parameters = {
    docs: {
        description: {
            story: 'Compact density (`is-compact`) uses a 4rem wide bar with smaller actions, collapsed and with the content panel open.'
        }
    }
};

export const LeftSide = () => leftExampleHtml;

LeftSide.storyName = 'Left Side';
LeftSide.parameters = {
    docs: {
        description: {
            story: 'With `fd-side-panel--left` the panel is anchored to the start edge. The DOM order is bar, content panel, then the main content, so the tab order follows the visual order. The arrows point the other way.'
        }
    }
};

export const SingleAction = () => singleActionExampleHtml;

SingleAction.storyName = 'Single Action';
SingleAction.parameters = {
    docs: {
        description: {
            story: 'With a single item (`fd-side-panel--single-action`) the bar has only the navigation arrow. When the panel is open, the bar is hidden, the content panel takes the full expanded width and the arrow moves into its header as the close button.'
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

export const MobileOpen = () => mobileOpenExampleHtml;

MobileOpen.storyName = 'Mobile Open';
MobileOpen.parameters = {
    docs: {
        description: {
            story: 'On phones, `fd-side-panel--mobile` with `fd-side-panel--open` shows the content panel full screen above the tab bar, with a title and a close button in the header.'
        }
    }
};

export const MobileSingleAction = () => mobileSingleActionExampleHtml;

MobileSingleAction.storyName = 'Mobile Single Action';
MobileSingleAction.parameters = {
    docs: {
        description: {
            story: 'A single item on a phone: the closed bar is one row (arrow and label) that opens the panel. When open, the bar is hidden and the whole header (down arrow and title) is the button that closes it.'
        }
    }
};
