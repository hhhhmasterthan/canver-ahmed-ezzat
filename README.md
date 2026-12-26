# Canver Ahmed Ezzat

Language support for Canver Ahmed Ezzat in Visual Studio Code.

- File extension: `.main`
- Publisher: `youssefbsher-dev`
- Arabic keywords and syntax highlighting
- Bundled Windows interpreter: `bin/mylang.exe`

## Run a Canver file

Open a `.main` file, then run **Canver: Run Current File** from the Command Palette.

> The bundled interpreter is the Windows executable supplied for this package. This initial release targets Windows.

## Publishing

From this folder, run:

```powershell
npm install -g @vscode/vsce
vsce package
vsce login youssefbsher-dev
vsce publish
```

A Visual Studio Marketplace Personal Access Token (PAT) with Marketplace **Manage** scope is required for publishing.
