# Surya’s portfolio

## Publish on GitHub Pages

1. Create a repository. Upload the contents of this folder to the main branch. Check that docs/index.html exists at that exact path in the repository.
2. In Settings → Pages, select Deploy from a branch. Choose main and /docs, then Save.
3. Open the URL displayed in Pages once deployment finishes. The site uses relative paths so it works under a repository name.

The complete web build is included. No Flutter installation or build step is needed to publish. For a local check run `python -m http.server 8000 --directory docs` and visit http://localhost:8000/.

## Edit

- docs/index.html, style.css and hero.js contain the native site. The portrait uses a WebGL depth mesh fitted to Surya’s cutout. Drag to turn, double-click to reset, or focus it and use arrows and Home. This is a limited-angle relief. Browsers without WebGL use a CSS tilt.
- work/lib/main.dart contains the Flutter project viewer. The native details in docs/index.html remain available if the Flutter app fails to start. Edit both copies of the project descriptions together.
- To rebuild the viewer with Flutter 3.35.7, run `flutter pub get` then `flutter build web --release --no-web-resources-cdn --pwa-strategy=none` inside work. Replace docs/projects with the contents of work/build/web. Keep the relative base href in work/web/index.html.
- The public résumé and contact link include the email address. The original home address and phone number are omitted.
- The standalone HTML preview uses native project details so it works without a server. Publish the docs folder for the Flutter version.
