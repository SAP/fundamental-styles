---
component: fd-side-panel
title: Components/Side Panel
category: Components
selector: fd-side-panel
cssFile: side-panel.css
sourcePath: packages/styles/stories/Components/side-panel/side-panel.stories.js
tags: []
dependencies: ["icon","menu","side-panel"]
relatedComponents: ["icon","menu","side-panel"]
stability: stable
---

# Components/Side Panel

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

## Dependencies

This component depends on the following CSS files:

- `icon.css`
- `menu.css`
- `side-panel.css`

## Installation

```bash
npm install fundamental-styles
```

```html
<!-- Include theme -->
<link href="node_modules/fundamental-styles/dist/theming/sap_horizon.css" rel="stylesheet">

<!-- Include component CSS -->
<link href="node_modules/fundamental-styles/dist/side-panel.css" rel="stylesheet">

<!-- Include dependencies -->
<link href="node_modules/fundamental-styles/dist/icon.css" rel="stylesheet">
<link href="node_modules/fundamental-styles/dist/menu.css" rel="stylesheet">
<link href="node_modules/fundamental-styles/dist/side-panel.css" rel="stylesheet">
```

## Basic Usage

```html
<div class="fd-side-panel fd-side-panel--right">
    <div class="fd-side-panel__main-container">

        <h2>Page content</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>

    </div>
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                <button
                    type="button"
                    class="fd-side-panel__nav-arrow"
                    aria-expanded="false"
                    aria-label="Expand"
                    title="Expand"
                    >
                    <span class="sap-icon--slim-arrow-left" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="vertical">
                <ul class="fd-side-panel__list" role="menubar" aria-orientation="vertical" aria-label="Actions">
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-active"
                        aria-expanded="true"
                        aria-label="Home"
                        title="Home"
                        tabindex="0"
                        >
                        <span class="fd-side-panel__action is-active">
                            <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Notifications, 5 new"
                        title="Notifications, 5 new"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--bell" aria-hidden="true"></span>
                            <span class="fd-side-panel__action-badge" aria-hidden="true">
                                <span class="fd-side-panel__action-badge-dot"></span>
                                <span class="fd-side-panel__action-badge-count">
                                    <span class="fd-side-panel__action-badge-count-text">5</span>
                                </span>
                            </span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Settings"
                        title="Settings"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-disabled"
                        aria-expanded="false"
                        aria-label="Add"
                        aria-disabled="true"
                        title="Add"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--add" aria-hidden="true"></span>
                        </span>
                    </li>
                </ul>
                <div class="fd-side-panel__action-container">
                    <button
                        type="button"
                        class="fd-side-panel__overflow-toggle"
                        aria-label="Show more"
                        title="Show more"
                        tabindex="-1"
                        >
                        <span class="sap-icon--overflow" aria-hidden="true"></span>
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>
```

## Modifiers

| Class | Description |
|-------|-------------|
| `fd-side-panel--expanded` | The expanded rail (`fd-side-panel--expanded`) shows a label next to each icon. |
| `fd-side-panel--left` | Items that do not fit the bar move into an overflow menu (`fd-menu`) opened by the overflow toggle (`is-open`) |
| `fd-side-panel--mobile` | On phones (`fd-side-panel--mobile`) the bar becomes a bottom tab bar with labels under the icons. |
| `fd-side-panel--open` | With `fd-side-panel--open` the content panel sits flush beside the bar |
| `fd-side-panel--right` | The default collapsed bar anchored to the right edge: navigation arrow, an active item, an item with a badge dot and count, a disabled item and the overflow toggle. |
| `fd-side-panel--single-action` | With a single item (`fd-side-panel--single-action`) the bar has only the navigation arrow |

## States

| Class | Description |
|-------|-------------|
| `is-active` | Active state |
| `is-compact` | Compact state |
| `is-disabled` | Disabled state |
| `is-focus` | Focus state |
| `is-focused` | Focused state |
| `is-hidden` | Hidden state |
| `is-hover` | Hover state |
| `is-open` | Open state |

## BEM Elements

This component uses the following BEM elements:

- `fd-side-panel__action`
- `fd-side-panel__action-badge`
- `fd-side-panel__action-badge-count`
- `fd-side-panel__action-badge-count-text`
- `fd-side-panel__action-badge-dot`
- `fd-side-panel__action-bar`
- `fd-side-panel__action-container`
- `fd-side-panel__action-icon`
- `fd-side-panel__action-label`
- `fd-side-panel__content-panel`
- `fd-side-panel__content-panel-body`
- `fd-side-panel__content-panel-close`
- `fd-side-panel__content-panel-close--decorative`
- `fd-side-panel__content-panel-header`
- `fd-side-panel__content-panel-header--toggle`
- `fd-side-panel__content-panel-icon`
- `fd-side-panel__content-panel-title`
- `fd-side-panel__list`
- `fd-side-panel__main-container`
- `fd-side-panel__nav-arrow`
- `fd-side-panel__nav-container`
- `fd-side-panel__overflow-menu-body`
- `fd-side-panel__overflow-menu-body--cozy`
- `fd-side-panel__overflow-menu-body--right`
- `fd-side-panel__overflow-menu-count`
- `fd-side-panel__overflow-menu-dot`
- `fd-side-panel__overflow-menu-indicator`
- `fd-side-panel__overflow-toggle`
- `fd-side-panel__region`
- `fd-side-panel__toolbar`

## Related Components

This component works with or depends on:

- `icon`
- `menu`
- `side-panel`

## Design Tokens

Key CSS variables used by this component:

- `--animation-full`
- `--animation-update`
- `--centered`
- `--compact`
- `--cozy`
- `--decorative`
- `--expanded`
- `--fd-side-panel-content-panel-width`
- `--labels-hidden`
- `--leaving`
- `--left`
- `--mobile`
- `--open`
- `--overflow-hidden`
- `--right`

*...and 5 more*

## Examples

### Collapsed

The default collapsed bar anchored to the right edge: navigation arrow, an active item, an item with a badge dot and count, a disabled item and the overflow toggle.

