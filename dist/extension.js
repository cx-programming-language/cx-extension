// src/extension.ts
import * as vscode from "vscode";
var KEYWORDS = ["if", "else", "for", "while", "match", "return", "break", "continue", "set", "const", "func", "self", "alloc", "free"];
var TYPES = ["int", "uint", "flt", "str", "bool", "void", "obj", "arr", "enum"];
var BUILTINS = ["print", "println", "input", "len", "append", "push", "pop"];
function createCompletion(kind, names) {
  return names.map((name) => {
    const item = new vscode.CompletionItem(name, kind);
    item.insertText = name;
    return item;
  });
}
function activate(context) {
  console.log("Cx Language Support is active.");
  context.subscriptions.push(vscode.languages.registerCompletionItemProvider("cx", {
    provideCompletionItems(document, position) {
      const line = document.lineAt(position.line).text.substring(0, position.character);
      const word = document.getWordRangeAtPosition(position);
      const isAccess = line.endsWith(".");
      const isAtImport = /@import:\s*$/.test(line);
      const completions = new vscode.CompletionList();
      if (isAtImport) {
        const imports = ["std/io/print", "std/io/file", "std/net/http", "std/collections/list"];
        completions.items = createCompletion(vscode.CompletionItemKind.Module, imports).map((i) => {
          i.insertText = new vscode.Range(0, 0, 0, 0).isEmpty ? i.label : i.insertText;
          return i;
        });
      } else if (isAccess) {
        completions.items = [
          ...createCompletion(vscode.CompletionItemKind.Method, BUILTINS),
          ...createCompletion(vscode.CompletionItemKind.Field, ["len", "push", "pop"])
        ];
      } else {
        completions.items = [
          ...createCompletion(vscode.CompletionItemKind.Keyword, KEYWORDS),
          ...createCompletion(vscode.CompletionItemKind.TypeParameter, TYPES),
          ...createCompletion(vscode.CompletionItemKind.Function, BUILTINS)
        ];
      }
      return completions;
    }
  }));
  context.subscriptions.push(vscode.languages.registerHoverProvider("cx", {
    provideHover(document, position) {
      const range = document.getWordRangeAtPosition(position);
      if (!range) return void 0;
      const word = document.getText(range);
      const docs = {
        "set": "Declare a variable: `set name = value;`",
        "const": "Declare a constant: `const NAME = value;`",
        "func": "Define a function: `func name(args) -> ret_type { ... }`",
        "alloc": "Allocate memory: `alloc<Type>()`",
        "free": "Free allocated memory: `free(ptr)`",
        "int": "Integer type (32-bit signed)",
        "uint": "Unsigned integer type",
        "flt": "Floating point type",
        "str": "String type",
        "bool": "Boolean type (true/false)",
        "print": 'Print to stdout: `print("message")`',
        "println": "Print with newline: `println(value)`",
        "len": "Get collection length: `len(arr)`",
        "append": "Add to collection: `append(arr, item)`",
        "push": "Push to stack: `push(stack, item)`",
        "pop": "Pop from stack: `pop(stack)`"
      };
      if (docs[word]) {
        return new vscode.Hover(docs[word], range);
      }
      return void 0;
    }
  }));
  context.subscriptions.push(vscode.languages.registerDefinitionProvider("cx", {
    provideDefinition(document, position) {
      const range = document.getWordRangeAtPosition(position);
      if (!range) return void 0;
      const word = document.getText(range);
      if (word === "self") {
        const text = document.getText();
        const match = new RegExp(`type\\s+(\\w+)\\s+struct`).exec(text);
        if (match) {
          const start = text.indexOf("type " + match[1]);
          const line = text.substring(0, start).split("\n").length - 1;
          const defRange = new vscode.Range(line, 0, line, 10);
          return new vscode.Location(document.uri, defRange);
        }
      }
      return void 0;
    }
  }));
}
function deactivate() {
}
export {
  activate,
  deactivate
};
