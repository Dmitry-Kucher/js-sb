# Bubble Blaster (js-sb)

[Play the arcade demo](https://dmitry-kucher.github.io/js-sb/). Use the arrow keys to move and Space to fire. The on-screen buttons also work with touch.

Build with `npm ci` and `NODE_OPTIONS=--openssl-legacy-provider npm run build` on current Node.js. Copy the contents of `static/` into `dist/`, then serve `dist/` over HTTP. The compatibility flag is for the existing Webpack 4 build.