```html
<div class="fd-side-panel fd-side-panel--right">
    <div class="fd-side-panel__main-container">

        <h2>Page content</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>

    </div>
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                <button
                    type="button"
                    class="fd-side-panel__nav-arrow"
                    aria-expanded="false"
                    aria-label="Expand"
                    title="Expand"
                    >
                    <span class="sap-icon--slim-arrow-left" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="vertical">
                <ul class="fd-side-panel__list" role="menubar" aria-orientation="vertical" aria-label="Actions">
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-active"
                        aria-expanded="true"
                        aria-label="Home"
                        title="Home"
                        tabindex="0"
                        >
                        <span class="fd-side-panel__action is-active">
                            <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Notifications, 5 new"
                        title="Notifications, 5 new"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--bell" aria-hidden="true"></span>
                            <span class="fd-side-panel__action-badge" aria-hidden="true">
                                <span class="fd-side-panel__action-badge-dot"></span>
                                <span class="fd-side-panel__action-badge-count">
                                    <span class="fd-side-panel__action-badge-count-text">5</span>
                                </span>
                            </span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Settings"
                        title="Settings"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-disabled"
                        aria-expanded="false"
                        aria-label="Add"
                        aria-disabled="true"
                        title="Add"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--add" aria-hidden="true"></span>
                        </span>
                    </li>
                </ul>
                <div class="fd-side-panel__action-container">
                    <button
                        type="button"
                        class="fd-side-panel__overflow-toggle"
                        aria-label="Show more"
                        title="Show more"
                        tabindex="-1"
                        >
                        <span class="sap-icon--overflow" aria-hidden="true"></span>
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>
```

### Expanded

The expanded rail (`fd-side-panel--expanded`) shows a label next to each icon.

```html
<div class="fd-side-panel fd-side-panel--right fd-side-panel--expanded">
    <div class="fd-side-panel__main-container">

        <h2>Page content</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>

    </div>
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                <button
                    type="button"
                    class="fd-side-panel__nav-arrow"
                    aria-expanded="true"
                    aria-label="Collapse"
                    title="Collapse"
                    >
                    <span class="sap-icon--navigation-right-arrow" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="vertical">
                <ul class="fd-side-panel__list" role="menubar" aria-orientation="vertical" aria-label="Actions">
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-active"
                        aria-expanded="true"
                        aria-label="Home"
                        title="Home"
                        tabindex="0"
                        >
                        <span class="fd-side-panel__action is-active">
                            <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                        </span>
                        <span class="fd-side-panel__action-label" aria-hidden="true">Home</span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Notifications, 5 new"
                        title="Notifications, 5 new"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--bell" aria-hidden="true"></span>
                            <span class="fd-side-panel__action-badge" aria-hidden="true">
                                <span class="fd-side-panel__action-badge-dot"></span>
                                <span class="fd-side-panel__action-badge-count">
                                    <span class="fd-side-panel__action-badge-count-text">5</span>
                                </span>
                            </span>
                        </span>
                        <span class="fd-side-panel__action-label" aria-hidden="true">Notifications</span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Settings"
                        title="Settings"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                        </span>
                        <span class="fd-side-panel__action-label" aria-hidden="true">Settings</span>
                    </li>
                </ul>
                <div class="fd-side-panel__action-container">
                    <button
                        type="button"
                        class="fd-side-panel__overflow-toggle"
                        aria-label="Show more"
                        title="Show more"
                        tabindex="-1"
                        >
                        <span class="sap-icon--overflow" aria-hidden="true"></span>
                    </button>
                    <span class="fd-side-panel__action-label" aria-hidden="true">Show more</span>
                </div>
            </div>
        </div>
    </div>
</div>
```

### Content Panel

With `fd-side-panel--open` the content panel sits flush beside the bar. The panel width defaults to 15.75rem and can be overridden with the `--fd-side-panel-content-panel-width` custom property.

```html
<div class="fd-side-panel fd-side-panel--right fd-side-panel--open">
    <div class="fd-side-panel__main-container">

        <h2>Page content</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>

    </div>
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__content-panel" tabindex="-1" role="region" aria-label="Notifications">
            <div class="fd-side-panel__content-panel-header">
                <span class="fd-side-panel__content-panel-icon sap-icon--bell" aria-hidden="true"></span>
                <span class="fd-side-panel__content-panel-title">Notifications</span>
                <button
                    type="button"
                    class="fd-side-panel__content-panel-close"
                    aria-label="Close"
                    title="Close"
                    >
                    <span class="sap-icon--decline" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__content-panel-body">
                <p>Content of the active action is displayed here.</p>
            </div>
        </div>
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                <button
                    type="button"
                    class="fd-side-panel__nav-arrow"
                    aria-expanded="true"
                    aria-label="Collapse"
                    title="Collapse"
                    >
                    <span class="sap-icon--navigation-right-arrow" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="vertical">
                <ul class="fd-side-panel__list" role="menubar" aria-orientation="vertical" aria-label="Actions">
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Home"
                        title="Home"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-active"
                        aria-expanded="true"
                        aria-label="Notifications, 5 new"
                        title="Notifications, 5 new"
                        tabindex="0"
                        >
                        <span class="fd-side-panel__action is-active">
                            <span class="fd-side-panel__action-icon sap-icon--bell" aria-hidden="true"></span>
                            <span class="fd-side-panel__action-badge" aria-hidden="true">
                                <span class="fd-side-panel__action-badge-dot"></span>
                                <span class="fd-side-panel__action-badge-count">
                                    <span class="fd-side-panel__action-badge-count-text">5</span>
                                </span>
                            </span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Settings"
                        title="Settings"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                        </span>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</div>
```

### Overflow Menu

Items that do not fit the bar move into an overflow menu (`fd-menu`) opened by the overflow toggle (`is-open`). Items with an attention dot or a count show them at the end of the row (`fd-side-panel__overflow-menu-indicator`; a cleared dot is `is-hidden`). The menu is rendered outside the panel, so it carries the `fd-side-panel__overflow-menu-body` class plus a side (`--right` / `--left`) and density (`--cozy` / `--compact`) modifier, which shift it flush against the bar.

