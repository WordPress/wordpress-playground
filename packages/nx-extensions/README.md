# nx-extensions

This private package provides custom [Nx](https://nx.dev) executors and generators
for the Playground monorepo.

## Building

Run `npm exec nx -- build nx-extensions` to build the library.

## Running unit tests

Run `npm exec nx -- test nx-extensions` to execute the unit tests via Vitest.

## Running a built Node.js script

Use `@wp-playground/nx-extensions:built-script` when a script imports other
workspace packages from their build output. Running the script directly with
`node` can fail because npm links workspace packages to their source directories.
The executor starts Node.js with a loader that matches exact package names
using the `package.json` files under `dist/packages`. Subpath imports such as
`@wp-playground/mcp/client` bypass this mapping and may resolve to workspace
source files or fail to load.

The [Playground CLI](../playground/cli/project.json) uses this executor for
its `start` target in `project.json`.

```json
{
	"targets": {
		"start": {
			"executor": "@wp-playground/nx-extensions:built-script",
			"options": {
				"scriptPath": "dist/packages/playground/cli/wp-playground.js"
			},
			"dependsOn": ["build"]
		}
	}
}
```

Set `scriptPath` relative to the workspace root. The `build` dependency creates
the entry point. Make sure the workspace packages it imports are built too.
If an import fails because an export is missing, rebuild the affected package
with `npm exec nx -- build <project-name>`.

Pass script arguments after `--`. This command prints the built CLI's version
when run from the workspace root.

```bash
npm exec nx -- run playground-cli:start -- --version
```

For Node.js flags, set `options.nodeArg` to an array such as
`["--trace-warnings"]`. The executor passes these flags before the script path.

## Checking ESM and CommonJS builds

The `test:esmcjs` target uses the `assert-built-esm-and-cjs` executor to check
that Node.js can load a built package as both an ES module and a CommonJS module.
It imports the built `index.js` file and requires the package directory, failing
if either entry point cannot load. This checks module loading, not the behavior
of the package's exports or its browser bundle.

Add the target to a package's `project.json` and set `outputPath` to the built
package directory relative to the workspace root. The target must depend on
`build` so the files exist before the check runs. For example, the Playground
Client configures it under `targets` like this:

```json
{
	"targets": {
		"test:esmcjs": {
			"executor": "@wp-playground/nx-extensions:assert-built-esm-and-cjs",
			"options": {
				"outputPath": "dist/packages/playground/client"
			},
			"dependsOn": ["build"]
		}
	}
}
```

Run this target with `npm exec nx -- run playground-client:test:esmcjs`.
