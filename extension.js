const vscode = require("vscode");
const path = require("path");
const cp = require("child_process");

function activate(context) {
  const run = vscode.commands.registerCommand("canver.runFile", async () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showErrorMessage("Open a Canver .main file first.");
      return;
    }
    const file = editor.document;
    if (file.isUntitled) {
      vscode.window.showErrorMessage("Save the .main file before running it.");
      return;
    }
    await file.save();
    const exe = path.join(context.extensionPath, "bin", "mylang.exe");
    const terminal = vscode.window.createTerminal({
      name: "Canver",
      shellPath: process.env.COMSPEC || "cmd.exe",
      shellArgs: ["/k", `"${exe}" "${file.fileName}"`]
    });
    terminal.show();
  });

  context.subscriptions.push(run);
  context.subscriptions.push(vscode.commands.registerCommand("canver.about", () => {
    vscode.window.showInformationMessage("Canver Ahmed Ezzat language support is installed.");
  }));
}

function deactivate() {}

module.exports = { activate, deactivate };
