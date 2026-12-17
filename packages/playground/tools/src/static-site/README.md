# StillPress runtime

The website and CLI load `stillpress.zip` on demand. It contains six PHP
source files from Adam Zieliński’s [StillPress 0.1.0](https://github.com/adamziel/wp-extensions/tree/a51d4b0081bbab0a45b157b49f9d699c86ca5179/static-site-generator)
(GPL-2.0-or-later). Both entry points can render without fetching executable
code from GitHub.

`stillpress.patch` fixes links to percent-encoded filenames, preserves the
requested page of split posts, and reports missing linked assets. Once these
changes land upstream, update the pinned revision in the script and drop the
corresponding patch hunks. When the patch is empty, remove the patch and the
`git apply` step.

To rebuild from the repository root, point the script at a clone of
[wp-extensions](https://github.com/adamziel/wp-extensions) containing the pinned
commit. The script reads committed files, ignoring local edits.

```sh
python3 packages/playground/tools/src/static-site/bundle-stillpress.py /path/to/wp-extensions
git diff --exit-code -- packages/playground/tools/src/static-site/stillpress.zip
```

Run the [static export example](../../../../../examples/static-site-generator/README.md)
after updating the runtime.
