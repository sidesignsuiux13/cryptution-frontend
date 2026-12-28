# CrypTution frontend

The main branch preserves the compiled browser files served by https://cryptution-dev.vinsys.live/ on 28 December 2026. Run `python3 server.py` and visit http://127.0.0.1:4173/. For static hosting publish only `public/` at the domain root and rewrite page routes to index.html.

External services, analytics, fonts and links retain the development site's configuration. Review these before deploying. No backend is included.

The separate `source-november` branch contains the editable React/Vite project from the 23 November Dev archive (3e150ead9dd735f9b0f628c5cf491a186b9927db), excluding the Bitbucket deployment pipeline. It builds a different version. Use `git switch source-november`, `npm ci` and `npm run dev` to work on that version.
