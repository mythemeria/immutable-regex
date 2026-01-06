# Immutable Regex Find & Replace (VS Code Extension)

An experimental VS Code extension that models find-and-replace as an immutable, reorderable sequence of operations instead of an immediately destructive edit.

The goal is to make bulk text transformations safer by allowing you to inspect, reorder, or remove changes before they are applied.

![Screenshot of current state](https://github.com/mythemeria/immutable-regex/blob/main/screenshot.png?raw=true)

I am writing this tool to support static malware analysis and deobsfucation of code written in interpreted languages.

Deobfuscation often involves repeatedly replacing expressions (e.g. function calls, encodings, indirections) with their known results, usually with regex. Mistakes are common, and having to undo a large number of operations has the potential to lead to more mistakes and wastes a lot of time.

The immutable model tries to solve this by applying transformations to a copy of the unsaved file contents that is used solely to display the current result of transformations. The current unsaved state of the file is not modified. This allows operations to be reordered or removed entirely without the fragility of relying on undo/redo.

## Core Idea

- Each find/replace is stored as an immutable transformation
- Transformations are applied deterministically in sequence
- Transformations can be:
  - reordered
  - removed
- The final result can be previewed before being committed

This treats editing as a transformation pipeline rather than a series of destructive commands.

## Status

This project is **incomplete** and I am not currently working on it.