```html
<div class="fd-side-panel fd-side-panel--right">
    <div class="fd-side-panel__main-container">

        <h2>Page content</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>

    </div>
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                <button
                    type="button"
                    class="fd-side-panel__nav-arrow"
                    aria-expanded="false"
                    aria-label="Expand"
                    title="Expand"
                    >
                    <span class="sap-icon--slim-arrow-left" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="vertical">
                <ul class="fd-side-panel__list" role="menubar" aria-orientation="vertical" aria-label="Actions">
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-active"
                        aria-expanded="false"
                        aria-label="Home"
                        title="Home"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action is-active">
                            <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Notifications"
                        title="Notifications"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--bell" aria-hidden="true"></span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Settings"
                        title="Settings"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                        </span>
                    </li>
                </ul>
                <div class="fd-side-panel__action-container">
                    <button
                        type="button"
                        class="fd-side-panel__overflow-toggle is-open"
                        aria-haspopup="menu"
                        aria-expanded="true"
                        aria-label="Show less, items need attention"
                        title="Show less, items need attention"
                        tabindex="-1"
                        >
                        <span class="sap-icon--overflow" aria-hidden="true"></span>
                        <span class="fd-side-panel__action-badge" aria-hidden="true">
                            <span class="fd-side-panel__action-badge-dot"></span>
                        </span>
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>
<!-- In an application the menu is portalled next to the toggle. Here it is positioned by hand: the body
class (right + cozy) shifts it by one container padding so it sits flush against the bar. -->
<nav
    class="fd-menu fd-menu--icons fd-side-panel__overflow-menu-body fd-side-panel__overflow-menu-body--right fd-side-panel__overflow-menu-body--cozy"
    aria-label="Actions"

    >
    <ul class="fd-menu__list" role="menu">
        <li class="fd-menu__item" role="presentation">
            <a class="fd-menu__link" href="#" role="menuitem">
                <span class="fd-menu__addon-before"><i class="sap-icon--attachment" role="presentation"></i></span>
                <span class="fd-menu__title">Attachments</span>
                <span class="fd-side-panel__overflow-menu-indicator">
                    <span class="fd-side-panel__overflow-menu-count">(4)</span>
                    <span class="fd-side-panel__overflow-menu-dot" aria-hidden="true"></span>
                </span>
            </a>
        </li>
        <li class="fd-menu__item" role="presentation">
            <a class="fd-menu__link" href="#" role="menuitem">
                <span class="fd-menu__addon-before"><i class="sap-icon--bell" role="presentation"></i></span>
                <span class="fd-menu__title">Alerts</span>
                <span class="fd-side-panel__overflow-menu-indicator">
                    <span class="fd-side-panel__overflow-menu-dot" aria-hidden="true"></span>
                </span>
            </a>
        </li>
        <li class="fd-menu__item" role="presentation">
            <a class="fd-menu__link" href="#" role="menuitem">
                <span class="fd-menu__addon-before"><i class="sap-icon--document" role="presentation"></i></span>
                <span class="fd-menu__title">Reports</span>
                <span class="fd-side-panel__overflow-menu-indicator">
                    <span class="fd-side-panel__overflow-menu-count">(2)</span>
                    <span class="fd-side-panel__overflow-menu-dot is-hidden" aria-hidden="true"></span>
                </span>
            </a>
        </li>
        <li class="fd-menu__item" role="presentation">
            <a class="fd-menu__link is-hover" href="#" role="menuitem">
                <span class="fd-menu__addon-before"><i class="sap-icon--search" role="presentation"></i></span>
                <span class="fd-menu__title">Hover</span>
            </a>
        </li>
        <li class="fd-menu__item" role="presentation">
            <a class="fd-menu__link is-focus" href="#" role="menuitem">
                <span class="fd-menu__addon-before"><i class="sap-icon--edit" role="presentation"></i></span>
                <span class="fd-menu__title">Focus</span>
            </a>
        </li>
        <li class="fd-menu__item" role="presentation">
            <a class="fd-menu__link is-disabled" href="#" role="menuitem" aria-disabled="true" tabindex="-1">
                <span class="fd-menu__addon-before"><i class="sap-icon--add" role="presentation"></i></span>
                <span class="fd-menu__title">Disabled</span>
            </a>
        </li>
    </ul>
</nav>
```

### States

Interaction states. The `is-hover` and `is-focus` classes (and `is-focused` on the item row, which frameworks set for the roving focus) are for demo purposes: apply `is-hover` to an item row (`fd-side-panel__action-container`), the navigation arrow or the overflow toggle, and `is-focus` to the navigation arrow. The selected item uses `is-active`, a disabled item `is-disabled`. The close button of the content panel takes `is-hover` and `is-focus` too.

