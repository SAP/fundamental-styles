/* empty css             *//* empty css             *//* empty css                 *//* empty css              *//* empty css             *//* empty css               *//* empty css                       *//* empty css               *//* empty css                *//* empty css             *//* empty css            *//* empty css              */const x=`<ul class="fd-list fd-list__infinite-scroll fddocs-list-height" role="list" aria-label="Scrollable list">
  <li role="listitem" tabindex="0" class="fd-list__item">
    <span class="fd-list__title">List item 1</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-list__title">List item 2</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-list__title">List item 3</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-list__title">List item 4</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-list__title">List item 5</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-list__title">List item 6</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-list__title">List item 7</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-list__title">List item 8</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-list__title">List item 9</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-list__title">List item 10</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-list__title">List item 11</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-list__title">List item 12</span>
  </li>
</ul>
`,v=`<ul class="fd-list fd-list--navigation" role="list" aria-label="Navigation list with inactive item">
  <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--link fd-list__item--inactive">
    <a tabindex="-1" aria-disabled="true" class="fd-list__link" href="#">
      <span class="fd-list__title">List item 1 - Inactive</span>
    </a>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--link">
    <a tabindex="0" class="fd-list__link" href="#">
      <span class="fd-list__title">List item 2</span>
    </a>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--link">
    <a tabindex="-1" class="fd-list__link" href="#">
      <span class="fd-list__title">List item 3</span>
    </a>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--link">
    <a tabindex="-1" class="fd-list__link" href="#">
      <span class="fd-list__title">List item 4</span>
    </a>
  </li>
</ul>
`,y=`<ul class="fd-list fd-list--selection" role="list" aria-label="Selection list">
  <li role="listitem" tabindex="0" class="fd-list__item fd-list__item--wrap">
      <div class="fd-form-item fd-list__form-item">
          <input type="checkbox" class="fd-checkbox" id="Ai4ez1" tabindex="-1" aria-labelledby="Az0bg1">
          <label class="fd-checkbox__label" for="Ai4ez1">
            <span class="fd-checkbox__checkmark" aria-hidden="true"></span>
          </label>
      </div>
      <span class="fd-list__title" id="Az0bg1">List item 1 that wraps with a centered checkbox. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item is-selected fd-list__item--wrap fd-list__item--wrap-top-aligned">
      <div class="fd-form-item fd-list__form-item">
          <input type="checkbox" class="fd-checkbox" id="Ai4ez2" checked tabindex="-1" aria-labelledby="Az0bg2">
          <label class="fd-checkbox__label" for="Ai4ez2">
            <span class="fd-checkbox__checkmark" aria-hidden="true"></span>
          </label>
      </div>
      <span class="fd-list__title fd-list__title--wrap" id="Az0bg2">List item 2 that wraps with a top-aligned checkbox. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <div class="fd-form-item fd-list__form-item">
          <input type="checkbox" class="fd-checkbox" id="Ai4ez3" tabindex="-1" aria-labelledby="Az0bg3">
          <label class="fd-checkbox__label" for="Ai4ez3">
            <span class="fd-checkbox__checkmark" aria-hidden="true"></span>
          </label>
      </div>
      <span class="fd-list__title" id="Az0bg3">List item 3</span>
  </li>
</ul>
`,w=`<ul class="fd-list fd-list--selection" role="list" aria-label="Single-selection list">
  <li role="listitem" tabindex="0" class="fd-list__item">
      <div class="fd-form-item fd-list__form-item">
          <input type="radio" class="fd-radio" id="single-select-1" name="single-select-list" tabindex="-1" aria-labelledby="single-select-title-1">
          <label class="fd-radio__label" for="single-select-1"></label>
      </div>
      <span class="fd-list__title" id="single-select-title-1">List item 1</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item is-selected">
      <div class="fd-form-item fd-list__form-item">
          <input type="radio" class="fd-radio" id="single-select-2" name="single-select-list" checked tabindex="-1" aria-labelledby="single-select-title-2">
          <label class="fd-radio__label" for="single-select-2"></label>
      </div>
      <span class="fd-list__title" id="single-select-title-2">List item 2</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <div class="fd-form-item fd-list__form-item">
          <input type="radio" class="fd-radio" id="single-select-3" name="single-select-list" tabindex="-1" aria-labelledby="single-select-title-3">
          <label class="fd-radio__label" for="single-select-3"></label>
      </div>
      <span class="fd-list__title" id="single-select-title-3">List item 3</span>
  </li>
</ul>
`,L=`<ul class="fd-list fd-list--no-border" role="list" aria-label="Borderless list">
  <li role="listitem" tabindex="0" class="fd-list__item">
      <span class="fd-list__title">List item 1</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 2</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 3</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 4</span>
  </li>
</ul>
`,S=`<ul class="fd-list" role="list" aria-label="List with footer">
  <li role="listitem" tabindex="0" class="fd-list__item">
      <span class="fd-list__title">List item 1</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 2</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 3</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 4</span>
  </li>
</ul>
<span class="fd-list__footer">Footer text</span>
`,E=`<div style="margin-bottom: 2rem;">
    <p class="fd-form-label" style="margin-bottom: 0.5rem;">Default — truncation</p>
    <ul class="fd-list" role="list" aria-label="Long text list — truncation">
        <li role="listitem" tabindex="0" class="fd-list__item">
            <span class="fd-list__title">Annual Budget Review for Q3 and Q4 — please review the attached documents and provide your feedback before the end of the fiscal quarter to ensure timely processing.</span>
            <span class="fd-list__secondary">Finance · Updated 2 hours ago by Michael Thompson, Senior Analyst, Global Finance Division</span>
        </li>
    </ul>
</div>

<div style="margin-bottom: 2rem;">
    <p class="fd-form-label" style="margin-bottom: 0.5rem;">List level — <code>fd-list--wrap</code></p>
    <ul class="fd-list fd-list--wrap" role="list" aria-label="Long text list — wrap all">
        <li role="listitem" tabindex="0" class="fd-list__item">
            <span class="fd-list__title">All titles wrap at list level, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.</span>
            <span class="fd-list__secondary">Secondary text wraps too, Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia saepe doloribus nulla aliquid soluta aperiam.</span>
        </li>
        <li role="listitem" tabindex="-1" class="fd-list__item">
            <span class="fd-list__title">Second item also wraps, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</span>
        </li>
    </ul>
</div>

<div style="margin-bottom: 2rem;">
    <p class="fd-form-label" style="margin-bottom: 0.5rem;">Item level — <code>fd-list__item--wrap</code> (collapsed and expanded states)</p>
    <!-- In the collapsed state fd-list__link--more is a right-aligned sibling so it
         stays visible when the title truncates. In the expanded state (fd-list__item--wrap
         applied) the title is fully visible so the Less link can sit inline at the end. -->
    <ul class="fd-list" role="list" aria-label="Long text list — item-level wrap">
        <li role="listitem" tabindex="0" class="fd-list__item">
            <span class="fd-list__title">This item truncates normally, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.</span>
        </li>
        <li role="listitem" tabindex="-1" class="fd-list__item">
            <span class="fd-list__title">Collapsed — title truncated, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.</span>
            <a href="#" class="fd-link fd-list__link--more" aria-expanded="false" tabindex="0"><span class="fd-link__content">More</span></a>
        </li>
        <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--wrap">
            <span class="fd-list__title">Expanded — fd-list__item--wrap applied, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco. <a href="#" class="fd-link fd-list__link--more" aria-expanded="true" tabindex="0"><span class="fd-link__content">Less</span></a></span>
            <span class="fd-list__secondary">Secondary text wraps too, Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia saepe doloribus nulla aliquid.</span>
        </li>
        <li role="listitem" tabindex="-1" class="fd-list__item">
            <span class="fd-list__title">This item truncates normally again, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.</span>
        </li>
    </ul>
</div>

<div>
    <p class="fd-form-label" style="margin-bottom: 0.5rem;">Element level — <code>fd-list__title--wrap</code> / <code>fd-list__secondary--wrap</code></p>
    <ul class="fd-list" role="list" aria-label="Long text list — element-level wrap">
        <li role="listitem" tabindex="0" class="fd-list__item">
            <span class="fd-list__title fd-list__title--wrap">Only the title wraps here, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.</span>
            <span class="fd-list__secondary">Secondary still truncates, Lorem ipsum dolor sit amet consectetur adipisicing elit.</span>
        </li>
        <li role="listitem" tabindex="-1" class="fd-list__item">
            <span class="fd-list__title">Title still truncates, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</span>
            <span class="fd-list__secondary fd-list__secondary--wrap">Only the secondary wraps here, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</span>
        </li>
    </ul>
</div>
`,k=`<ul class="fd-list" role="list" aria-label="Grouped list">
  <li role="listitem" class="fd-list__group-header">
    <span class="fd-list__title" role="heading" aria-level="2" aria-roledescription="Group Header">Group header 1</span>
  </li>
  <li role="listitem" tabindex="0" class="fd-list__item">
      <span class="fd-list__title">List item 1</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 2</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 3</span>
  </li>
  <li role="listitem" class="fd-list__group-header">
    <span class="fd-list__title" role="heading" aria-level="2" aria-roledescription="Group Header">Group header 2</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 4</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 5</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 6</span>
  </li>
</ul>
`,q=`<ul class="fd-list" role="list" aria-label="Icons list">
  <li role="listitem" tabindex="0" class="fd-list__item">
      <i role="presentation" class="fd-list__icon sap-icon--cart"></i>
      <span class="fd-list__title">List item 1</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--wrap">
      <i role="presentation" class="fd-list__icon sap-icon--wrench"></i>
      <span class="fd-list__title">List item 2 that wraps. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 3</span>
      <i role="presentation" class="fd-list__icon sap-icon--lightbulb"></i>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title fd-list__title--wrap">List item 4 that wraps. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur, excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</span>
      <i role="presentation" class="fd-list__icon sap-icon--history"></i>
  </li>
</ul>`,T=`<ul class="fd-list" role="list" aria-label="Item counter list">
  <li role="listitem" tabindex="0" class="fd-list__item fd-list__item--wrap">
      <span class="fd-list__title">List item 1 that wraps. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum</span>
      <span class="fd-list__item-counter">12345</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title fd-list__title--wrap">List item 2</span>
      <span class="fd-list__item-counter">12345</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <i role="presentation" class="fd-list__icon sap-icon--lightbulb"></i>
      <span class="fd-list__title fd-list__title--wrap">List item 3 that wraps. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum</span>
      <span class="fd-list__item-counter">12345</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <i role="presentation" class="fd-list__icon sap-icon--cart"></i>
      <span class="fd-list__title">List item 4</span>
      <span class="fd-list__item-counter">12345</span>
  </li>
</ul>
`,I=`<ul class="fd-list" role="list" aria-label="Secondary data list">
  <li role="listitem" tabindex="0" class="fd-list__item fd-list__item--wrap">
      <span class="fd-list__title">List item 1 that wraps. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore</span>
      <span class="fd-list__secondary">Neutral Status</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title fd-list__title--wrap">List item 2 that wraps. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum</span>
      <span class="fd-list__secondary fd-list__secondary--positive">Positive Status</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 3</span>
      <span class="fd-list__secondary fd-list__secondary--critical">Critical Status</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 4</span>
      <span class="fd-list__secondary fd-list__secondary--negative">Negative Status</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-list__title">Wrapping Rules for Long Text lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</span>
    <span class="fd-list__secondary fd-list__secondary--informative">Informative Status Wrapping Rules for Long Text lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</span>
</li>
</ul>
`,A=`<h4 id="action-list-standard-title">Standard</h4>
<ul class="fd-list" role="list" aria-labelledby="action-list-standard-title">
    <li role="listitem" tabindex="0" class="fd-list__item fd-list__item--action">
        <button class="fd-list__title">Forward</button>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--action">
        <button class="fd-list__title">Save</button>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--action">
        <button class="fd-list__title">Action</button>
    </li>
</ul>

<h4 id="action-list-mixed-title">Action List item with other list items </h4>
<ul class="fd-list" role="list" aria-labelledby="action-list-mixed-title">
    <li role="listitem" tabindex="0" class="fd-list__item">
        <span class="fd-list__title">List Item 1</span>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
        <span class="fd-list__title">List Item 2</span>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
        <span class="fd-list__title">List Item 3</span>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--action">
        <button class="fd-list__title">Action</button>
    </li>
</ul>

<h4 id="action-list-growing-title">Growing List Item with Busy Indicator </h4>
<ul class="fd-list" role="list" aria-labelledby="action-list-growing-title">
    <li role="listitem" tabindex="0" class="fd-list__item">
        <span class="fd-list__title">List Item 1</span>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
        <span class="fd-list__title">List Item 2</span>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
        <span class="fd-list__title">List Item 3</span>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--action fd-list__item--growing">
        <button class="fd-list__title" aria-label="More — load additional items" aria-busy="true">
            <span class="fd-busy-indicator--m" aria-hidden="true">
                <span class="fd-busy-indicator__circle"></span>
                <span class="fd-busy-indicator__circle"></span>
                <span class="fd-busy-indicator__circle"></span>
            </span>
            <span class="fd-list__title-text">More</span>
        </button>
    </li>
</ul>
`,H=`<ul class="fd-list fd-list--navigation fd-list--navigation-indication" role="list" aria-label="Navigation indicator list">
  <li tabindex="-1" role="listitem" class="fd-list__item fd-list__item--wrap fd-list__item--link">
      <a tabindex="0" class="fd-list__link fd-list__link--navigation-indicator" href="#">
        <span class="fd-list__title">List item 1 that wraps. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur, excepteur sint occaecat cupidatat non proident</span>
      </a>
  </li>
  <li tabindex="-1" role="listitem" class="fd-list__item fd-list__item--link">
      <a tabindex="-1" class="fd-list__link fd-list__link--navigation-indicator is-selected" href="#">
        <i role="presentation" class="fd-list__icon sap-icon--history"></i>
        <span class="fd-list__title fd-list__title--wrap">List item 2 that wraps. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit</span>
      </a>
  </li>
  <li tabindex="-1" role="listitem" class="fd-list__item">
        <i role="presentation" class="fd-list__icon sap-icon--history"></i>
        <span class="fd-list__title">List item 3</span>
  </li>
  <li tabindex="-1" role="listitem" class="fd-list__item">
        <span class="fd-list__title">List item 4</span>
        <i role="presentation" class="fd-list__icon sap-icon--map"></i>
  </li>
  <li tabindex="-1" role="listitem" class="fd-list__item fd-list__item--link">
      <a tabindex="-1" class="fd-list__link fd-list__link--navigation-indicator is-navigated" href="#">
        <span class="fd-list__title">List item 4</span>
        <i role="presentation" class="fd-list__icon sap-icon--map"></i>
      </a>
  </li>
  <li tabindex="-1" role="listitem" class="fd-list__item fd-list__item--link is-selected">
    <a tabindex="-1" class="fd-list__link fd-list__link--navigation-indicator is-navigated" href="#">
      <span class="fd-list__title">List item 5</span>
      <i role="presentation" class="fd-list__icon sap-icon--map"></i>
    </a>
</li>
</ul>
`,B=`<ul class="fd-list" role="list" aria-label="List with action buttons">
  <li tabindex="0" role="listitem" class="fd-list__item fd-list__item--wrap">
    <span class="fd-list__title">List item 1 that wraps. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur, excepteur sint occaecat cupidatat non proident</span>
    <button class="fd-button fd-button--transparent fd-list__button" aria-label="Edit" title="Edit">
        <i class="sap-icon--edit" aria-hidden="true"></i>
    </button>
  </li>
  <li tabindex="-1" role="listitem" class="fd-list__item">
    <span class="fd-list__title fd-list__title--wrap">List item 2 that wraps. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum</span>
    <button class="fd-button fd-button--transparent fd-list__button" aria-label="Delete" title="Delete">
        <i class="sap-icon--decline" aria-hidden="true"></i>
    </button>
  </li>
  <li tabindex="-1" role="listitem" class="fd-list__item">
    <span class="fd-list__title">List item 3</span>
    <button class="fd-button fd-button--transparent fd-list__button" aria-label="Edit" title="Edit">
        <i class="sap-icon--edit" aria-hidden="true"></i>
    </button>
    <button class="fd-button fd-button--transparent fd-list__button" aria-label="Delete" title="Delete">
        <i class="sap-icon--decline" aria-hidden="true"></i>
    </button>
  </li>
</ul>
`,V=`<ul class="fd-list fd-list--navigation" role="list" aria-label="Navigation list">
  <li tabindex="-1" role="listitem" class="fd-list__item fd-list__item--link">
      <a tabindex="0" class="fd-list__link" href="#">
        <span class="fd-list__title">List item 1</span>
      </a>
  </li>
  <li tabindex="-1" role="listitem" class="fd-list__item fd-list__item--link">
      <a tabindex="-1" class="fd-list__link" href="#">
        <i role="presentation" class="fd-list__icon sap-icon--history"></i>
        <span class="fd-list__title">List item 2</span>
      </a>
  </li>
  <li tabindex="-1" role="listitem" class="fd-list__item fd-list__item--link">
      <a tabindex="-1" class="fd-list__link" href="#">
        <span class="fd-list__title">List item 3</span>
        <i role="presentation" class="fd-list__icon sap-icon--map"></i>
      </a>
  </li>
</ul>
`,D=`<h4>Interactive Items</h4>
<ul class="fd-list" role="list" aria-label="Interactive items list">
  <li role="listitem" tabindex="0" class="fd-list__item fd-list__item--interractive">
      <span class="fd-list__title">Regular State</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--interractive is-hover">
      <span class="fd-list__title">Hover State</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--interractive is-active">
      <span class="fd-list__title">Down/Active State</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--interractive is-selected">
      <span class="fd-list__title">Selected State</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--interractive is-hover is-selected">
      <span class="fd-list__title">Hover on Selected State</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--interractive is-focus">
    <span class="fd-list__title">Focus State</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--interractive is-focus is-selected">
    <span class="fd-list__title">Focus Selected State</span>
  </li>
</ul>
`,U=`<h4 id="list-unread-options-heading">Unread Options</h4>
<ul class="fd-list" role="list" aria-labelledby="list-unread-options-heading">
  <li role="listitem" tabindex="0" class="fd-list__item fd-list__item--unread">
      <span class="fd-list__title">List item 1 Unread</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--unread">
      <span class="fd-list__title">List item 2 Unread</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 3 Read</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 4 Read</span>
  </li>
</ul>
`,N=`<ul class="fd-list" role="list" aria-label="Standard list">
  <li role="listitem" tabindex="0" class="fd-list__item">
      <span class="fd-list__title">List item 1</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 2</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 3</span>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__title">List item 4</span>
  </li>
</ul>
`,R=`<div style="height: 600px;">
    <div class="fd-popover__body fd-popover__body--no-arrow" style="width: 400px; position: static;" role="dialog" aria-modal="false" aria-label="Suggestions">
        <div class="fd-popover__body-header">
            <div class="fd-bar fd-bar--header-with-subheader fd-bar--initial-suggestion-title">
                <div class="fd-bar__left">
                    <span class="fd-title fd-title--h6 fd-title--two-line-clamp">Try this! Try this! Try this! Try this! Try this! Try this! Try this! Try this! Try this! Try this! Try this! Try this! Try this! Try this! Try this! Try this! Try this! </span>
                </div>
            </div>
            <div class="fd-bar fd-bar--subheader fd-bar--initial-suggestion-subline">
                <div class="fd-bar__left">
                    <span class="fd-text fd-text--subline">Search for example "All my open Objects" Search for example "All my open Objects" Search for example "All my open Objects" Search for example "All my open Objects" Search for example "All my open Objects" Search for example "All my open Objects" Search for example "All my open Objects"</span>
                </div>
            </div>
        </div>
        <div role="listbox" aria-label="Nine results are available in two groups.">
            <ul class="fd-list fd-list--navigation fd-list--search-results" role="group" aria-label="Recently Entered Elements / Top Rated">
                <li role="option" id="search-result-option-1" tabindex="0" aria-selected="true" aria-label="Viewed Element - Selected" class="fd-list__item is-selected fd-list__item--interractive fd-list__item--suggestion">
                    <i role="presentation" class="fd-list__icon sap-icon--history"></i>
                    <span class="fd-list__title">Viewed Element</span>
                </li>
                <li role="option" id="search-result-option-2" tabindex="0" class="fd-list__item fd-list__item--interractive fd-list__item--suggestion">
                    <i role="presentation" class="fd-list__icon sap-icon--history"></i>
                    <span class="fd-list__title">Viewed Element - To Be Deleted</span>
                    <button class="fd-button fd-button--transparent fd-list__button" aria-label="Refresh" title="Refresh">
                        <i class="sap-icon--refresh"></i>
                    </button>
                    <button class="fd-button fd-button--transparent fd-list__button" aria-label="Delete" title="Remove Suggestion">
                        <i class="sap-icon--decline"></i>
                    </button>
                </li>
                <li role="option" id="search-result-option-3" aria-label="Prefix + Viewed Element" tabindex="0" class="fd-list__item fd-list__item--interractive fd-list__item--suggestion">
                    <span class="fd-list__thumbnail">
                        <i role="presentation" class="fd-list__icon sap-icon--history"></i>
                    </span>
                    <span class="fd-list__info-label fd-info-label fd-info-label--accent-color-10">
                        <span class="fd-info-label__sr-only">Prefix Info Label</span>
                        <span class="fd-info-label__text">Prefix: </span>
                    </span>
                    <span class="fd-list__title">Viewed Element</span>
                </li>
                <li role="option" id="search-result-option-4" tabindex="0" class="fd-list__item fd-list__item--interractive fd-list__item--suggestion">
                    <i role="presentation" class="fd-list__icon sap-icon--search"></i>
                    <span class="fd-list__title">Search Term</span>
                </li>
                <li role="option" id="search-result-option-5" tabindex="0" class="fd-list__item fd-list__item--interractive fd-list__item--suggestion">
                    <i role="presentation" class="fd-list__icon sap-icon--history"></i>
                    <span class="fd-list__title">Viewed Element</span>
                </li>
            </ul>
            <ul class="fd-list fd-list--navigation fd-list--search-results" role="group">
                <li role="heading" aria-roledescription="Group Header" tabindex="0" class="fd-list__group-header" aria-owns="search-result-option-6 search-result-option-7 search-result-option-8 search-result-option-9">
                    <span class="fd-list__title">Group header</span>
                </li>
                <li role="option" id="search-result-option-6" tabindex="0" class="fd-list__item fd-list__item--interractive fd-list__item--byline">
                    <span class="fd-avatar fd-avatar--xs fd-avatar--circle fd-avatar--thumbnail" style="background-image: url('/assets/images/portraits/L_80x80_M1.png')" role="img" aria-label="Avatar John Doe"></span>
                    <div class="fd-list__content">
                        <div class="fd-list__title">List Item List Item List Item List Item List Item List Item List Item List Item List Item List Item List Item List Item List Item List Item List Item List Item </div>
                        <div class="fd-list__subline">Byline Byline Byline Byline Byline Byline Byline Byline Byline Byline Byline Byline Byline Byline Byline Byline Byline Byline Byline Byline Byline Byline Byline </div>
                    </div>
                    <button class="fd-button fd-button--transparent fd-list__button" aria-label="Delete" title="Remove Suggestion">
                        <i class="sap-icon--decline"></i>
                    </button>
                </li>
                <li role="option" id="search-result-option-7" tabindex="0" class="fd-list__item fd-list__item--interractive fd-list__item--suggestion">
                    <i role="presentation" class="fd-list__icon sap-icon--history"></i>
                    <span class="fd-list__title">Viewed Element</span>
                </li>
                <li role="option" id="search-result-option-8" tabindex="0" class="fd-list__item fd-list__item--interractive fd-list__item--suggestion">
                    <i role="presentation" class="fd-list__icon sap-icon--history"></i>
                    <span class="fd-list__title">View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element View Element </span>
                </li>
                <li role="option" id="search-result-option-9" tabindex="0" class="fd-list__item fd-list__item--interractive fd-list__item--suggestion">
                    <span class="fd-list__title fd-list__title--scope">Search in [Scope]</span>
                    <span class="fd-list__item-counter" role="tooltip" aria-label="Total Results 12345">12345</span>
                </li>
            </ul>
        </div>
        <div class="fd-popover__body-footer">
            <div class="fd-bar fd-bar--footer">
                <div class="fd-bar__middle">
                    <div class="fd-bar__element">
                        <button class="fd-button fd-button--transparent fd-button--full-width">Show All Search Results</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>`,K={title:"Components/List/Standard",parameters:{description:`
In SAP, we distinguish between tables and lists. Both usually contain homogeneous data, but lists generally have rather basic data, while the data in tables tend to be more complex. Lists are mostly used in the master list for a master-detail scenario using the flexible column layout, as well as in **Popovers** or **Dialogs**.

##Usage
**Use the standard list if:**

- You want to display a homogeneous set of basic data.
- You need to sort, group, or filter simple datasets.
- You need to display a single-level hierarchy rather than using a complex tree table to support this simple use case.


**Do not use the standard list if:**

- You want to manage complex datasets that need to be extensively sorted, grouped, filtered, or edited. In this case, use a **Table**.
- You work with complex hierarchies. In this case, use a **Tree**.

## Accessibility

Every \`<ul role="list">\` must carry an accessible name so assistive-technology users know what the list contains. Supply one of:
- \`aria-label="…"\` — for lists that have no visible heading, or
- \`aria-labelledby="headingId"\` — when a visible heading already identifies the list.

**Focus model:** The examples use a *roving tabindex* pattern. The first interactive item has \`tabindex="0"\`; all other items have \`tabindex="-1"\`. Keyboard users Tab into the list, then move between items with the Arrow keys (arrow-key JS is the consumer's responsibility).

**Role model:** The container uses \`role="list"\` and each item uses \`role="listitem"\`. Do **not** use \`role="listbox"\`/\`role="option"\` for standard or selection lists — those roles are reserved for combobox-popup patterns.

`,tags:[]}},i=()=>N;i.storyName="Default";i.parameters={docs:{description:{story:"The default standard list displays list items in the standard size, which is ideal for mobile. To display the standard list in compact mode (for desktop), add the `is-compact` modifier class to the main element.\n        "}}};const d=()=>U;d.parameters={docs:{description:{story:"The `fd-list__item--unread` modifier will change the font weight to bold for easier legibility.\n        "}}};const c=()=>D;c.parameters={docs:{description:{story:"\nThe `fd-list__item--interractive` will force list item to handle hover and active states.\nUsage of this modifier is not needed on `Selection`, `Navigation` and `Action` modes.\n        "}}};const m=()=>V;m.parameters={docs:{description:{story:'\nStandard list items can contain navigation links. To add navigation, add the `fd-list—navigation` modifier class to the list and the `fd-list__item--link` modifier class to the list elements that contain links. All items should be navigable.\n\n**Accessibility:** Navigation links (`<a class="fd-list__link">`) must have a real `href` attribute so they are operable as links and announced correctly by screen readers. The `::after` arrow glyph is decorative. `is-selected` is a visual-only class (no `aria-selected`). `is-navigated` marks the last-visited item and is also visual only.\n'}}};const p=()=>B;p.parameters={docs:{description:{story:'\nList items can contain action buttons. Icon-only buttons **must** have an `aria-label` and a `title` attribute that describes the action, and the icon element must carry `aria-hidden="true"` so screen readers do not announce the raw icon name.\n\n```html\n<button class="fd-button fd-button--transparent fd-list__button" aria-label="Edit" title="Edit">\n  <i class="sap-icon--edit" aria-hidden="true"></i>\n</button>\n```\n'}}};const t=()=>H;t.storyName="Navigation indicators";t.parameters={docs:{description:{story:"\nIf only a subset of the list items is navigable you should indicate them with an arrow icon. To display navigation indicators, add the `fd-list--navigation-indication` modifier class to the unordered list element. Do not show indicators if all items are navigable. In this case, use a standard list with navigation (in the example above).\n"}}};const e=()=>A;e.storyName="Action";e.parameters={docs:{description:{story:'\nStandard list items can display actions that users can choose from. To display actions, add the `fd-list__item--action` modifier class to the list elements.\n\n**Accessibility (growing / "More"):** The growing item\'s trigger must have a descriptive accessible name (e.g. `aria-label="More — load additional items"`). The consumer toggles `aria-busy` on the button — `"true"` while items are loading, `"false"` otherwise — and the busy indicator stays `aria-hidden="true"`. Newly loaded rows should be announced to screen readers via an `aria-live="polite"` status region owned by the consuming application.\n'}}};const s=()=>I;s.storyName="Secondary data";s.parameters={docs:{description:{story:"To display secondary data in standard list items, add a span element with `fd-list__secondary` class within the list elements. The secondary data can also be a status message by adding the appropriate modifiers. \n\n| **Status** | **Modifier class** |\n| :--------- | :---------- | \n| Neutral | `fd-list__secondary` |\n| Positive | `fd-list__secondary fd-list__secondary--positive` |\n| Critical | `fd-list__secondary fd-list__secondary--critical` |\n| Negative | `fd-list__secondary fd-list__secondary--negative` |\n| Informative | `fd-list__secondary fd-list__secondary--informative` |\n\n        "}}};const _=()=>T;_.parameters={docs:{description:{story:`The item counter is vertically aligned within the list item, to the right. The maximum number of digits is 5. In case of more digits, the formatting and the transformation is left to the applications. It's recommended to avoid combining item counter to other list variations and status texts.
        `}}};const l=()=>q;l.storyName="Icon";l.parameters={docs:{description:{story:"To display an icon inside standard list items, add the `fd-list__icon` class along with the icon within the list elements. For example, `fd-list__icon sap-icon—lightbulb`.\n        "}}};const a=()=>k;a.storyName="Group";a.parameters={docs:{description:{story:'Standard list items can be displayed with headers, separating the items into groups. To add group headers, add the `fd-list__group-header` class to the list elements.\n\n**Accessibility:** Group headers are flat `listitem` siblings inside the same `role="list"`. They are **not** interactive and are excluded from the roving-tabindex sequence (no `tabindex` on the group-header `<li>`). Heading semantics are added to the title span:\n```html\n<span class="fd-list__title" role="heading" aria-level="2" aria-roledescription="Group Header">Group header 1</span>\n```\nChoose `aria-level` to reflect the heading depth on the surrounding page. This lets screen-reader users navigate between groups using heading shortcuts without DOM nesting.\n        '}}};const u=()=>S;u.parameters={docs:{description:{story:'The standard list can display a footer by placing a `<span class="fd-list__footer">` element directly after the closing `</ul>` tag.\n\n**Accessibility:** The footer is a non-item region kept **outside** the `<ul>`. The footer carries no list-item semantics or interaction, so keeping it out of `role="list"` avoids announcing a non-item as a `listitem`.\n        '}}};const f=()=>L;f.parameters={docs:{description:{story:"To display a borderless standard list, add the `fd-list--no-border` modifier class to the main element.\n        "}}};const b=()=>y;b.parameters={docs:{description:{story:'Standard list items can display checkboxes that users can select from. To display standard list items with selection, add the `fd-list--selection` modifier class to the main element. To create checkbox form items, add the `fd-list__form-item` class within each list element.\n\nWhen items contain wrapping text (via `fd-list__item--wrap` or `fd-list__title--wrap`), the checkbox is **centered by default**. To top-align the checkbox instead, add `fd-list__item--wrap-top-aligned` to the `<li>` element.\n\n**Accessibility:** Selection lists use `role="list"` / `role="listitem"` (not `listbox`/`option`). Selection state is carried entirely by the native `<input type="checkbox">` (or `<input type="radio">` for single-select). Each checkbox must be labelled via `aria-labelledby` pointing to the item title\'s `id` — this gives AT users a complete announcement ("checkbox, checked, List item title"). Do **not** add `aria-selected` to list items; it is an invalid attribute on `listitem` role.\n\n**Focus model:** The list item (`<li role="listitem">`) is the single roving focus target; the nested `<input>` carries `tabindex="-1"` so it is not a competing tab/arrow stop. Per the Keyboard Interaction spec, Arrow keys move between items and `Space`/`Enter` toggles selection on the focused item (consumer JS). See the **Single Selection** story for the radio-based single-select pattern.\n'}}};const n=()=>w;n.storyName="Single selection";n.parameters={docs:{description:{story:'Single-selection lists let the user pick exactly one item. Use native `<input type="radio">` controls that share the same `name` attribute (the browser enforces the single-select constraint), instead of checkboxes.\n\nThe accessibility model matches the multi-select `Selection` story: container `role="list"`, items `role="listitem"`, each radio labelled via `aria-labelledby` pointing to the item title\'s `id`, and `tabindex="-1"` on the radio so the `<li>` is the sole roving focus target. Do **not** add `aria-selected` to the list items.\n'}}};const h=()=>v;h.parameters={docs:{description:{story:'Some list item can be made inactive, to make it non-clickable.\n\n**Accessibility:** An inactive item must be removed from the keyboard tab order — its link carries `tabindex="-1"` and `aria-disabled="true"`, and it is never the roving entry point. The `tabindex="0"` entry stop is placed on the first **active** item instead.\n'}}};const o=()=>x;o.storyName="Infinite scroll";o.parameters={docs:{description:{story:`If height for list is fixed and there are more list otem to show, then we should be able to scroll to next list items.
`}}};const g=()=>R;g.parameters={docs:{description:{story:"To be used in a popover containing sophisticated search results."}}};const r=()=>E;r.storyName="List with long Title and Secondary Text";r.parameters={docs:{description:{story:'By default, long title and secondary text is truncated with an ellipsis. Wrapping can be enabled at three levels:\n\n**List level** — add `fd-list--wrap` to the root element to wrap all items:\n```html\n<ul class="fd-list fd-list--wrap">\n```\n\n**Item level** — add `fd-list__item--wrap` to a single list item:\n```html\n<li class="fd-list__item fd-list__item--wrap">\n```\n\n**Element level** — add modifier classes to individual elements:\n- `fd-list__title--wrap`\n- `fd-list__secondary--wrap`'}}};const X=["Standard","Unread","Interactive","Navigation","Buttons","NavigationIndicator","ActionList","SecondaryData","ItemCounter","Icons","Groups","Footer","Borderless","Selection","SingleSelection","Inactive","Scroll","SearchResults","LongText"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"() => standardExampleHtml",...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"() => unreadExampleHtml",...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"() => interactiveExampleHtml",...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"() => navigationExampleHtml",...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"() => buttonsExampleHtml",...p.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"() => navigationIndicatorExampleHtml",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"() => actionListExampleHtml",...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"() => secondaryDataExampleHtml",...s.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:"() => itemCounterExampleHtml",..._.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"() => iconsExampleHtml",...l.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"() => groupsExampleHtml",...a.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"() => footerExampleHtml",...u.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:"() => borderlessExampleHtml",...f.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:"() => selectionExampleHtml",...b.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"() => singleSelectionExampleHtml",...n.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:"() => inactiveExampleHtml",...h.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"() => scrollExampleHtml",...o.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"() => searchResultsExampleHtml",...g.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"() => longTextExampleHtml",...r.parameters?.docs?.source}}};export{e as ActionList,f as Borderless,p as Buttons,u as Footer,a as Groups,l as Icons,h as Inactive,c as Interactive,_ as ItemCounter,r as LongText,m as Navigation,t as NavigationIndicator,o as Scroll,g as SearchResults,s as SecondaryData,b as Selection,n as SingleSelection,i as Standard,d as Unread,X as __namedExportsOrder,K as default};
