# Aegis DLP landing page

The public page of Aegis DLP, a university final year project: https://systemsorceress.github.io/aegis-dlp-landing/

The product's source code is at https://github.com/eimanjaved24/Aegis-DLP.

    npm install
    npm run dev           # http://localhost:3000
    npm run build:pages   # static site in out/

GitHub Pages serves the `gh-pages` branch, which holds the contents of `out/`.

## Agent installer

`AegisAgent-Setup.exe` is a file of the `agent-v1.0.0` release. It is a demo build that connects only to the
project's own demo manager, and it is not code-signed. It monitors the computer it runs on: install it only
where you have permission. It includes a webcam model based on Ultralytics YOLOv8, licensed under AGPL-3.0:
[licence notice](https://github.com/eimanjaved24/Aegis-DLP/blob/main/WebcamPrivacy/LiveDemo/Model/fine-tuned/LICENSE-NOTICE.md).
