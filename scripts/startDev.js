#!/usr/bin/env node
"use strict";
const net = require("net");
const { spawn } = require("child_process");

function portAvailable(port) {
  return new Promise((resolve) => {
    const server = net.createServer()
      .once("error", () => resolve(false))
      .once("listening", () => server.close(() => resolve(true)))
      .listen(port, "127.0.0.1");
  });
}

(async () => {
  const startPort = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
  let port = startPort;
  while (!(await portAvailable(port))) {
    port += 1;
  }

  console.log(`Starting dev server on port ${port}`);

  const env = Object.assign({}, process.env, { PORT: String(port) });

  const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";
  const child = spawn(npmCmd, ["run", "start"], { stdio: "inherit", env });

  child.on("exit", (code) => process.exit(code));
  child.on("error", (err) => {
    console.error("Failed to start dev server:", err);
    process.exit(1);
  });
})();
