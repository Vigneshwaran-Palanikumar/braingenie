# BrainGenie website

Nine plain HTML pages with real-time 3D. No build step, nothing to install.

## Run it

Double-click `start.bat`. The site opens at http://localhost:5600. Close the black window to stop it.

If port 5600 is busy:

    powershell -ExecutionPolicy Bypass -File tools\serve.ps1 -Port 5601

Opening `index.html` directly will not work: browsers block JavaScript modules on `file://`.

## Change the content

| To change | Edit |
| --- | --- |
| Numbers, phone, email, clients, quotes, stories, videos, FAQs | `js/data.js` |
| Page text | the matching `.html` file |
| Colours and fonts | the top of `css/site.css` |
| Home page problem finder and decision simulation | `PROBLEMS` in `js/data.js` |
| Knowledge check questions | `TRIVIA` in `js/data.js` |
| Genie90 stages and sample messages | `G90` in `js/data.js` |
| Founder photos, text and LinkedIn links | `FOUNDERS` in `js/data.js` |
| Pressure Cooker rounds, Silo Breaker, leadership style | `js/arcade.js` |
| 3D scenes | `js/scenes.js` (scenes), `js/studio.js` (lighting, metals, photographs: add new photos to `PICS`) |

## Make the contact form send by itself

Until this is done, the form opens the visitor's email app with the message filled in.

1. Create a form at a service such as Formspree and copy its URL.
2. Paste it into `formEndpoint` in `js/data.js`.
3. Send yourself a test message.

## Put it on GitHub

In a new, empty repository:

    git init -b main
    git add .
    git commit -m "New BrainGenie website"
    git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
    git push -u origin main

For a free preview link: repository Settings > Pages > Deploy from a branch > `main` > `/ (root)`.

If the live site already deploys from a repository, put these files on a branch there and review them before replacing anything. The current site is a React/Vite project, so its host's build command must be removed and the publish folder set to the root.

Set up redirects for old addresses such as `/services/corporate-training` and `/casestudy1` when going live.

