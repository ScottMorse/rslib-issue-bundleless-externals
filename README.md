# Issue: inconsistent externals behavior in bundleless mode

See `rslib.config.ts`. The idea is that we use bundleless mode, but we intend to include the dependencies `"shell-quote"` and `"strip-json-comments"` in the output.

`"strip-json-comments"`'s code is included successfully. It's a relatively simply library with a single `index.js` with a default ESM export.

`"shell-quote"`'s code is **not** included successfully. It uses CJS exports and has three source code files: `parse.js`, `quote.js`, and `index.js` (which re-exports the other two). The output `index.js` seems to expect `./parse.js` and `./quote.js` to exist, but they don't.

The build is actually broken, as trying to use the resulting `index.js` results in an error such as `error: Cannot find module './parse.js'...`, regardless of whether `"shell-quote"` is installed or not.

Switching to bundle mode (`bundle: true`) results in no issues.

## Testing this example

I used `bun` to test this, since this is what I'm using in the library where I encountered this originally.

`bun install` and `bun run build` should create `dist/`.

`dist-example/` is just a copy of `dist/` for visibility convenience that I created with the config seen here.

### Note

I understand this isn't the most real-world example, since the source code is one file, where you might as well use bundle mode, but I originally found this issue in a library where I wanted to preserve the original
module structure in the output while also including dependencies' code in the build.