```html
<div class="fd-side-panel fd-side-panel--right">
    <div class="fd-side-panel__main-container">
        <p>Navigation arrow focus, then items: hover, focus, active, active and hover, disabled</p>
    </div>
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                <button
                    type="button"
                    class="fd-side-panel__nav-arrow is-focus"
                    aria-expanded="false"
                    aria-label="Expand"
                    title="Expand"
                    >
                    <span class="sap-icon--slim-arrow-left" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="vertical">
                <ul class="fd-side-panel__list" role="menubar" aria-orientation="vertical" aria-label="Actions">
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-hover"
                        aria-expanded="false"
                        aria-label="Hover"
                        title="Hover"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--bell" aria-hidden="true"></span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-focused"
                        aria-expanded="false"
                        aria-label="Focus"
                        title="Focus"
                        tabindex="0"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-active"
                        aria-expanded="false"
                        aria-label="Active"
                        title="Active"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action is-active">
                            <span class="fd-side-panel__action-icon sap-icon--edit" aria-hidden="true"></span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-active is-hover"
                        aria-expanded="false"
                        aria-label="Active, hover"
                        title="Active, hover"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action is-active">
                            <span class="fd-side-panel__action-icon sap-icon--search" aria-hidden="true"></span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-disabled"
                        aria-expanded="false"
                        aria-label="Disabled"
                        title="Disabled"
                        aria-disabled="true"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--add" aria-hidden="true"></span>
                        </span>
                    </li>
                </ul>
                <div class="fd-side-panel__action-container">
                    <button
                        type="button"
                        class="fd-side-panel__overflow-toggle"
                        aria-label="Show more"
                        title="Show more"
                        tabindex="-1"
                        >
                        <span class="sap-icon--overflow" aria-hidden="true"></span>
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>

<div class="fd-side-panel fd-side-panel--right">
    <div class="fd-side-panel__main-container">
        <p>Navigation arrow hover and overflow toggle hover</p>
    </div>
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                <button
                    type="button"
                    class="fd-side-panel__nav-arrow is-hover"
                    aria-expanded="false"
                    aria-label="Expand"
                    title="Expand"
                    >
                    <span class="sap-icon--slim-arrow-left" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="vertical">
                <ul class="fd-side-panel__list" role="menubar" aria-orientation="vertical" aria-label="Actions">
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Regular"
                        title="Regular"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Settings"
                        title="Settings"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                        </span>
                    </li>
                </ul>
                <div class="fd-side-panel__action-container is-hover">
                    <button
                        type="button"
                        class="fd-side-panel__overflow-toggle is-hover"
                        aria-label="Show more"
                        title="Show more"
                        tabindex="-1"
                        >
                        <span class="sap-icon--overflow" aria-hidden="true"></span>
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>

<div class="fd-side-panel fd-side-panel--right">
    <div class="fd-side-panel__main-container">
        <p>Overflow toggle focus (row ring)</p>
    </div>
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                <button
                    type="button"
                    class="fd-side-panel__nav-arrow"
                    aria-expanded="false"
                    aria-label="Expand"
                    title="Expand"
                    >
                    <span class="sap-icon--slim-arrow-left" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="vertical">
                <ul class="fd-side-panel__list" role="menubar" aria-orientation="vertical" aria-label="Actions">
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Regular"
                        title="Regular"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Settings"
                        title="Settings"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                        </span>
                    </li>
                </ul>
                <div class="fd-side-panel__action-container is-focused">
                    <button
                        type="button"
                        class="fd-side-panel__overflow-toggle"
                        aria-label="Show more"
                        title="Show more"
                        tabindex="-1"
                        >
                        <span class="sap-icon--overflow" aria-hidden="true"></span>
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>

<div class="fd-side-panel fd-side-panel--right fd-side-panel--open">
    <div class="fd-side-panel__main-container">
        <p>Content panel: close button hover</p>
    </div>
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__content-panel" tabindex="-1" role="region" aria-label="Notifications">
            <div class="fd-side-panel__content-panel-header">
                <span class="fd-side-panel__content-panel-icon sap-icon--bell" aria-hidden="true"></span>
                <span class="fd-side-panel__content-panel-title">Notifications</span>
                <button type="button" class="fd-side-panel__content-panel-close is-hover" aria-label="Close" title="Close">
                    <span class="sap-icon--decline" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__content-panel-body">
                <p>Content of the active action is displayed here.</p>
            </div>
        </div>
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                <button
                    type="button"
                    class="fd-side-panel__nav-arrow"
                    aria-expanded="true"
                    aria-label="Collapse"
                    title="Collapse"
                    >
                    <span class="sap-icon--navigation-right-arrow" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="vertical">
                <ul class="fd-side-panel__list" role="menubar" aria-orientation="vertical" aria-label="Actions">
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Home"
                        title="Home"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-active"
                        aria-expanded="true"
                        aria-label="Notifications, 5 new"
                        title="Notifications, 5 new"
                        tabindex="0"
                        >
                        <span class="fd-side-panel__action is-active">
                            <span class="fd-side-panel__action-icon sap-icon--bell" aria-hidden="true"></span>
                            <span class="fd-side-panel__action-badge" aria-hidden="true">
                                <span class="fd-side-panel__action-badge-dot"></span>
                                <span class="fd-side-panel__action-badge-count">
                                    <span class="fd-side-panel__action-badge-count-text">5</span>
                                </span>
                            </span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Settings"
                        title="Settings"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                        </span>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</div>

<div class="fd-side-panel fd-side-panel--right fd-side-panel--open">
    <div class="fd-side-panel__main-container">
        <p>Content panel: close button focus</p>
    </div>
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__content-panel" tabindex="-1" role="region" aria-label="Notifications">
            <div class="fd-side-panel__content-panel-header">
                <span class="fd-side-panel__content-panel-icon sap-icon--bell" aria-hidden="true"></span>
                <span class="fd-side-panel__content-panel-title">Notifications</span>
                <button type="button" class="fd-side-panel__content-panel-close is-focus" aria-label="Close" title="Close">
                    <span class="sap-icon--decline" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__content-panel-body">
                <p>Content of the active action is displayed here.</p>
            </div>
        </div>
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                <button
                    type="button"
                    class="fd-side-panel__nav-arrow"
                    aria-expanded="true"
                    aria-label="Collapse"
                    title="Collapse"
                    >
                    <span class="sap-icon--navigation-right-arrow" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="vertical">
                <ul class="fd-side-panel__list" role="menubar" aria-orientation="vertical" aria-label="Actions">
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Home"
                        title="Home"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-active"
                        aria-expanded="true"
                        aria-label="Notifications, 5 new"
                        title="Notifications, 5 new"
                        tabindex="0"
                        >
                        <span class="fd-side-panel__action is-active">
                            <span class="fd-side-panel__action-icon sap-icon--bell" aria-hidden="true"></span>
                            <span class="fd-side-panel__action-badge" aria-hidden="true">
                                <span class="fd-side-panel__action-badge-dot"></span>
                                <span class="fd-side-panel__action-badge-count">
                                    <span class="fd-side-panel__action-badge-count-text">5</span>
                                </span>
                            </span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Settings"
                        title="Settings"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                        </span>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</div>
```

### Expanded States

The expanded rail in its states: active (`is-active`), hover (`is-hover`), focus (`is-focused`), disabled (`is-disabled`), an item with a badge, a label that is truncated with an ellipsis and the overflow row with its Show more label.

```html
<div>
    <p>Cozy, right</p>

    <div class="fd-side-panel fd-side-panel--right fd-side-panel--expanded">
        <div class="fd-side-panel__main-container">
            <p>Active, hover, focus, disabled, a badge, a truncated label and the overflow row</p>
        </div>
        <div class="fd-side-panel__region" role="region" aria-label="Side panel">
            <div class="fd-side-panel__action-bar">
                <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                    <button
                        type="button"
                        class="fd-side-panel__nav-arrow"
                        aria-expanded="true"
                        aria-label="Collapse"
                        title="Collapse"
                        >
                        <span class="sap-icon--navigation-right-arrow" aria-hidden="true"></span>
                    </button>
                </div>
                <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="vertical">
                    <ul class="fd-side-panel__list" role="menubar" aria-orientation="vertical" aria-label="Actions">
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container is-active"
                            aria-expanded="true"
                            aria-label="Active"
                            title="Active"
                            tabindex="0"
                            >
                            <span class="fd-side-panel__action is-active">
                                <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                            </span>
                            <span class="fd-side-panel__action-label" aria-hidden="true">Active</span>
                        </li>
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container is-hover"
                            aria-expanded="false"
                            aria-label="Hover"
                            title="Hover"
                            tabindex="-1"
                            >
                            <span class="fd-side-panel__action">
                                <span class="fd-side-panel__action-icon sap-icon--bell" aria-hidden="true"></span>
                            </span>
                            <span class="fd-side-panel__action-label" aria-hidden="true">Hover</span>
                        </li>
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container is-focused"
                            aria-expanded="false"
                            aria-label="Focus"
                            title="Focus"
                            tabindex="-1"
                            >
                            <span class="fd-side-panel__action">
                                <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                            </span>
                            <span class="fd-side-panel__action-label" aria-hidden="true">Focus</span>
                        </li>
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container is-disabled"
                            aria-expanded="false"
                            aria-label="Disabled"
                            title="Disabled"
                            aria-disabled="true"
                            tabindex="-1"
                            >
                            <span class="fd-side-panel__action">
                                <span class="fd-side-panel__action-icon sap-icon--add" aria-hidden="true"></span>
                            </span>
                            <span class="fd-side-panel__action-label" aria-hidden="true">Disabled</span>
                        </li>
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container"
                            aria-expanded="false"
                            aria-label="A very long action label that gets truncated, 12 new"
                            title="A very long action label that gets truncated, 12 new"
                            tabindex="-1"
                            >
                            <span class="fd-side-panel__action">
                                <span class="fd-side-panel__action-icon sap-icon--email" aria-hidden="true"></span>
                                <span class="fd-side-panel__action-badge" aria-hidden="true">
                                    <span class="fd-side-panel__action-badge-dot"></span>
                                    <span class="fd-side-panel__action-badge-count">
                                        <span class="fd-side-panel__action-badge-count-text">12</span>
                                    </span>
                                </span>
                            </span>
                            <span class="fd-side-panel__action-label" aria-hidden="true">A very long action label that gets truncated</span>
                        </li>
                    </ul>
                    <div class="fd-side-panel__action-container">
                        <button
                            type="button"
                            class="fd-side-panel__overflow-toggle"
                            aria-label="Show more"
                            title="Show more"
                            tabindex="-1"
                            >
                            <span class="sap-icon--overflow" aria-hidden="true"></span>
                        </button>
                        <span class="fd-side-panel__action-label" aria-hidden="true">Show more</span>
                    </div>
                </div>
            </div>
        </div>
    </div>

</div>
```

