# Ψ QMK Tools

**QMK Tools** is a lightweight Visual Studio Code extension that lets you compile your QMK keyboard firmware directly from within VS Code — no more switching to QMK MSYS manually!  

It adds a **Ψ button** and a **keyboard shortcut (Ctrl + Shift + C)** that automatically compiles the keyboard in your current folder using the QMK build system.

---

## 🧩 Features

- 🧠 Automatically detects your keyboard folder name from the active file path.
- ⚙️ Runs `qmk compile` inside **QMK MSYS** with the correct environment.
- 💻 Automatically converts Windows paths to MSYS format.
- 🪄 Adds a clean Ψ toolbar button for one-click QMK compilation.
- ⌨️ Keyboard shortcut: **Ctrl + Shift + C**
- 🧾 Works for any folder under `qmk_firmware/keyboards/`.

### Example

If your active file is inside your keyboard folder, for example:

`C:\Users\Kris\qmk_firmware\keyboards\my_keyboard\config.h`

then pressing **Ctrl +Shift + C** or clicking **Ψ** runs: `qmk compile -kb my_keyboard -km default`


and opens a **QMK MSYS** terminal showing your firmware build.

---

## ⚙️ Requirements

This extension is designed for **Windows users running QMK MSYS**.

Make sure you have:

1. Installed **QMK MSYS**  
   
2. Cloned a QMK Firmware repository to:
    `C:\Users\<you>\qmk_firmware`

3. Verified that this path exists:
    `C:\QMK_MSYS\usr\bin\bash.exe` 

4. Can manually run the following inside QMK MSYS:
    `qmk compile -kb <your_keyboard> -km default`

---

## 🧰 Extension Settings

This extension doesn’t add new user-configurable settings, but it relies on VS Code knowing how to open QMK MSYS.

Add this to your **settings.json** (if not already present):

```json
"terminal.integrated.profiles.windows": {
"QMK_MSYS": {
 "path": "C:/QMK_MSYS/usr/bin/bash.exe",
 "env": {
   "MSYSTEM": "MINGW64",
   "CHERE_INVOKING": "1"
 },
 "args": ["--login"]
}
}
