---
component: fd-side-panel
title: Components/Side Panel
category: Components
selector: fd-side-panel
cssFile: side-panel.css
sourcePath: packages/styles/stories/Components/side-panel/side-panel.stories.js
tags: []
dependencies: ["icon","side-panel"]
relatedComponents: ["icon","side-panel"]
stability: stable
---

# Components/Side Panel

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

## Dependencies

This component depends on the following CSS files:

- `icon.css`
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
- `fd-side-panel__overflow-toggle`
- `fd-side-panel__region`
- `fd-side-panel__toolbar`

## Related Components

This component works with or depends on:

- `icon`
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
