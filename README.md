# CX Language Support

VS Code extension providing syntax highlighting and language features for the CX programming language.

## Features

- **Syntax Highlighting**: Keywords, types, functions, strings, numbers, comments, operators, imports, and user-defined types
- **Code Snippets**: Main function, function declaration, if/else, for/while loops, match expressions, variables, structs
- **IntelliSense**: Autocompletion for keywords, types, and built-in functions
- **Hover Documentation**: Tooltips for language constructs
- **Go-to-Definition**: Navigate to type definitions (e.g., `self`)

## Installation

```bash
npm install
npm run compile
```

## Development

```bash
# Watch mode
npm run watch

# Build for production
npm run package
```

## Language Server Features

| Feature | Description |
|---------|-------------|
| Completion | Keywords, types, builtins (`print`, `len`, `push`, etc.) |
| Hover | Documentation for language constructs |
| Definition | Jump to type definitions |

## Configuration

The extension automatically recognizes `.cx` files. No additional configuration required.

## Snippets

| Prefix | Description |
|--------|-------------|
| `main` | Main function |
| `func` | Function declaration |
| `if` | If statement |
| `ife` | If-else statement |
| `for` | For loop |
| `while` | While loop |
| `match` | Match expression |
| `set` | Variable declaration |
| `const` | Constant declaration |
| `struct` | Struct definition |