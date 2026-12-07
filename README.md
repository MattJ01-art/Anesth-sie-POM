# Anesthésie POM — pages GitHub Pages

## Shared floating navigation

The shared floating pill navigation is in `assets/floating-nav.js`. It provides Home, Back, and a Sections menu. It is local to this project and has no Jimdo dependency.

For every page, keep this script tag just before `</body>`:

```html
<script src="/Anesth-sie-POM/assets/floating-nav.js" defer></script>
```

The patient-profile mobile enhancement is in `assets/patient-profile-mobile.js`. Include it on the homepage (where the patient profile is currently defined) with:

```html
<script src="/Anesth-sie-POM/assets/patient-profile-mobile.js" defer></script>
```

It swaps the three date text boxes for the phone's native date picker and displays only the male/female symbols. Birth date is used only to calculate age and is not stored. Keep the existing hidden date inputs and patient-profile calculation code intact.

When replacing a placeholder with your widget, replace the page content but keep the viewport meta tag in `<head>` and the shared script tags before `</body>`. Use `_templates/page-placeholder.html` as the starter for future pages.
