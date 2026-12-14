# Week 14 Friday — Node.js Workshop

A beginner-friendly, original practical workshop for the Node.js runtime.

## Open the workshop
Open [index.html](index.html) in a browser. The page includes six guided labs and a short knowledge check.

## Requirements
- Install a current Node.js LTS release.
- Use a terminal and a code editor.
- Check the installation with `node --version`.

## Labs
1. Runtime and process information
2. HTTP server and basic routing
3. Synchronous and asynchronous file operations
4. CommonJS modules and exports
5. Command-line arguments and directory scanning
6. Input validation and error handling

## Run examples
From the Week 14 Friday folder:

```bash
node exercises/01-runtime.js
node exercises/02-server.js
node exercises/03-files.js
node exercises/04-modules.js
node exercises/05-directory.js .
node exercises/06-safe-average.js
```

The HTTP server example listens on port 3000. Stop it with Ctrl+C.

## Learning note
The browser page explains each task; the JavaScript examples run in Node.js, not inside the browser. The exercises intentionally use built-in Node modules so there is no dependency installation step.
