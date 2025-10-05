import * as vscode from 'vscode';
import * as path from 'path';
import * as os from 'os';

function toMsysPath(winPath: string): string {
  return winPath.replace(/\\/g, '/').replace(/^([A-Za-z]):/, (_, d) => `/${d.toLowerCase()}`);
}

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('qmk-tools.compile', () => {
    const ed = vscode.window.activeTextEditor;
    if (!ed) {
      vscode.window.showErrorMessage('Please open a file inside your keyboard folder first.');
      return;
    }

    // Get the keyboard name (folder name)
    const filePath = ed.document.fileName;
    const keyboardName = path.basename(path.dirname(filePath)).toLowerCase();

    // Get the user's home directory and build QMK root path
    const userQmkPath = path.join(os.homedir(), 'qmk_firmware');
    const qmkRootMsys = toMsysPath(userQmkPath);  // e.g. /c/Users/kris/qmk_firmware

    const term = vscode.window.createTerminal({
      name: `QMK Compile`,
      shellPath: 'C:\\QMK_MSYS\\usr\\bin\\bash.exe',
      shellArgs: ['-l', '-i'],
      env: { MSYSTEM: 'MINGW64', CHERE_INVOKING: '1' }
    });

    // term.sendText(`cd '${qmkRootMsys}'`);
    term.sendText(`qmk compile -kb ${keyboardName} -km default`);
    term.show();

    vscode.window.showInformationMessage(`Compiling ${keyboardName} (default)...`);
  });

  context.subscriptions.push(disposable);
}

export function deactivate() {}
