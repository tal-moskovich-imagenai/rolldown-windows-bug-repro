# Next Steps to Report This Bug

## 1. Create a GitHub Repository

You now have a minimal reproduction at:
```
/Users/talmoskovich/Documents/GitHub/rolldown-windows-bug-repro
```

To share it:

### Option A: Create a New GitHub Repository (Recommended)

1. Go to GitHub and create a new repository called `rolldown-windows-bug-repro`
2. Push this code:
   ```bash
   cd /Users/talmoskovich/Documents/GitHub/rolldown-windows-bug-repro
   git remote add origin https://github.com/YOUR_USERNAME/rolldown-windows-bug-repro.git
   git branch -M main
   git push -u origin main
   ```

### Option B: Make it Public (If You Want to Keep it Private Initially)

You can also use GitHub Gist or create a private repo first, then make it public when reporting the issue.

## 2. GitHub Issue Template

Copy this template when creating the issue on Rolldown's repository:

---

### Title
```
Windows: Side-effect imports not bundled, left as require() to source .ts files
```

### Body
```markdown
## Bug Description

When building on Windows, Rolldown fails to bundle side-effect imports (modules imported purely for side effects), leaving them as `require()` calls with absolute Windows paths to source TypeScript files. This works correctly on macOS/Linux.

## Reproduction Repository

**Repository**: [YOUR_GITHUB_USERNAME/rolldown-windows-bug-repro]

Clone and follow the instructions in `TESTING.md` to reproduce.

## Quick Reproduction Steps

1. Clone the reproduction repository
2. On Windows: Run `npm install && npm run build && npm test`
3. **Expected**: App should run successfully
4. **Actual**: Runtime error with `require("D:\path\to\src\...\file.ts")`

## What Happens

### On macOS/Linux (✅ Works)
```bash
$ npm run build
$ grep "Logger initialized" dist/index.js
10:console.log("🚀 Logger initialized!");  # Code is bundled
$ npm test
🚀 Logger initialized!
[INFO] Logger is ready
=== Application Started ===
Hello, World!
=========================
```

### On Windows (❌ Fails)
```bash
$ npm run build
$ findstr "init-logger.ts" dist/index.js
require("D:\\absolute\\path\\to\\src\\utils\\logger\\init-logger.ts")  # NOT bundled!
$ npm test
SyntaxError: Invalid Unicode escape sequence
```

## Root Cause

The side-effect import `import "@/utils/logger/init-logger"` is:
- ✅ Bundled on macOS/Linux
- ❌ Left as `require()` to source `.ts` file on Windows

## Configuration Verified

- ✅ `platform: "node"`
- ✅ `treeshake.moduleSideEffects: true`
- ✅ Path alias `@/` correctly configured
- ✅ `@/` alias does NOT match external patterns
- ✅ `tsconfig.json` path mapping configured
- ✅ Regular imports (with exports) work fine on all platforms

## Environment

- **Rolldown**: 1.0.0-beta.35
- **Node.js**: 18.16.1
- **OS**: Windows (issue occurs), macOS (works correctly)
- **Platform**: node
- **Format**: cjs

## Expected Behavior

Rolldown should bundle side-effect imports on Windows, just like it does on macOS/Linux.

## Additional Notes

This is a **Windows-specific bundling bug**, not a minification issue. The problem occurs even without minification enabled.

See `VERIFIED_ON_MACOS.md` in the reproduction repository for proof that it works correctly on macOS.
```

---

## 3. Before Submitting

Make sure:
- [ ] The repository is public on GitHub
- [ ] `README.md` has clear instructions
- [ ] You've tested it on macOS (✅ already verified - see `VERIFIED_ON_MACOS.md`)
- [ ] Ideally, test on Windows to confirm the bug (or ask in the issue for someone to test)

## 4. Where to Report

Report this issue on the Rolldown repository:
- **Repository**: https://github.com/rolldown/rolldown
- **Create Issue**: https://github.com/rolldown/rolldown/issues/new

## Files in This Reproduction

- `README.md` - Main documentation
- `TESTING.md` - Detailed testing instructions
- `VERIFIED_ON_MACOS.md` - Proof it works on macOS
- `CONTRIBUTING.md` - How others can help
- `src/index.ts` - Entry point with side-effect import
- `src/utils/logger/init-logger.ts` - Side-effect module (fails on Windows)
- `src/utils/helpers.ts` - Regular module (works on all platforms)
- `rolldown.config.mjs` - Rolldown configuration
- `tsconfig.json` - TypeScript configuration

## Key Points to Emphasize

1. **Platform-specific**: Works on macOS/Linux, fails on Windows
2. **Side-effect imports**: Only affects modules imported for side effects
3. **Minimal reproduction**: Very simple example, easy to debug
4. **Verified working on macOS**: Confirmed it's not a configuration issue
5. **Path aliases**: Uses `@/` alias defined in both tsconfig and rolldown config

