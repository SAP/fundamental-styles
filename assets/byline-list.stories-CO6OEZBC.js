/* empty css             *//* empty css             *//* empty css                 *//* empty css             *//* empty css               */import"./iframe-D0oicWeW.js";import"./preload-helper-CR6acF8F.js";const f=`<h4 id="O09lk8">Standard</h4>
<ul class="fd-list fd-list--byline fd-list--unread-indicator" role="list" aria-labelledby="O09lk8">
    <li role="listitem" tabindex="0" class="fd-list__item fd-list__item--unread is-selected">
        <span class="sap-icon--circle-task-2 fd-list__notification"></span>
        <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--activate"></i></span>
        <div class="fd-list__content">
            <span class="fd-list__title" id="O09lk1">Title</span>
            <span class="fd-list__byline">Byline (description)</span>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--unread">
        <span class="sap-icon--circle-task-2 fd-list__notification"></span>
        <span class="fd-image--s fd-list__thumbnail" role="img" aria-label="Godafoss waterfall in northern Iceland"
              style="background-image: url('assets/images/backgrounds/Godafoss_waterfall_in_northern_Iceland.jpg'); background-size:cover;"></span>
        <div class="fd-list__content">
            <div class="fd-list__title">List item with 2-column byline</div>
            <div class="fd-list__byline fd-list__byline--2-col">
                <div class="fd-list__byline-left">First text item in byline (standard text)</div>
                <div class="fd-list__byline-right">Second text item in byline (can be semantic)</div>
            </div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
        <span class="fd-image--s fd-list__thumbnail" role="img" aria-label="Godafoss waterfall in northern Iceland"
              style="background-image: url('assets/images/backgrounds/Godafoss_waterfall_in_northern_Iceland.jpg'); background-size:cover;"></span>
        <div class="fd-list__content">
            <div class="fd-list__title">List item with 2-column byline</div>
            <div class="fd-list__byline fd-list__byline--2-col">
                <div class="fd-list__byline-left">First text item in byline (standard text)</div>
                <div class="fd-list__byline-right">Second text item in byline (can be semantic)</div>
            </div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--unread">
        <span class="sap-icon--circle-task-2 fd-list__notification"></span>
        <div class="fd-list__content">
            <div class="fd-list__title">Text-only list item</div>
            <div class="fd-list__byline">Byline (description)</div>
        </div>
    </li>
</ul>

<h4 id="O09lk9">Navigation</h4>
<ul class="fd-list fd-list--byline fd-list--navigation fd-list--unread-indicator" role="list" aria-labelledby="O09lk9">
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--link fd-list__item--unread">
        <span class="sap-icon--circle-task-2 fd-list__notification"></span>
        <a tabindex="0" class="fd-list__link" href="#">
            <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--activate"></i></span>
            <div class="fd-list__content">
                <div class="fd-list__title">Title</div>
                <div class="fd-list__byline">Byline (description)</div>
            </div>
        </a>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--link fd-list__item--unread is-selected">
        <span class="sap-icon--circle-task-2 fd-list__notification"></span>
        <a tabindex="-1" class="fd-list__link" href="#">
            <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
            <div class="fd-list__content">
                <div class="fd-list__title">List item with no byline</div>
            </div>
        </a>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--link">
        <a tabindex="-1" class="fd-list__link" href="#">
        <span class="fd-image--s fd-list__thumbnail" role="img" aria-label="Godafoss waterfall in northern Iceland"
              style="background-image: url('assets/images/backgrounds/Godafoss_waterfall_in_northern_Iceland.jpg'); background-size:cover;"></span>
            <div class="fd-list__content">
                <div class="fd-list__title">List item with 2-column byline</div>
                <div class="fd-list__byline fd-list__byline--2-col">
                    <div class="fd-list__byline-left">First text item in byline (standard text)</div>
                    <div class="fd-list__byline-right">Second text item in byline (can be semantic)</div>
                </div>
            </div>
        </a>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--link">
        <a tabindex="-1" class="fd-list__link" href="#">
            <div class="fd-list__content">
                <div class="fd-list__title">Text-only list item</div>
                <div class="fd-list__byline">Byline (description)</div>
            </div>
        </a>
    </li>
</ul>
`,b=`<div style="margin-bottom: 2rem;">
    <p id="byline-long-text-default-label" class="fd-form-label" style="margin-bottom: 0.5rem;">Default — truncation</p>
    <ul class="fd-list fd-list--byline" role="list" aria-labelledby="byline-long-text-default-label">
        <li role="listitem" tabindex="0" class="fd-list__item">
            <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--activate"></i></span>
            <div class="fd-list__content">
                <div class="fd-list__title">Annual Budget Review for Q3 and Q4 — please review the attached documents and provide your feedback before the end of the fiscal quarter to ensure timely processing.</div>
                <div class="fd-list__byline">Finance · Updated 2 hours ago by Michael Thompson, Senior Analyst, Global Finance Division, Central Europe · Reviewed by Anna Schmidt, Finance Controller · Pending approval from Regional CFO</div>
            </div>
        </li>
    </ul>
</div>

<div style="margin-bottom: 2rem;">
    <p id="byline-long-text-list-level-label" class="fd-form-label" style="margin-bottom: 0.5rem;">List level — <code>fd-list--wrap</code></p>
    <ul class="fd-list fd-list--byline fd-list--wrap" role="list" aria-labelledby="byline-long-text-list-level-label">
        <li role="listitem" tabindex="0" class="fd-list__item">
            <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
            <div class="fd-list__content">
                <div class="fd-list__title">All titles wrap at list level, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</div>
                <div class="fd-list__byline">All bylines wrap too, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</div>
            </div>
        </li>
    </ul>
</div>

<div style="margin-bottom: 2rem;">
    <p id="byline-long-text-item-level-label" class="fd-form-label" style="margin-bottom: 0.5rem;">Item level — <code>fd-list__item--wrap</code> (collapsed and expanded states)</p>
    <!-- The fd-list__link--more element is placed outside fd-list__title so it stays
         visible even when the title truncates. -->
    <ul class="fd-list fd-list--byline" role="list" aria-labelledby="byline-long-text-item-level-label">
        <li role="listitem" tabindex="0" class="fd-list__item">
            <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
            <div class="fd-list__content">
                <div class="fd-list__title">Collapsed — title truncated, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.</div>
                <a href="#" class="fd-link fd-list__link--more" aria-expanded="false" tabindex="0"><span class="fd-link__content">More</span></a>
                <div class="fd-list__byline">Byline truncated, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</div>
            </div>
        </li>
        <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--wrap">
            <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
            <div class="fd-list__content">
                <div class="fd-list__title">Expanded — fd-list__item--wrap applied, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco. <a href="#" class="fd-link fd-list__link--more" aria-expanded="true" tabindex="0"><span class="fd-link__content">Less</span></a></div>
                <div class="fd-list__byline">Byline wraps too, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.</div>
            </div>
        </li>
    </ul>
</div>

<div>
    <p id="byline-long-text-element-level-label" class="fd-form-label" style="margin-bottom: 0.5rem;">Element level — <code>fd-list__title--wrap</code> / <code>fd-list__byline--wrap</code></p>
    <ul class="fd-list fd-list--byline" role="list" aria-labelledby="byline-long-text-element-level-label">
        <li role="listitem" tabindex="0" class="fd-list__item">
            <span class="fd-image--s fd-list__thumbnail" role="img" aria-label="Godafoss waterfall in northern Iceland"
                style="background-image: url('assets/images/backgrounds/Godafoss_waterfall_in_northern_Iceland.jpg'); background-size:cover;"></span>
            <div class="fd-list__content">
                <div class="fd-list__title fd-list__title--wrap">Only the title wraps here, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</div>
                <div class="fd-list__byline fd-list__byline--2-col fd-list__byline--wrap">
                    <div class="fd-list__byline-left">First text item in byline, Lorem ipsum dolor sit amet, consectetur adipiscing elit.</div>
                    <div class="fd-list__byline-right">Second text item (semantic)</div>
                </div>
            </div>
        </li>
    </ul>
</div>
`,p=`<ul class="fd-list fd-list--byline" role="list" aria-label="Byline list with item counter">
<li role="listitem" tabindex="0" class="fd-list__item">
    <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--activate"></i></span>
    <div class="fd-list__content">
      <div class="fd-list__title fd-list__title--wrap">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore</div>
      <div class="fd-list__byline fd-list__byline--wrap">Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec velit neque, auctor sit amet aliquam vel, ullamcorper sit amet ligula. Proin elementum sapien vel enim facilisis, at faucibus nibh ornare. Pellentesque habitant morbi tristique senectus et netus</div>
    </div>
    <span class="fd-list__item-counter">123</span>
</li>
<li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
    <div class="fd-list__content">
      <div class="fd-list__title">List item with no byline</div>
    </div>
    <span class="fd-list__item-counter">456</span>
</li>
<li role="listitem" tabindex="-1" class="fd-list__item">
  <span class="fd-image--s fd-list__thumbnail" role="img" aria-label="Godafoss waterfall in northern Iceland"
style="background-image: url('assets/images/backgrounds/Godafoss_waterfall_in_northern_Iceland.jpg'); background-size:cover;"></span>
  <div class="fd-list__content">
      <div class="fd-list__title">List item with 2-column byline</div>
      <div class="fd-list__byline fd-list__byline--2-col">
          <div class="fd-list__byline-left">First text item in byline (standard text)</div>
          <div class="fd-list__byline-right">Second text item in byline (can be semantic)</div>
      </div>
  </div>
  <span class="fd-list__item-counter">12345</span>
</li>
<li role="listitem" tabindex="-1" class="fd-list__item">
    <div class="fd-list__content">
      <div class="fd-list__title">Text-only list item</div>
      <div class="fd-list__byline">Byline (description)</div>
    </div>
    <span class="fd-list__item-counter">67890</span>
</li>
</ul>
`,u=`<ul class="fd-list fd-list--selection fd-list--byline fd-list--navigation fd-list--navigation-indication" role="list"
    aria-label="Byline selection and navigation list">
    <li role="listitem" tabindex="0" class="fd-list__item">
        <div class="fd-form-item fd-list__form-item">
            <input type="checkbox" class="fd-checkbox" id="Ai4ez6118N" tabindex="-1" aria-labelledby="Ki81L2">
            <label class="fd-checkbox__label" for="Ai4ez6118N">
                <span class="fd-checkbox__checkmark" aria-hidden="true"></span>
            </label>
        </div>
        <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--activate"></i></span>
        <div class="fd-list__content">
            <span class="fd-list__title" id="Ki81L2">Title</span>
            <span class="fd-list__byline">Byline (description)</span>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--link is-selected">
        <div class="fd-form-item fd-list__form-item">
            <input type="checkbox" class="fd-checkbox" id="Ai4ez6119N" checked tabindex="-1" aria-labelledby="Ki81L3">
            <label class="fd-checkbox__label" for="Ai4ez6119N">
                <span class="fd-checkbox__checkmark" aria-hidden="true"></span>
            </label>
        </div>
        <a tabindex="-1" class="fd-list__link fd-list__link--navigation-indicator is-navigated" href="#">
            <span class="fd-image--s fd-list__thumbnail" role="img" aria-label="Godafoss waterfall in northern Iceland"
                  style="background-image: url('assets/images/backgrounds/Godafoss_waterfall_in_northern_Iceland.jpg'); background-size:cover;"></span>
            <div class="fd-list__content">
                <div class="fd-list__title" id="Ki81L3">List item with 2-column byline</div>
                <div class="fd-list__byline fd-list__byline--2-col">
                    <div class="fd-list__byline-left">First text item in byline (standard text)</div>
                    <div class="fd-list__byline-right">Second text item in byline (can be semantic)</div>
                </div>
            </div>
        </a>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--link">
        <div class="fd-form-item fd-list__form-item">
            <input type="checkbox" class="fd-checkbox" id="Ai4ez61110N" tabindex="-1" aria-labelledby="Ki81L4">
            <label class="fd-checkbox__label" for="Ai4ez61110N">
                <span class="fd-checkbox__checkmark" aria-hidden="true"></span>
            </label>
        </div>
        <a tabindex="-1" class="fd-list__link fd-list__link--navigation-indicator" href="#">
            <div class="fd-list__content">
                <div class="fd-list__title" id="Ki81L4">Text-only list item</div>
                <div class="fd-list__byline">Byline (description)</div>
            </div>
        </a>
    </li>
</ul>
`,v=`<ul class="fd-list fd-list--selection fd-list--byline" role="list" aria-label="Byline selection list">
    <li role="listitem" tabindex="0" class="fd-list__item fd-list__item--wrap is-selected">
        <div class="fd-form-item fd-list__form-item">
            <input type="checkbox" class="fd-checkbox" id="Ai4ez6111Z" checked tabindex="-1" aria-labelledby="O09lk1">
            <label class="fd-checkbox__label" for="Ai4ez6111Z">
                <span class="fd-checkbox__checkmark" aria-hidden="true"></span>
            </label>
        </div>
        <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--activate"></i></span>
        <div class="fd-list__content">
            <span class="fd-list__title" id="O09lk1">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor in reprehenderit</span>
            <span class="fd-list__byline">Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec velit neque, auctor sit amet aliquam vel, ullamcorper sit amet ligula. Proin elementum sapien vel enim facilisis</span>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
        <div class="fd-form-item fd-list__form-item">
            <input type="checkbox" class="fd-checkbox" id="Ai4ez6112X" tabindex="-1" aria-labelledby="O09lk2">
            <label class="fd-checkbox__label" for="Ai4ez6112X">
                <span class="fd-checkbox__checkmark" aria-hidden="true"></span>
            </label>
        </div>
        <span class="fd-image--s fd-list__thumbnail" role="img" aria-label="Godafoss waterfall in northern Iceland"
              style="background-image: url('assets/images/backgrounds/Godafoss_waterfall_in_northern_Iceland.jpg'); background-size:cover;"></span>
        <div class="fd-list__content">
            <div class="fd-list__title fd-list__title--wrap" id="O09lk2">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore</div>
            <div class="fd-list__byline fd-list__byline--wrap fd-list__byline--2-col">
                <div class="fd-list__byline-left">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur, excepteur sint occaecat cupidatat non proident</div>
                <div class="fd-list__byline-right">Second text item in byline (can be semantic)</div>
            </div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
        <div class="fd-form-item fd-list__form-item">
            <input type="checkbox" class="fd-checkbox" id="Ai4ez6113C" tabindex="-1" aria-labelledby="O09lk3">
            <label class="fd-checkbox__label" for="Ai4ez6113C">
                <span class="fd-checkbox__checkmark" aria-hidden="true"></span>
            </label>
        </div>
        <div class="fd-list__content">
            <div class="fd-list__title" id="O09lk3">Text-only list item</div>
            <div class="fd-list__byline">Byline (description)</div>
        </div>
    </li>
</ul>`,h=`<ul class="fd-list fd-list--no-border fd-list--byline" role="list" aria-label="Borderless byline list">
<li role="listitem" tabindex="0" class="fd-list__item">
    <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--activate"></i></span>
    <div class="fd-list__content">
      <div class="fd-list__title">Title</div>
      <div class="fd-list__byline">Byline (description)</div>
    </div>
</li>
<li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
    <div class="fd-list__content">
      <div class="fd-list__title">list item with no byline</div>
    </div>
</li>
<li role="listitem" tabindex="-1" class="fd-list__item">
  <span class="fd-image--s fd-list__thumbnail" role="img" aria-label="Godafoss waterfall in northern Iceland"
style="background-image: url('assets/images/backgrounds/Godafoss_waterfall_in_northern_Iceland.jpg'); background-size:cover;"></span>
  <div class="fd-list__content">
      <div class="fd-list__title">List item with 2-column byline</div>
      <div class="fd-list__byline fd-list__byline--2-col">
          <div class="fd-list__byline-left">First text item in byline (standard text)</div>
          <div class="fd-list__byline-right fd-list__byline-right--positive">Second text item in byline (positive)</div>
      </div>
  </div>
</li>
<li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--world"></i></span>
  <div class="fd-list__content">
      <div class="fd-list__title fd-list__title--wrap">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur</div>
      <div class="fd-list__byline fd-list__byline--2-col">
          <div class="fd-list__byline-left">First text item in byline (standard text)</div>
          <div class="fd-list__byline-right fd-list__byline-right--informative">Second text item in byline (information)</div>
      </div>
  </div>
</li>
</ul>
`,y=`<ul class="fd-list fd-list--byline fd-list--navigation fd-list--navigation-indication" role="list" aria-label="Byline navigation indicator list">
<li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--link ">
  <a tabindex="0" class="fd-list__link fd-list__link--navigation-indicator" href="#">
    <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--activate"></i></span>
    <div class="fd-list__content">
      <div class="fd-list__title fd-list__title--wrap">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore</div>
      <div class="fd-list__byline fd-list__byline--wrap">Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec velit neque, auctor sit amet aliquam vel, ullamcorper sit amet ligula. Proin elementum sapien vel enim facilisis, at faucibus nibh ornare. Pellentesque habitant morbi tristique senectus et netus</div>
    </div>
  </a>
</li>
<li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--link is-selected">
  <a tabindex="-1" class="fd-list__link fd-list__link--navigation-indicator is-navigated" href="#">
    <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
    <div class="fd-list__content">
      <div class="fd-list__title">List item with no byline</div>
    </div>
  </a>
</li>
<li role="listitem" tabindex="-1" class="fd-list__item">
        <span role="img" class="fd-image--s fd-list__thumbnail" aria-label="Waterfall in northern Iceland"
  style="background-image: url('assets/images/backgrounds/Godafoss_waterfall_in_northern_Iceland.jpg'); background-size:cover;"></span>
      <div class="fd-list__content">
          <div class="fd-list__title">List item with 2-column byline</div>
          <div class="fd-list__byline fd-list__byline--2-col">
              <div class="fd-list__byline-left">First text item in byline (standard text)</div>
              <div class="fd-list__byline-right">Second text item in byline (can be semantic)</div>
          </div>
      </div>
</li>
</ul>
`,g=`<ul class="fd-list fd-list--byline" role="list" aria-label="Interactive byline list states">
    <li role="listitem" tabindex="0" class="fd-list__item fd-list__item--interractive">
        <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--activate"></i></span>
        <div class="fd-list__content">
            <div class="fd-list__title">Title</div>
            <div class="fd-list__byline">Byline</div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--interractive is-hover">
        <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
        <div class="fd-list__content">
            <div class="fd-list__title">Hover State</div>
            <div class="fd-list__byline">Byline</div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--interractive is-active">
        <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
        <div class="fd-list__content">
            <div class="fd-list__title">Active State</div>
            <div class="fd-list__byline">Byline</div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--interractive is-selected">
        <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
        <div class="fd-list__content">
            <div class="fd-list__title">Selected State</div>
            <div class="fd-list__byline">Byline</div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--interractive is-selected is-hover">
        <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
        <div class="fd-list__content">
            <div class="fd-list__title">Selected and Hover States</div>
            <div class="fd-list__byline">Byline</div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--interractive is-focus">
      <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
      <div class="fd-list__content">
          <div class="fd-list__title">Focus States</div>
          <div class="fd-list__byline">Byline</div>
      </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--interractive is-selected is-focus">
      <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
      <div class="fd-list__content">
          <div class="fd-list__title">Selected and Focus States</div>
          <div class="fd-list__byline">Byline</div>
      </div>
    </li>
</ul>
`,x=`<ul class="fd-list fd-list--byline" role="list" aria-label="Byline list with action buttons">
    <li role="listitem" tabindex="0" class="fd-list__item">
        <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--activate"></i></span>
        <div class="fd-list__content">
            <span class="fd-list__title fd-list__title--wrap">List item 1</span>
            <span class="fd-list__byline">Byline (description) List item 1 </span>
        </div>
        <button class="fd-button fd-button--transparent fd-list__button" aria-label="Edit" title="Edit">
            <i class="sap-icon--edit" aria-hidden="true"></i>
        </button>
        <button class="fd-button fd-button--transparent fd-list__button" aria-label="Delete" title="Delete">
            <i class="sap-icon--decline" aria-hidden="true"></i>
        </button>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
        <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--activate"></i></span>
        <div class="fd-list__content">
            <span class="fd-list__title fd-list__title--wrap"
                >Title that wraps. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                consequat, duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur</span
            >
            <span class="fd-list__byline fd-list__byline--wrap"
                >Byline that wraps. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec velit
                neque, auctor sit amet aliquam vel, ullamcorper sit amet ligula. Proin elementum sapien vel enim facilisis, at faucibus
                nibh ornare. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas</span
            >
        </div>
        <button class="fd-button fd-button--transparent fd-list__button" aria-label="Edit" title="Edit">
            <i class="sap-icon--edit" aria-hidden="true"></i>
        </button>
        <button class="fd-button fd-button--transparent fd-list__button" aria-label="Delete" title="Delete">
            <i class="sap-icon--decline" aria-hidden="true"></i>
        </button>
    </li>
</ul>
`,k=`<ul class="fd-list fd-list--byline fd-list--navigation" role="list" aria-label="Byline navigation list">
<li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--link">
  <a tabindex="0" class="fd-list__link" href="#">
    <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--activate"></i></span>
    <div class="fd-list__content">
      <div class="fd-list__title">Title</div>
      <div class="fd-list__byline">Byline (description)</div>
    </div>
  </a>
</li>
<li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--link is-selected">
  <a tabindex="-1" class="fd-list__link" href="#">
    <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
    <div class="fd-list__content">
      <div class="fd-list__title">List item with no byline</div>
    </div>
  </a>
</li>
<li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--link">
  <a tabindex="-1" class="fd-list__link" href="#">
      <span class="fd-image--s fd-list__thumbnail" role="img" aria-label="Godafoss waterfall in northern Iceland"
  style="background-image: url('assets/images/backgrounds/Godafoss_waterfall_in_northern_Iceland.jpg'); background-size:cover;"></span>
      <div class="fd-list__content">
          <div class="fd-list__title">List item with 2-column byline</div>
          <div class="fd-list__byline fd-list__byline--2-col">
              <div class="fd-list__byline-left">First text item in byline (standard text)</div>
              <div class="fd-list__byline-right">Second text item in byline (can be semantic)</div>
          </div>
      </div>
  </a>
</li>
<li role="listitem" tabindex="-1" class="fd-list__item fd-list__item--link">
  <a tabindex="-1" class="fd-list__link" href="#">
    <div class="fd-list__content">
      <div class="fd-list__title">Text-only list item</div>
      <div class="fd-list__byline">Byline (description)</div>
    </div>
  </a>
</li>
</ul>
`,w=`<h4 id="Att1L1">Standard size</h4>
<ul class="fd-list fd-list--byline" role="list" aria-labelledby="Att1L1">
  <li role="listitem" tabindex="0" class="fd-list__item">
      <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--attachment-photo"></i></span>
      <div class="fd-list__content">
        <div class="fd-list__title">Title</div>
        <div class="fd-list__byline">Byline (description)</div>
      </div>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
      <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--pdf-attachment"></i></span>
      <div class="fd-list__content">
        <div class="fd-list__title">List item with no byline</div>
      </div>
  </li>
  <li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--attachment-text-file"></i></span>
    <div class="fd-list__content">
        <div class="fd-list__title">List item with 2-column byline</div>
        <div class="fd-list__byline fd-list__byline--2-col">
            <div class="fd-list__byline-left">First text item in byline (standard text)</div>
            <div class="fd-list__byline-right">Second text item in byline (standard text)</div>
        </div>
    </div>
  </li>
</ul>
`,L=`<h4 id="byline-standard-size-heading">Standard size</h4>
<ul class="fd-list fd-list--byline" role="list" aria-labelledby="byline-standard-size-heading">
    <li role="listitem" tabindex="0" class="fd-list__item">
        <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--activate"></i></span>
        <div class="fd-list__content">
            <div class="fd-list__title">List Item Title</div>
            <div class="fd-list__byline">Byline (description)</div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
        <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
        <div class="fd-list__content">
            <div class="fd-list__title">List item with no byline</div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
        <span class="fd-image--s fd-list__thumbnail" role="img" aria-label="Godafoss waterfall in northern Iceland"
              style="background-image: url('assets/images/backgrounds/Godafoss_waterfall_in_northern_Iceland.jpg'); background-size:cover;"></span>
        <div class="fd-list__content">
            <div class="fd-list__title">List item with 2-column byline</div>
            <div class="fd-list__byline fd-list__byline--2-col">
                <div class="fd-list__byline-left">First text item in byline (standard text)</div>
                <div class="fd-list__byline-right">Second text item in byline (can be semantic)</div>
            </div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
        <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
        <div class="fd-list__content">
            <div class="fd-list__title">List item with no byline</div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-image--s fd-list__thumbnail" role="img" aria-label="Godafoss waterfall in northern Iceland"
          style="background-image: url('assets/images/backgrounds/Godafoss_waterfall_in_northern_Iceland.jpg'); background-size:cover;"></span>
        <div class="fd-list__content">
            <div class="fd-list__title">List item with 2-column byline</div>
            <div class="fd-list__byline fd-list__byline--2-col">
                <div class="fd-list__byline-left">First text item in byline (standard text)</div>
                <div class="fd-list__byline-right">Second text item in byline (can be semantic)</div>
            </div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
        <div class="fd-list__content">
            <div class="fd-list__title">Text-only list item</div>
            <div class="fd-list__byline">Byline (description)</div>
        </div>
    </li>
</ul>
`,S=`<h4 id="byline-group-header-size-heading">Standard size</h4>
<ul class="fd-list fd-list--byline" role="list" aria-labelledby="byline-group-header-size-heading">
    <li role="listitem" class="fd-list__group-header">
        <span class="fd-list__title" role="heading" aria-level="2" aria-roledescription="Group Header">Group header 1</span>
    </li>
    <li role="listitem" tabindex="0" class="fd-list__item">
        <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--activate"></i></span>
        <div class="fd-list__content">
            <div class="fd-list__title">List Item Title</div>
            <div class="fd-list__byline">Byline (description)</div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
        <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
        <div class="fd-list__content">
            <div class="fd-list__title">List item with no byline</div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
          <span class="fd-image--s fd-list__thumbnail" role="img" aria-label="Godafoss waterfall in northern Iceland"
              style="background-image: url('assets/images/backgrounds/Godafoss_waterfall_in_northern_Iceland.jpg'); background-size:cover;"></span>
        <div class="fd-list__content">
            <div class="fd-list__title">List item with 2-column byline</div>
            <div class="fd-list__byline fd-list__byline--2-col">
                <div class="fd-list__byline-left">First text item in byline (standard text)</div>
                <div class="fd-list__byline-right">Second text item in byline (can be semantic)</div>
            </div>
        </div>
    </li>
    <li role="listitem" class="fd-list__group-header">
        <span class="fd-list__title" role="heading" aria-level="2" aria-roledescription="Group Header">Group header 2</span>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
        <span class="fd-list__thumbnail"><i role="presentation" class="sap-icon--employee"></i></span>
        <div class="fd-list__content">
            <div class="fd-list__title">List item with no byline</div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
    <span class="fd-image--s fd-list__thumbnail" role="img" aria-label="Godafoss waterfall in northern Iceland"
          style="background-image: url('assets/images/backgrounds/Godafoss_waterfall_in_northern_Iceland.jpg'); background-size:cover;"></span>
        <div class="fd-list__content">
            <div class="fd-list__title">List item with 2-column byline</div>
            <div class="fd-list__byline fd-list__byline--2-col">
                <div class="fd-list__byline-left">First text item in byline (standard text)</div>
                <div class="fd-list__byline-right">Second text item in byline (can be semantic)</div>
            </div>
        </div>
    </li>
    <li role="listitem" tabindex="-1" class="fd-list__item">
        <div class="fd-list__content">
            <div class="fd-list__title">Text-only list item</div>
            <div class="fd-list__byline">Byline (description)</div>
        </div>
    </li>
</ul>
`,z={title:"Components/List/Byline",parameters:{description:`
Byline lists allow users to extend standard list items with additional content. To display a byline list, add the \`fd-list--byline\` modifier class to the \`fd-list\` element introduced in **Standard List**.

##Usage

**Use the byline list if:**

-	You want to include additional text in standard list items.
-	You want to present a semantic status in standard list items.

**Do not use the byline list if:**

-	You want to include objects in your list items. Instead, use the **Object List**.
-	You want to manage complex datasets that need to be extensively sorted, grouped, filtered, or edited. In this case, use a **Table**.
-	You work with complex hierarchies. In this case, use a **Tree**.

##Elements
The byline list consists of a few extra elements to add additional text and semantic colors to the list items.

| Modifier/Class | Description |
| :--------------- | :--------------- |
| \`fd-list__byline--2-col\` | Displays a 2-column byline that consists of two sides: left and right. |
| \`fd-list__byline-left\` | The left side is best suited for standard text, and occupies 60% of the available space. |
| \`fd-list__byline-right\` | The right side is best suited for supplemental information (can be a semantic status), and occupies 40% of the available space. |
| \`fd-list__byline-right--*\` | To represent a semantic status, replace the * with either: _neutral_, _positive_, _negative_, _critical_ or _informative_. |

## Accessibility

Every \`<ul role="list">\` must carry an accessible name (\`aria-label\` or \`aria-labelledby\`). The container uses \`role="list"\` and each item uses \`role="listitem"\`. The first interactive item has \`tabindex="0"\`; all other items have \`tabindex="-1"\` (roving tabindex — arrow-key JS is the consumer's responsibility).
`,tags:[]}},i=()=>L;i.storyName="Default";i.parameters={docs:{description:{story:"The default byline list dislays list items in the standard size, which is ideal for mobile. To display the byline list in compact mode (for desktop), add the `is-compact` modifier class to the main element.\n    "}}};const n=()=>w;n.parameters={docs:{description:{story:`The Attachment List shares the same specification as the Standard List with Byline. The only difference is that if two text items are set within the Byline row, the text aligned to the right is always standard text (i.e. not semantic text)
    `}}};const a=()=>k;a.parameters={docs:{description:{story:'\nByline list items can contain navigation links. To add navigation, add the `fd-list--navigation` modifier class to the list and the `fd-list__item--link` modifier class to the list elements that contain links. All items should be navigable.\n\n**Accessibility:** Navigation links (`<a class="fd-list__link">`) must have a real `href` attribute. `is-selected` and `is-navigated` are visual-only classes; do not add `aria-selected` to `listitem` elements — it is an invalid attribute on that role.\n'}}};const d=()=>x;d.parameters={docs:{description:{story:'\nByline list items can contain action buttons. Icon-only buttons **must** have an `aria-label` and a `title` attribute, and the icon element must carry `aria-hidden="true"`.\n\n```html\n<button class="fd-button fd-button--transparent fd-list__button" aria-label="Edit" title="Edit">\n  <i class="sap-icon--edit" aria-hidden="true"></i>\n</button>\n```\n'}}};const o=()=>g;o.parameters={docs:{description:{story:"The `fd-list__item--interractive` will force list item to handle hover and active states. Usage of this modifier is not needed on `Selection`, `Navigation` and `Action` modes."}}};const e=()=>y;e.storyName="Navigation indicators";e.parameters={docs:{description:{story:"\nIf only some of the list items are navigable, you should indicate them with an arrow icon. To display navigation indicators, add the `fd-list--navigation-indication` modifier class to the unordered list element. Do not show indicators if all items are navigable. In this case, use a byline list with navigation (in the example above).\n"}}};const r=()=>h;r.parameters={docs:{description:{story:"To display a borderless byline list, add the `fd-list--no-border` modifier class to the main element.\n    "}}};const c=()=>v;c.parameters={docs:{description:{story:'\nByline list items can display checkboxes that users can select from. To display byline list items with selection, add the `fd-list--selection` modifier class to the main element. To create checkbox form items, add the `fd-list__form-item` class within each list element.\n\n**Accessibility:** Use `role="list"` / `role="listitem"` (not `listbox`/`option`). Selection state is carried by the native `<input type="checkbox">`. Each checkbox must be labelled via `aria-labelledby` pointing to the item title\'s `id`. Do **not** add `aria-selected` to `<li>` elements.\n    '}}};const t=()=>u;t.storyName="Selection with navigation";t.parameters={docs:{description:{story:"To display byline list items with selection and navigation, add these following modifier classes to the main element:\n\n- `fd-list--byline`\n- `fd-list--selection`\n- `fd-list--navigation`\n- `fd-list--navigation-indicator`\n    "}}};const _=()=>p;_.storyName="Byline List with Counter";i.parameters={docs:{}};const s=()=>b;s.storyName="List with long Title and Byline";s.parameters={docs:{description:{story:'By default, long title and byline text is truncated with an ellipsis. Wrapping can be enabled at three levels:\n\n**List level** — add `fd-list--wrap` to the root element to wrap all items:\n```html\n<ul class="fd-list fd-list--byline fd-list--wrap">\n```\n\n**Item level** — add `fd-list__item--wrap` to a single list item:\n```html\n<li class="fd-list__item fd-list__item--wrap">\n```\n\n**Element level** — add modifier classes to individual elements:\n- `fd-list__title--wrap`\n- `fd-list__byline--wrap`\n\n**Show More / Show Less accessibility** — when a trigger link is present, use `aria-expanded` to communicate the current state to assistive technologies. Set `aria-expanded="false"` in the collapsed (truncated) state and `aria-expanded="true"` in the expanded (wrapped) state. The JS toggling logic lives in the consuming framework; fund-styles provides only the visual affordance via `fd-list__link--more`:\n```html\n<!-- Collapsed -->\n<a href="#" class="fd-link fd-list__link--more" aria-expanded="false">More</a>\n\n<!-- Expanded -->\n<a href="#" class="fd-link fd-list__link--more" aria-expanded="true">Less</a>\n```\n\nWhen more than 100 characters for small screens or 300 characters for medium to large screens are used, a clickable "MORE" link should be displayed to reveal the entire contents of the text.'}}};const l=()=>S;l.storyName="With Group Header";l.parameters={docs:{description:{story:'Group headers are flat `listitem` siblings inside the same `role="list"`. They are **not** interactive and are excluded from the roving-tabindex sequence. Add heading semantics to the title span:\n```html\n<span class="fd-list__title" role="heading" aria-level="2" aria-roledescription="Group Header">Group header 1</span>\n```\nChoose `aria-level` to reflect the heading depth on the surrounding page.'}}};const m=()=>f;m.parameters={docs:{description:{story:`<span class="fd-info-label fd-info-label--accent-color-1"><span class="fd-info-label__text">non-fiori 3</span></span><br>
    `}}};const A=["Standard","Attachment","Navigation","Buttons","Interractive","NavigationIndicator","Borderless","Selection","SelectionAndNavigation","Counter","LongText","GroupHeader","UnreadNotification"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"() => standardExampleHtml",...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"() => attachmentExampleHtml",...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"() => navigationExampleHtml",...a.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"() => buttonsExampleHtml",...d.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"() => interractiveExampleHtml",...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"() => navigationIndicatorExampleHtml",...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"() => borderlessExampleHtml",...r.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"() => selectionExampleHtml",...c.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"() => selectionAndNavigationExampleHtml",...t.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:"() => counterExampleHtml",..._.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"() => longTextExampleHtml",...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"() => groupHeaderExampleHtml",...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"() => unreadNotificationExampleHtml",...m.parameters?.docs?.source}}};export{n as Attachment,r as Borderless,d as Buttons,_ as Counter,l as GroupHeader,o as Interractive,s as LongText,a as Navigation,e as NavigationIndicator,c as Selection,t as SelectionAndNavigation,i as Standard,m as UnreadNotification,A as __namedExportsOrder,z as default};
