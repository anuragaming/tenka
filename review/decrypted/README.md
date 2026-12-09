# Tenka extracted application bundle

Extracted from commit `240b5accc275d7f022bfe8fb2648db411abca949` in this repository. These files are a review aid, not the project’s original source tree.

## Contents

- `raw/`: decrypted and decompressed app payload as emitted by the existing loader. `script_0.js` through `script_38.js` retain their execution order. `mod_*.js` files correspond to the `@m/<id>` module IDs in `module-order.txt`. `index.html`, `style.css`, and `app.js` are the matching payload resources.
- `string-decoded/`: 48 JavaScript files where the embedded string-table calls were replaced with their decoded string literals. Other files did not match the decoder pattern.
- `module-order.txt`: module loading order from the payload.

The bundle’s outer encryption and compression are fully removed. The string pass does not restore original variable names, comments, formatting, or source maps; some inner obfuscation remains. Use `raw/` when exact extracted bytes matter.

The app may fetch game assets from external hosts at runtime. These extracted files have not been modified in the deployed app and should be reviewed as text before running.