### Badges

An item badge (`fd-side-panel__action-badge`) is an attention dot (`__action-badge-dot`) with an optional count (`__action-badge-count`). Omit the count for a dot only, add `is-hidden` to the dot for a count only, and use `9+` for large counts. The badge is shown in the bar, in the expanded rail and on the overflow toggle.

```html
<div>
    <p>Cozy, collapsed</p>

    <div class="fd-side-panel fd-side-panel--right">
        <div class="fd-side-panel__main-container">
            <p>Dot and count, dot only, count only, a large count and no badge</p>
        </div>
        <div class="fd-side-panel__region" role="region" aria-label="Side panel">
            <div class="fd-side-panel__action-bar">
                <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                    <button
                        type="button"
                        class="fd-side-panel__nav-arrow"
                        aria-expanded="false"
                        aria-label="Expand"
                        title="Expand"
                        >
                        <span class="sap-icon--slim-arrow-left" aria-hidden="true"></span>
                    </button>
                </div>
                <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="vertical">
                    <ul class="fd-side-panel__list" role="menubar" aria-orientation="vertical" aria-label="Actions">
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container is-active"
                            aria-expanded="true"
                            aria-label="Dot and count, 5 new"
                            title="Dot and count, 5 new"
                            tabindex="0"
                            >
                            <span class="fd-side-panel__action is-active">
                                <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                                <span class="fd-side-panel__action-badge" aria-hidden="true">
                                    <span class="fd-side-panel__action-badge-dot"></span>
                                    <span class="fd-side-panel__action-badge-count">
                                        <span class="fd-side-panel__action-badge-count-text">5</span>
                                    </span>
                                </span>
                            </span>
                        </li>
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container"
                            aria-expanded="false"
                            aria-label="Dot only, needs attention"
                            title="Dot only, needs attention"
                            tabindex="-1"
                            >
                            <span class="fd-side-panel__action">
                                <span class="fd-side-panel__action-icon sap-icon--bell" aria-hidden="true"></span>
                                <span class="fd-side-panel__action-badge" aria-hidden="true">
                                    <span class="fd-side-panel__action-badge-dot"></span>
                                </span>
                            </span>
                        </li>
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container"
                            aria-expanded="false"
                            aria-label="Count only, 12 new"
                            title="Count only, 12 new"
                            tabindex="-1"
                            >
                            <span class="fd-side-panel__action">
                                <span class="fd-side-panel__action-icon sap-icon--email" aria-hidden="true"></span>
                                <span class="fd-side-panel__action-badge" aria-hidden="true">
                                    <span class="fd-side-panel__action-badge-dot is-hidden"></span>
                                    <span class="fd-side-panel__action-badge-count">
                                        <span class="fd-side-panel__action-badge-count-text">12</span>
                                    </span>
                                </span>
                            </span>
                        </li>
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container"
                            aria-expanded="false"
                            aria-label="Large count, more than 9 new"
                            title="Large count, more than 9 new"
                            tabindex="-1"
                            >
                            <span class="fd-side-panel__action">
                                <span class="fd-side-panel__action-icon sap-icon--document" aria-hidden="true"></span>
                                <span class="fd-side-panel__action-badge" aria-hidden="true">
                                    <span class="fd-side-panel__action-badge-dot"></span>
                                    <span class="fd-side-panel__action-badge-count">
                                        <span class="fd-side-panel__action-badge-count-text">9+</span>
                                    </span>
                                </span>
                            </span>
                        </li>
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container"
                            aria-expanded="false"
                            aria-label="No badge"
                            title="No badge"
                            tabindex="-1"
                            >
                            <span class="fd-side-panel__action">
                                <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                            </span>
                        </li>
                    </ul>
                    <div class="fd-side-panel__action-container">
                        <button
                            type="button"
                            class="fd-side-panel__overflow-toggle"
                            aria-label="Show more"
                            title="Show more"
                            tabindex="-1"
                            >
                            <span class="sap-icon--overflow" aria-hidden="true"></span>
                            <span class="fd-side-panel__action-badge" aria-hidden="true">
                                <span class="fd-side-panel__action-badge-dot"></span>
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>

</div>
<div>
    <p>Cozy, expanded</p>

    <div class="fd-side-panel fd-side-panel--right fd-side-panel--expanded">
        <div class="fd-side-panel__main-container">
            <p>Dot and count, dot only, count only, a large count and no badge</p>
        </div>
        <div class="fd-side-panel__region" role="region" aria-label="Side panel">
            <div class="fd-side-panel__action-bar">
                <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                    <button
                        type="button"
                        class="fd-side-panel__nav-arrow"
                        aria-expanded="true"
                        aria-label="Collapse"
                        title="Collapse"
                        >
                        <span class="sap-icon--navigation-right-arrow" aria-hidden="true"></span>
                    </button>
                </div>
                <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="vertical">
                    <ul class="fd-side-panel__list" role="menubar" aria-orientation="vertical" aria-label="Actions">
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container is-active"
                            aria-expanded="true"
                            aria-label="Dot and count, 5 new"
                            title="Dot and count, 5 new"
                            tabindex="0"
                            >
                            <span class="fd-side-panel__action is-active">
                                <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                                <span class="fd-side-panel__action-badge" aria-hidden="true">
                                    <span class="fd-side-panel__action-badge-dot"></span>
                                    <span class="fd-side-panel__action-badge-count">
                                        <span class="fd-side-panel__action-badge-count-text">5</span>
                                    </span>
                                </span>
                            </span>
                            <span class="fd-side-panel__action-label" aria-hidden="true">Dot and count</span>
                        </li>
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container"
                            aria-expanded="false"
                            aria-label="Dot only, needs attention"
                            title="Dot only, needs attention"
                            tabindex="-1"
                            >
                            <span class="fd-side-panel__action">
                                <span class="fd-side-panel__action-icon sap-icon--bell" aria-hidden="true"></span>
                                <span class="fd-side-panel__action-badge" aria-hidden="true">
                                    <span class="fd-side-panel__action-badge-dot"></span>
                                </span>
                            </span>
                            <span class="fd-side-panel__action-label" aria-hidden="true">Dot only</span>
                        </li>
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container"
                            aria-expanded="false"
                            aria-label="Count only, 12 new"
                            title="Count only, 12 new"
                            tabindex="-1"
                            >
                            <span class="fd-side-panel__action">
                                <span class="fd-side-panel__action-icon sap-icon--email" aria-hidden="true"></span>
                                <span class="fd-side-panel__action-badge" aria-hidden="true">
                                    <span class="fd-side-panel__action-badge-dot is-hidden"></span>
                                    <span class="fd-side-panel__action-badge-count">
                                        <span class="fd-side-panel__action-badge-count-text">12</span>
                                    </span>
                                </span>
                            </span>
                            <span class="fd-side-panel__action-label" aria-hidden="true">Count only</span>
                        </li>
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container"
                            aria-expanded="false"
                            aria-label="Large count, more than 9 new"
                            title="Large count, more than 9 new"
                            tabindex="-1"
                            >
                            <span class="fd-side-panel__action">
                                <span class="fd-side-panel__action-icon sap-icon--document" aria-hidden="true"></span>
                                <span class="fd-side-panel__action-badge" aria-hidden="true">
                                    <span class="fd-side-panel__action-badge-dot"></span>
                                    <span class="fd-side-panel__action-badge-count">
                                        <span class="fd-side-panel__action-badge-count-text">9+</span>
                                    </span>
                                </span>
                            </span>
                            <span class="fd-side-panel__action-label" aria-hidden="true">Large count</span>
                        </li>
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container"
                            aria-expanded="false"
                            aria-label="No badge"
                            title="No badge"
                            tabindex="-1"
                            >
                            <span class="fd-side-panel__action">
                                <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                            </span>
                            <span class="fd-side-panel__action-label" aria-hidden="true">No badge</span>
                        </li>
                    </ul>
                    <div class="fd-side-panel__action-container">
                        <button
                            type="button"
                            class="fd-side-panel__overflow-toggle"
                            aria-label="Show more"
                            title="Show more"
                            tabindex="-1"
                            >
                            <span class="sap-icon--overflow" aria-hidden="true"></span>
                            <span class="fd-side-panel__action-badge" aria-hidden="true">
                                <span class="fd-side-panel__action-badge-dot"></span>
                            </span>
                        </button>
                        <span class="fd-side-panel__action-label" aria-hidden="true">Show more</span>
                    </div>
                </div>
            </div>
        </div>
    </div>

</div>
```

