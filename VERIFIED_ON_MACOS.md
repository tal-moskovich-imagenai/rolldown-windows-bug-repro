# ✅ Verified on macOS

This reproduction was tested on macOS and **works correctly**.

## System Info
- **OS**: macOS (darwin 23.3.0)
- **Node.js**: 18.16.1
- **Rolldown**: 1.0.0-beta.35

## Test Results

### Build Output
```bash
$ npm run build

> rolldown-windows-bug-repro@1.0.0 build
> rolldown -c rolldown.config.mjs

<DIR>/index.js  chunk │ size: 0.87 kB

✔ rolldown v1.0.0-beta.35 Finished in 12.13 ms
```

### Verification: Side-effect Import is Bundled
```bash
$ grep -n "Logger initialized" dist/index.js
10:console.log("🚀 Logger initialized!");
```

✅ **Result**: The code from `init-logger.ts` is bundled into the output (found at line 10)

### Verification: No require() to Source Files
```bash
$ grep "init-logger.ts" dist/index.js
# (no output)
```

✅ **Result**: No `require()` calls to source `.ts` files

### Runtime Test
```bash
$ npm test

> rolldown-windows-bug-repro@1.0.0 test
> node dist/index.js

🚀 Logger initialized!
[INFO] Logger is ready
=== Application Started ===
Hello, World!
=========================
```

✅ **Result**: Application runs successfully

## Conclusion

On macOS, Rolldown correctly:
1. Bundles the side-effect import (`@/utils/logger/init-logger`)
2. Bundles the regular import (`@/utils/helpers`)
3. Produces a working output that runs without errors

**This confirms the issue is Windows-specific.**

## Next Steps

Please test this reproduction on Windows to verify the bug occurs there.

