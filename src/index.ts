// This is a side-effect import - it should be bundled, not left as require()
import "@/utils/logger/init-logger";

// This is a regular import - it works fine
import { greet } from "@/utils/helpers";

console.log("=== Application Started ===");
console.log(greet("World"));
console.log("=========================");