### Compact

Compact density (`is-compact`) uses a 4rem wide bar with smaller actions, collapsed and with the content panel open.

```html
<div>
    <p>Collapsed</p>

    <div class="fd-side-panel fd-side-panel--right is-compact">
        <div class="fd-side-panel__main-container">

            <h2>Page content</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>

        </div>
        <div class="fd-side-panel__region" role="region" aria-label="Side panel">
            <div class="fd-side-panel__action-bar">
                <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                    <button
                        type="button"
                        class="fd-side-panel__nav-arrow"
                        aria-expanded="false"
                        aria-label="Expand"
                        title="Expand"
                        >
                        <span class="sap-icon--slim-arrow-left" aria-hidden="true"></span>
                    </button>
                </div>
                <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="vertical">
                    <ul class="fd-side-panel__list" role="menubar" aria-orientation="vertical" aria-label="Actions">
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container is-active"
                            aria-expanded="true"
                            aria-label="Home"
                            title="Home"
                            tabindex="0"
                            >
                            <span class="fd-side-panel__action is-active">
                                <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                            </span>
                        </li>
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container"
                            aria-expanded="false"
                            aria-label="Notifications, 5 new"
                            title="Notifications, 5 new"
                            tabindex="-1"
                            >
                            <span class="fd-side-panel__action">
                                <span class="fd-side-panel__action-icon sap-icon--bell" aria-hidden="true"></span>
                                <span class="fd-side-panel__action-badge" aria-hidden="true">
                                    <span class="fd-side-panel__action-badge-dot"></span>
                                    <span class="fd-side-panel__action-badge-count">
                                        <span class="fd-side-panel__action-badge-count-text">5</span>
                                    </span>
                                </span>
                            </span>
                        </li>
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container"
                            aria-expanded="false"
                            aria-label="Settings"
                            title="Settings"
                            tabindex="-1"
                            >
                            <span class="fd-side-panel__action">
                                <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                            </span>
                        </li>
                    </ul>
                    <div class="fd-side-panel__action-container">
                        <button
                            type="button"
                            class="fd-side-panel__overflow-toggle"
                            aria-label="Show more"
                            title="Show more"
                            tabindex="-1"
                            >
                            <span class="sap-icon--overflow" aria-hidden="true"></span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>

</div>

<div>
    <p>Open</p>

    <div class="fd-side-panel fd-side-panel--right fd-side-panel--open is-compact">
        <div class="fd-side-panel__main-container">

            <h2>Page content</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>

        </div>
        <div class="fd-side-panel__region" role="region" aria-label="Side panel">
            <div class="fd-side-panel__content-panel" tabindex="-1" role="region" aria-label="Notifications">
                <div class="fd-side-panel__content-panel-header">
                    <span class="fd-side-panel__content-panel-icon sap-icon--bell" aria-hidden="true"></span>
                    <span class="fd-side-panel__content-panel-title">Notifications</span>
                    <button type="button" class="fd-side-panel__content-panel-close" aria-label="Close" title="Close">
                        <span class="sap-icon--decline" aria-hidden="true"></span>
                    </button>
                </div>
                <div class="fd-side-panel__content-panel-body">
                    <p>Content of the active action is displayed here.</p>
                </div>
            </div>
            <div class="fd-side-panel__action-bar">
                <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                    <button
                        type="button"
                        class="fd-side-panel__nav-arrow"
                        aria-expanded="true"
                        aria-label="Collapse"
                        title="Collapse"
                        >
                        <span class="sap-icon--navigation-right-arrow" aria-hidden="true"></span>
                    </button>
                </div>
                <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="vertical">
                    <ul class="fd-side-panel__list" role="menubar" aria-orientation="vertical" aria-label="Actions">
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container"
                            aria-expanded="false"
                            aria-label="Home"
                            title="Home"
                            tabindex="-1"
                            >
                            <span class="fd-side-panel__action">
                                <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                            </span>
                        </li>
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container is-active"
                            aria-expanded="true"
                            aria-label="Notifications, 5 new"
                            title="Notifications, 5 new"
                            tabindex="0"
                            >
                            <span class="fd-side-panel__action is-active">
                                <span class="fd-side-panel__action-icon sap-icon--bell" aria-hidden="true"></span>
                                <span class="fd-side-panel__action-badge" aria-hidden="true">
                                    <span class="fd-side-panel__action-badge-dot"></span>
                                    <span class="fd-side-panel__action-badge-count">
                                        <span class="fd-side-panel__action-badge-count-text">5</span>
                                    </span>
                                </span>
                            </span>
                        </li>
                        <li
                            role="menuitem"
                            class="fd-side-panel__action-container"
                            aria-expanded="false"
                            aria-label="Settings"
                            title="Settings"
                            tabindex="-1"
                            >
                            <span class="fd-side-panel__action">
                                <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                            </span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>

</div>
```

