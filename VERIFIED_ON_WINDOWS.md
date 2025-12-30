# ❌ Bug Confirmed on Windows

This reproduction was tested on Windows and **the bug is confirmed**.

## System Info
- **OS**: Windows (likely Windows 11)
- **Node.js**: v18.16.1
- **Rolldown**: 1.0.0-beta.35

## Test Results

### Build Output
```powershell
PS C:\Users\Imagen\Documents\GitHub\rolldown-windows-bug-repro> npm run build
# Build succeeded without errors
```

✅ **Build completes successfully** (no build-time errors)

### Runtime Test - FAILED ❌

```powershell
PS C:\Users\Imagen\Documents\GitHub\rolldown-windows-bug-repro> node dist/index.js

file:///C:/Users/Imagen/Documents/GitHub/rolldown-windows-bug-repro/dist/index.js:24
require("C:\Users\Imagen\Documents\GitHub\rolldown-windows-bug-repro\src\utils\logger\init-logger.ts");
         ^^

SyntaxError: Invalid Unicode escape sequence
    at ESMLoader.moduleStrategy (node:internal/modules/esm/translators:119:18)
    at ESMLoader.moduleProvider (node:internal/modules/esm/loader:468:14)
    at async link (node:internal/modules/esm/module_job:68:21)
```

❌ **Result**: Runtime error - Invalid Unicode escape sequence

## Analysis

### What Went Wrong

1. **Side-effect import NOT bundled**: The code from `src/utils/logger/init-logger.ts` was not bundled into `dist/index.js`

2. **Left as require() to source file**: Instead of bundling, Rolldown left:
   ```javascript
   require("C:\Users\Imagen\Documents\GitHub\rolldown-windows-bug-repro\src\utils\logger\init-logger.ts");
   ```

3. **Unescaped backslashes**: The Windows path contains unescaped backslashes:
   - `\U` → Invalid Unicode escape sequence (causes the error)
   - `\I` → Invalid escape
   - `\D` → Invalid escape
   - `\G` → Invalid escape
   - `\r` → Carriage return (but context makes it invalid)
   - `\s` → Invalid escape (would be whitespace in regex)
   - `\u` → Start of Unicode escape (but incomplete)
   - `\l` → Invalid escape
   - `\i` → Invalid escape

4. **Source file doesn't exist in production**: Even if the path were properly escaped, the source `.ts` file doesn't exist in the `dist/` directory.

### Expected Behavior

The file `dist/index.js` should contain the bundled code from `init-logger.ts`, not a `require()` call to the source file.

### Comparison with macOS

On macOS, at line 10 of `dist/index.js`:
```javascript
console.log("🚀 Logger initialized!");
```

On Windows, at line 24 of `dist/index.js`:
```javascript
require("C:\Users\...\src\utils\logger\init-logger.ts");
```

## Verification Steps Taken

1. ✅ Cloned the repository on Windows
2. ✅ Ran `npm install`
3. ✅ Ran `npm run build` (succeeded)
4. ✅ Ran `npm test` (failed with SyntaxError)
5. ✅ Confirmed the bug occurs exactly as predicted

## Conclusion

**This confirms the bug is specific to Windows and affects side-effect imports.**

- ✅ macOS: Side-effect imports are bundled correctly
- ❌ Windows: Side-effect imports are left as `require()` calls with unescaped Windows paths

This is a critical bug that prevents Rolldown from being used on Windows for projects with side-effect imports.

