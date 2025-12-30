/**
 * This file is imported as a side-effect in index.ts
 * It should be bundled into the output on all platforms
 * 
 * On macOS/Linux: This gets bundled correctly
 * On Windows: This is left as require("D:\path\to\src\utils\logger\init-logger.ts")
 */

console.log("🚀 Logger initialized!");

// Set up a global logger (side effect)
(global as any).appLogger = {
  info: (msg: string) => console.log(`[INFO] ${msg}`),
  error: (msg: string) => console.error(`[ERROR] ${msg}`),
};

// Log that the logger is ready
(global as any).appLogger.info("Logger is ready");