### Left Side

With `fd-side-panel--left` the panel is anchored to the start edge. The DOM order is bar, content panel, then the main content, so the tab order follows the visual order. The arrows point the other way.

```html
<div class="fd-side-panel fd-side-panel--left fd-side-panel--open">
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                <button
                    type="button"
                    class="fd-side-panel__nav-arrow"
                    aria-expanded="true"
                    aria-label="Collapse"
                    title="Collapse"
                    >
                    <span class="sap-icon--navigation-left-arrow" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="vertical">
                <ul class="fd-side-panel__list" role="menubar" aria-orientation="vertical" aria-label="Actions">
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Home"
                        title="Home"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-active"
                        aria-expanded="true"
                        aria-label="Notifications, 5 new"
                        title="Notifications, 5 new"
                        tabindex="0"
                        >
                        <span class="fd-side-panel__action is-active">
                            <span class="fd-side-panel__action-icon sap-icon--bell" aria-hidden="true"></span>
                            <span class="fd-side-panel__action-badge" aria-hidden="true">
                                <span class="fd-side-panel__action-badge-dot"></span>
                                <span class="fd-side-panel__action-badge-count">
                                    <span class="fd-side-panel__action-badge-count-text">5</span>
                                </span>
                            </span>
                        </span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Settings"
                        title="Settings"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                        </span>
                    </li>
                </ul>
            </div>
        </div>
        <div class="fd-side-panel__content-panel" tabindex="-1" role="region" aria-label="Notifications">
            <div class="fd-side-panel__content-panel-header">
                <span class="fd-side-panel__content-panel-icon sap-icon--bell" aria-hidden="true"></span>
                <span class="fd-side-panel__content-panel-title">Notifications</span>
                <button
                    type="button"
                    class="fd-side-panel__content-panel-close"
                    aria-label="Close"
                    title="Close"
                    >
                    <span class="sap-icon--decline" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__content-panel-body">
                <p>Content of the active action is displayed here.</p>
            </div>
        </div>
    </div>
    <div class="fd-side-panel__main-container">

        <h2>Page content</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>

    </div>
</div>
```

### Single Action

With a single item (`fd-side-panel--single-action`) the bar has only the navigation arrow. When the panel is open, the bar is hidden, the content panel takes the full expanded width and the arrow moves into its header as the close button.

```html
<div class="fd-side-panel fd-side-panel--right fd-side-panel--single-action">
    <div class="fd-side-panel__main-container">

        <h2>Collapsed</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>

    </div>
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                <button
                    type="button"
                    class="fd-side-panel__nav-arrow"
                    aria-expanded="false"
                    aria-label="Expand"
                    title="Expand"
                    >
                    <span class="sap-icon--slim-arrow-left" aria-hidden="true"></span>
                </button>
            </div>
        </div>
    </div>
</div>

<div class="fd-side-panel fd-side-panel--right fd-side-panel--single-action fd-side-panel--open">
    <div class="fd-side-panel__main-container">

        <h2>Open</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>

    </div>
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__content-panel" tabindex="-1" role="region" aria-label="Notifications">
            <div class="fd-side-panel__content-panel-header">
                <span class="fd-side-panel__content-panel-icon sap-icon--bell" aria-hidden="true"></span>
                <span class="fd-side-panel__content-panel-title">Notifications</span>
                <button
                    type="button"
                    class="fd-side-panel__content-panel-close"
                    aria-label="Close panel"
                    title="Close panel"
                    >
                    <span class="sap-icon--navigation-right-arrow" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__content-panel-body">
                <p>The only action. The bar is hidden while it is open and the arrow moves into the header.</p>
            </div>
        </div>
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                <button
                    type="button"
                    class="fd-side-panel__nav-arrow"
                    aria-expanded="true"
                    aria-label="Collapse"
                    title="Collapse"
                    >
                    <span class="sap-icon--navigation-right-arrow" aria-hidden="true"></span>
                </button>
            </div>
        </div>
    </div>
</div>
```

### Mobile

On phones (`fd-side-panel--mobile`) the bar becomes a bottom tab bar with labels under the icons.

