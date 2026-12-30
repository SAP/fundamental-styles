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
        <p>Page content</p>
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
| `fd-side-panel--mobile` | On phones (`fd-side-panel--mobile`) the bar becomes a bottom tab bar with labels under the icons. |
| `fd-side-panel--open` | With `fd-side-panel--open` the content panel sits flush beside the bar |
| `fd-side-panel--right` | The default collapsed bar anchored to the right edge: navigation arrow, an active item, an item with a badge dot and count, a disabled item and the overflow toggle. |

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
- `fd-side-panel__content-panel-header`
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
        <p>Page content</p>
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
        <p>Page content</p>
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
        <p>Page content</p>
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

### Compact

Compact density (`is-compact`) uses a 4rem wide bar with smaller actions.

```html
<div class="fd-side-panel fd-side-panel--right is-compact">
    <div class="fd-side-panel__main-container">
        <p>Page content</p>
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

### States

Interaction states. The `is-hover` and `is-focus` classes (and `is-focused` on the item row, which frameworks set for the roving focus) are for demo purposes: apply `is-hover` to an item row (`fd-side-panel__action-container`), the navigation arrow or the overflow toggle, and `is-focus` to the navigation arrow. The selected item uses `is-active`, a disabled item `is-disabled`.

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
```

### Overflow Menu

Items that do not fit the bar move into an overflow menu (`fd-menu`) opened by the overflow toggle (`is-open`). Items with an attention dot or a count show them at the end of the row (`fd-side-panel__overflow-menu-indicator`; a cleared dot is `is-hidden`). The menu is rendered outside the panel, so it carries the `fd-side-panel__overflow-menu-body` class plus a side (`--right` / `--left`) and density (`--cozy` / `--compact`) modifier, which shift it flush against the bar.

```html
<div class="fd-side-panel fd-side-panel--right">
    <div class="fd-side-panel__main-container">
        <p>Page content</p>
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

### Mobile

On phones (`fd-side-panel--mobile`) the bar becomes a bottom tab bar with labels under the icons.

```html
<div class="fd-side-panel fd-side-panel--mobile">
    <div class="fd-side-panel__main-container">
        <p>Page content</p>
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

## Accessibility

- Use semantic HTML elements where appropriate
- Include proper ARIA attributes for interactive elements
- Ensure keyboard navigation support
- Provide adequate color contrast

## Source

This documentation was automatically generated from: `packages/styles/stories/Components/side-panel/side-panel.stories.js`

For the latest updates and interactive examples, see [Storybook](https://sap.github.io/fundamental-styles/).
