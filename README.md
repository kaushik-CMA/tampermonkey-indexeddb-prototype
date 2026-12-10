# TM Modular Prototype

A modular Tampermonkey userscript prototype exploring event-driven architecture and browser storage.

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. Open the userscript below.
3. Review the script and click **Install**.

### [Install TM Modular Prototype](https://raw.githubusercontent.com/kaushik-CMA/tampermonkey-indexeddb-prototype/main/tampermonkey-indexeddb-prototype.user.js)

## Features

- Modular JavaScript architecture
- Event-driven communication between modules
- IndexedDB integration (planned)

## Project Structure

```text
src/
└── modules/
    ├── events.js
    ├── database.js
    └── interface.js

tampermonkey-indexeddb-prototype.user.js
README.md
```

## Development

The userscript entry point loads independent JavaScript modules through Tampermonkey's `@require` directive.

