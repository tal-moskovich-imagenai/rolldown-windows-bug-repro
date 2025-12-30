# Rolldown Windows Bug Reproduction

This is a minimal reproduction for a Rolldown bug where **side-effect imports are not bundled on Windows**, leaving them as `require()` calls to source `.ts` files with unescaped backslashes.

## Issue

On Windows, Rolldown fails to bundle side-effect imports (modules imported purely for side effects), leaving them as `require()` calls with absolute Windows paths:

```javascript
// Expected: The code from init-logger.ts should be bundled
// Actual on Windows: require("D:\path\to\src\utils\logger\init-logger.ts")
```

This causes:
1. **Syntax errors** due to unescaped backslashes (`\p`, `\t`, `\s` interpreted as escape sequences)
2. **Module not found** errors (the `.ts` source file doesn't exist in production)

## System Requirements

- **Node.js**: 18.x or higher
- **npm**: 8.x or higher

## Setup

```bash
npm install
```

## Reproduce the Bug

### On macOS/Linux (Works Correctly ✅)

```bash
npm run build
npm test
```

**Expected output:**
```
🚀 Logger initialized!
[INFO] Logger is ready
=== Application Started ===
Hello, World!
=========================
```

The side-effect import is bundled correctly, and the app runs without errors.

### On Windows (Fails ❌)

```bash
npm run build
npm test
```

**Expected output:**
Runtime error:
```
SyntaxError: Invalid Unicode escape sequence
    at require("D:\path\to\src\utils\logger\init-logger.ts")
```

OR (if minified):
```
Error: Cannot find module 'D:pathtosrcutilsloggerinit-logger.ts'
```

## What to Check

After running `npm run build`:

1. **On macOS/Linux**: Open `dist/index.js` and search for "Logger initialized"
   - ✅ You should find the code from `init-logger.ts` bundled in the output

2. **On Windows**: Open `dist/index.js` and search for "init-logger"
   - ❌ You will find `require("D:\\absolute\\path\\to\\src\\utils\\logger\\init-logger.ts")`
   - ❌ The source file is NOT bundled

## Key Points

1. **Regular imports work fine**: The `greet` function from `helpers.ts` is bundled correctly on all platforms
2. **Side-effect imports fail on Windows**: The `init-logger.ts` module is not bundled
3. **Path alias**: Uses `@/` alias (defined in `tsconfig.json` and `rolldown.config.mjs`)
4. **External patterns**: The `@/` alias explicitly does NOT match external patterns
5. **`treeshake.moduleSideEffects: true`**: Configured to force bundling of side-effect imports

## Configuration

- **rolldown.config.mjs**: Rolldown configuration with path aliases
- **tsconfig.json**: TypeScript configuration with path mapping
- **Platform**: `node`
- **Format**: `cjs`

## Expected Behavior

Rolldown should bundle the side-effect import on Windows, just like it does on macOS/Linux.

## Related GitHub Issue

[Link to main issue will be here]

## Platform Comparison

| Platform | Side-effect Import | Regular Import | Runtime |
|----------|-------------------|----------------|---------|
| macOS | ✅ Bundled | ✅ Bundled | ✅ Works |
| Linux | ✅ Bundled | ✅ Bundled | ✅ Works |
| Windows | ❌ `require("D:\...\init-logger.ts")` | ✅ Bundled | ❌ Error |

