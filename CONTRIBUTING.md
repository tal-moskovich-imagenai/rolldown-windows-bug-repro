# Contributing

This repository is a minimal reproduction for a Rolldown bug. If you can help test or debug this issue, please:

1. **Test on Windows**: Clone this repo on a Windows machine and follow the instructions in `TESTING.md`
2. **Report findings**: Comment on the related GitHub issue with your results
3. **Suggest fixes**: If you can identify the root cause, please share your insights

## Repository Structure

```
rolldown-windows-bug-repro/
├── src/
│   ├── index.ts              # Entry point (imports side-effect module)
│   └── utils/
│       ├── helpers.ts        # Regular utility functions (works on all platforms)
│       └── logger/
│           └── init-logger.ts # Side-effect module (fails on Windows)
├── rolldown.config.mjs       # Rolldown configuration
├── tsconfig.json             # TypeScript configuration
├── package.json              # Dependencies
├── README.md                 # Main documentation
└── TESTING.md                # Detailed testing instructions
```

## Key Configuration

- **Path alias**: `@/` → `./src/` (defined in both `tsconfig.json` and `rolldown.config.mjs`)
- **Platform**: `node`
- **Format**: `cjs`
- **External patterns**: Explicitly does NOT externalize `@/` imports
- **Tree-shaking**: `moduleSideEffects: true` (forces bundling of side-effect imports)

## Expected Behavior

Rolldown should bundle `src/utils/logger/init-logger.ts` into the output on Windows, just like it does on macOS/Linux.

## Actual Behavior (Windows only)

Rolldown leaves a `require()` call to the source TypeScript file:
```javascript
require("D:\\absolute\\path\\to\\src\\utils\\logger\\init-logger.ts")
```

This causes runtime errors because:
1. The backslashes may not be properly escaped
2. The source `.ts` file doesn't exist in the production environment

