# Testing Instructions

## On macOS/Linux (Expected: Works ✅)

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the project:
   ```bash
   npm run build
   ```
4. Check the bundled output:
   ```bash
   grep -n "Logger initialized" dist/index.js
   ```
   **Expected**: You should see the line `console.log("🚀 Logger initialized!");` in the output
   
5. Run the application:
   ```bash
   npm test
   ```
   **Expected output**:
   ```
   🚀 Logger initialized!
   [INFO] Logger is ready
   === Application Started ===
   Hello, World!
   =========================
   ```

## On Windows (Expected: Fails ❌)

1. Clone this repository on a Windows machine
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the project:
   ```bash
   npm run build
   ```
4. Check the bundled output:
   ```bash
   findstr "init-logger" dist/index.js
   ```
   **Expected (bug)**: You should see something like:
   ```javascript
   require("D:\\absolute\\path\\to\\src\\utils\\logger\\init-logger.ts")
   ```
   
5. Try to run the application:
   ```bash
   npm test
   ```
   **Expected (bug)**: Runtime error:
   ```
   SyntaxError: Invalid Unicode escape sequence
   ```
   OR
   ```
   Error: Cannot find module 'D:\path\to\src\utils\logger\init-logger.ts'
   ```

## What the Bug Demonstrates

1. **Regular imports work**: The `greet` function from `helpers.ts` is bundled correctly on ALL platforms
2. **Side-effect imports fail on Windows only**: The `init-logger.ts` module is:
   - ✅ Bundled correctly on macOS/Linux
   - ❌ Left as `require()` to source `.ts` file on Windows

## Verify the Bug

After building, open `dist/index.js` and:

**On macOS/Linux:**
- Search for `"Logger initialized"` → You will find it (code is bundled)
- Search for `"init-logger.ts"` → You will NOT find it (no require to source)

**On Windows:**
- Search for `"Logger initialized"` → You will NOT find it (code is NOT bundled)
- Search for `"init-logger.ts"` → You WILL find it in a `require()` call with absolute path

