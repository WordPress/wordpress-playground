# Update the StillPress runtime

The website and CLI load `stillpress.zip` on demand. It contains six PHP files
from [StillPress 0.1.0](https://github.com/adamziel/wp-extensions/tree/a51d4b0081bbab0a45b157b49f9d699c86ca5179/static-site-generator)
by Adam Zieliński, licensed under GPL-2.0-or-later.

`stillpress.patch` keeps page and asset URLs distinct after decoding, renders
split posts, and rejects HTTP errors in both internal render paths. It also
lets Playground check each linked file before copying it and report skipped
assets. When upstream includes a fix, update `REVISION` in
`bundle-stillpress.py` and remove that part of the patch. Remove the patch and
the `git apply` step once upstream covers all of these cases.

To verify the checked-in ZIP, run these commands from the repository root.
Use a clone of [wp-extensions](https://github.com/adamziel/wp-extensions) that
contains the pinned commit. The script ignores uncommitted changes.

```sh
python3 packages/playground/tools/src/static-site/bundle-stillpress.py /path/to/wp-extensions
git diff --exit-code -- packages/playground/tools/src/static-site/stillpress.zip
```

Run the [static export example](../../../../../examples/static-site-generator/README.md)
after updating the runtime.
