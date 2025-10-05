"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const os = __importStar(require("os"));
function toMsysPath(winPath) {
    return winPath.replace(/\\/g, '/').replace(/^([A-Za-z]):/, (_, d) => `/${d.toLowerCase()}`);
}
function activate(context) {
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
        const qmkRootMsys = toMsysPath(userQmkPath); // e.g. /c/Users/kris/qmk_firmware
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
function deactivate() { }
//# sourceMappingURL=extension.js.map