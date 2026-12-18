# ScamShield – Senior Citizen Scam Protection Tool

A responsive, beginner-friendly scam-awareness website built with HTML, CSS and vanilla JavaScript.

## Run locally (Windows / VS Code)
1. Download and extract `ScamShield-Website.zip`.
2. Open VS Code.
3. Choose **File → Open Folder** and select the extracted `ScamShield` folder.
4. Open `index.html`.
5. If you have the VS Code **Live Server** extension, right-click `index.html` → **Open with Live Server**. Otherwise, double-click `index.html` in File Explorer to open it in your browser.

No Node.js, Python, database or backend is required for this first version.

## Features
- Responsive layout and large, readable controls.
- English and Kannada interface language switch.
- High-contrast toggle.
- Rule-based message warning analysis with transparent reasons.
- URL structure checks without visiting the link.
- Browser text-to-speech for message analysis results (voice availability depends on the device/browser).
- Common scam examples, safety tips and India cybercrime reporting information.
- Message checks run locally in the browser; this version does not upload or store message text.

## Important limitations
- The message checker is a basic educational rule-based detector, not an AI model or a guarantee. Scams may be missed and genuine messages may trigger warnings.
- The link checker only inspects visible URL patterns. It does not open, scan, reputation-check or verify a website.
- Emergency information is provided as general guidance. If money is lost, call India's cyber financial fraud helpline **1930** promptly and report at https://cybercrime.gov.in.
- Text-to-speech depends on voices installed in the browser/device. Kannada speech may not be available on every device.

## Project files
- `index.html` – page structure and content
- `style.css` – responsive design and accessibility styling
- `script.js` – language switching, message/link checks, navigation and speech