```html
<div class="fd-side-panel fd-side-panel--mobile">
    <div class="fd-side-panel__main-container">

        <h2>Page content</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
        <ul>
            <li>Quarterly overview</li>
            <li>Open tasks</li>
            <li>Recent activity</li>
        </ul>

    </div>
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="horizontal">
                <ul class="fd-side-panel__list" role="menubar" aria-orientation="horizontal" aria-label="Actions">
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-active"
                        aria-expanded="true"
                        aria-label="Home"
                        title="Home"
                        tabindex="0"
                        >
                        <span class="fd-side-panel__action is-active">
                            <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                        </span>
                        <span class="fd-side-panel__action-label" aria-hidden="true">Home</span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Notifications, 5 new"
                        title="Notifications, 5 new"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--bell" aria-hidden="true"></span>
                            <span class="fd-side-panel__action-badge" aria-hidden="true">
                                <span class="fd-side-panel__action-badge-dot"></span>
                                <span class="fd-side-panel__action-badge-count">
                                    <span class="fd-side-panel__action-badge-count-text">5</span>
                                </span>
                            </span>
                        </span>
                        <span class="fd-side-panel__action-label" aria-hidden="true">Notifications</span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Settings"
                        title="Settings"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                        </span>
                        <span class="fd-side-panel__action-label" aria-hidden="true">Settings</span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Add"
                        title="Add"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--add" aria-hidden="true"></span>
                        </span>
                        <span class="fd-side-panel__action-label" aria-hidden="true">Add</span>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</div>
```

### Mobile Open

On phones, `fd-side-panel--mobile` with `fd-side-panel--open` shows the content panel full screen above the tab bar, with a title and a close button in the header.

```html
<div class="fd-side-panel fd-side-panel--mobile fd-side-panel--open">
    <div class="fd-side-panel__main-container">

        <h2>Page content</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
        <ul>
            <li>Quarterly overview</li>
            <li>Open tasks</li>
            <li>Recent activity</li>
        </ul>

    </div>
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__content-panel" tabindex="-1" role="region" aria-label="Home">
            <div class="fd-side-panel__content-panel-header">
                <span class="fd-side-panel__content-panel-title">Home</span>
                <button
                    type="button"
                    class="fd-side-panel__content-panel-close"
                    aria-label="Close"
                    title="Close"
                    >
                    <span class="sap-icon--decline" aria-hidden="true"></span>
                </button>
            </div>
            <div class="fd-side-panel__content-panel-body">
                <p>Content of the active action fills the screen above the tab bar.</p>
            </div>
        </div>
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__toolbar" role="toolbar" aria-orientation="horizontal">
                <ul class="fd-side-panel__list" role="menubar" aria-orientation="horizontal" aria-label="Actions">
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container is-active"
                        aria-expanded="true"
                        aria-label="Home"
                        title="Home"
                        tabindex="0"
                        >
                        <span class="fd-side-panel__action is-active">
                            <span class="fd-side-panel__action-icon sap-icon--home" aria-hidden="true"></span>
                        </span>
                        <span class="fd-side-panel__action-label" aria-hidden="true">Home</span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Notifications, 5 new"
                        title="Notifications, 5 new"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--bell" aria-hidden="true"></span>
                            <span class="fd-side-panel__action-badge" aria-hidden="true">
                                <span class="fd-side-panel__action-badge-dot"></span>
                                <span class="fd-side-panel__action-badge-count">
                                    <span class="fd-side-panel__action-badge-count-text">5</span>
                                </span>
                            </span>
                        </span>
                        <span class="fd-side-panel__action-label" aria-hidden="true">Notifications</span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Settings"
                        title="Settings"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--settings" aria-hidden="true"></span>
                        </span>
                        <span class="fd-side-panel__action-label" aria-hidden="true">Settings</span>
                    </li>
                    <li
                        role="menuitem"
                        class="fd-side-panel__action-container"
                        aria-expanded="false"
                        aria-label="Add"
                        title="Add"
                        tabindex="-1"
                        >
                        <span class="fd-side-panel__action">
                            <span class="fd-side-panel__action-icon sap-icon--add" aria-hidden="true"></span>
                        </span>
                        <span class="fd-side-panel__action-label" aria-hidden="true">Add</span>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</div>
```

### Mobile Single Action

A single item on a phone: the closed bar is one row (arrow and label) that opens the panel. When open, the bar is hidden and the whole header (down arrow and title) is the button that closes it.

```html
<div class="fd-side-panel fd-side-panel--mobile fd-side-panel--single-action">
    <div class="fd-side-panel__main-container">

        <h2>Page content</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
        <ul>
            <li>Quarterly overview</li>
            <li>Open tasks</li>
            <li>Recent activity</li>
        </ul>

    </div>
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                <button type="button" class="fd-side-panel__nav-arrow" aria-expanded="false" title="Notifications">
                    <span class="sap-icon--navigation-up-arrow" aria-hidden="true"></span>
                    <span class="fd-side-panel__action-label">Notifications</span>
                </button>
            </div>
        </div>
    </div>
</div>

<div class="fd-side-panel fd-side-panel--mobile fd-side-panel--single-action fd-side-panel--open">
    <div class="fd-side-panel__main-container">

        <h2>Page content</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
        <ul>
            <li>Quarterly overview</li>
            <li>Open tasks</li>
            <li>Recent activity</li>
        </ul>

    </div>
    <div class="fd-side-panel__region" role="region" aria-label="Side panel">
        <div class="fd-side-panel__content-panel" tabindex="-1" role="region" aria-label="Notifications">
            <div
                class="fd-side-panel__content-panel-header fd-side-panel__content-panel-header--toggle"
                role="button"
                tabindex="0"
                aria-expanded="true"
                >
                <span class="fd-side-panel__content-panel-close fd-side-panel__content-panel-close--decorative">
                    <span class="sap-icon--navigation-down-arrow" aria-hidden="true"></span>
                </span>
                <span class="fd-side-panel__content-panel-title">Notifications</span>
            </div>
            <div class="fd-side-panel__content-panel-body">
                <p>The whole header is the button that closes the panel.</p>
            </div>
        </div>
        <div class="fd-side-panel__action-bar">
            <div class="fd-side-panel__action-container fd-side-panel__nav-container">
                <button type="button" class="fd-side-panel__nav-arrow" aria-expanded="true" title="Notifications">
                    <span class="sap-icon--navigation-down-arrow" aria-hidden="true"></span>
                    <span class="fd-side-panel__action-label">Notifications</span>
                </button>
            </div>
        </div>
    </div>
</div>
```

## Accessibility

- Use semantic HTML elements where appropriate
- Include proper ARIA attributes for interactive elements
- Ensure keyboard navigation support
- Provide adequate color contrast

## Source

This documentation was automatically generated from: `packages/styles/stories/Components/side-panel/side-panel.stories.js`

For the latest updates and interactive examples, see [Storybook](https://sap.github.io/fundamental-styles/).
