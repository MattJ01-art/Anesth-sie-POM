# Anesthésie POM — pages GitHub Pages

## Shared floating navigation

The shared floating pill navigation is in `assets/floating-nav.js`. It provides Home, Back, and a Sections menu. It is local to this project and has no Jimdo dependency.

For every page, keep this script tag just before `</body>`:

```html
<script src="/Anesth-sie-POM/assets/floating-nav.js" defer></script>
```

When replacing a placeholder with your widget, replace the page content but keep the viewport meta tag in `<head>` and the shared script tag before `</body>`. Use `_templates/page-placeholder.html` as the starter for future pages.
