#!/usr/bin/env node
import { run } from "../src/cli/index.js";

const code = await run();
if (typeof code === "number") process.exitCode = code;
