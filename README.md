Instructions to prepare your javascript game for uploading to the Active Portfolio site.

Your game cannot use file I/O since this is not supported in a browser environment.
Your game probably uses files for assets (sounds, images, etc.).  This needs to be changed slidghtly as per the instructions below since those files cannot be accessed in a browser environment
Your game probably has multiple js files.  We will bundle all that together.

If you only have a few, follow the instructions below to create manually.
If you have many assets, then try to write a script to perform the conversion specific to your setup (e.g., see convertAssets.js)

Active Portfolio only supports a single html file for your game.


1. First create asset.js

import assets from "./assets.json" assert { type: "json" };

window.__ASSETS = {};

for (const [name, asset] of Object.entries(assets)) {
  window.__ASSETS[name] =
    `data:${asset.mime};base64,${asset.base64}`;
}

window.asset = function (name) {
  if (!window.__ASSETS[name]) {
    throw new Error(`Missing asset: ${name}`);
  }
  return window.__ASSETS[name];
};

2a. Convert every asset to base64.

Since browsers can't access files via a filesystem approach, we need to make all assets that your code loads from a file be accessed vit an asset base64 string instead.

In powershell, run 
[System.Convert]::ToBase64String([System.IO.File]::ReadAllBytes((Resolve-Path ".\score.wav"))) | Set-Content .\score.wav.b64

This produces a file containing the base64 string in a single line (i.e., no line breaks).
Note: in a single line is important for later decoding by the browser.  If you are not using windows, make sure to find the right option to output the base64 in a single line.

2b.  Create assets.json and add every asset there in base 64.
i.e. copy and paste the base 64 from every converted asset file into the right field in your assets.json
Do this for every asset.  Make sure to add the right mime type. Make sure to have an opening and closing quotation mark around every base64 string
This will produce a file where all the assets are in a single place.

{
  "ballHitPaddle.wav": {
    "mime": "audio/wav",
    "base64": "UklGRgAAAABXQVZFZm10IBAAAAABAAEA..."
  },
  "ballHitWall.wav": {
    "mime": "audio/wav",
    "base64": "UklGRgAAAABXQVZFZm10IBAAAAABAAEA..."
  },
  "score.wav": {
    "mime": "audio/wav",
    "base64": "UklGRgAAAABXQVZFZm10IBAAAAABAAEA..."
  }
  "Bitcount.ttf": {
    "mime": "font/ttf",
    "base64": "AAEAAAAWAQAABABgR0RFRuhm56kA..."
  }
}

3. In each js source file that uses an asset change the code to call asset(name).
Remove any "./" at the beginning.  The string used must match exactly the key that you put in assets.json (capitalization too).

e.g.,
const hitSound = new Audio("./ballHitPaddle.wav");
becomes
const hitSound = new Audio(asset("ballHitPaddle.wav"));

const myFont = new FontFace("Bitcount", "url(./Bitcount.ttf)");
becomes 
const myFont = new FontFace("Bitcount", `url(${window.asset("Bitcount.ttf")})`);

(note the backward ticks to allow string interpolation)

4. In main.js (or whatever your entry point is) import assets on the first line.  (These have to be load first to avoid errors in the browser)

import './assets.js'; // make sure this is the first line


5. Now, we bundle all our javascript and assets to prepare for upload.  This makes everything into a single js file
Note: If your game performs file I/O, then it will not work properly.

In Windows Powershell: 

Go to root folder of game
npm install --save-dev esbuild
   Note: You need to run this for every game in its root folder (creates a node_modules folder, package.json specific to that folder.

npx esbuild main.js --bundle --outfile=bundle.js --format=esm --target=esnext

or, if the main entry point is in a subfolder, then still run from root folder, but indicate path
npx esbuild src/main.js ...

This will create a new bundle.js file.

6. Change index.html to include the contents of bundle.js (i.e., copy-and-paste).  There should be no other js files or file access in the html.

<!-- replace this -->
<script type="module" src="main.js"></script>

<!-- with this -->
<script type="module">
  /* contents of bundle.js here */
</script>

7. Test and upload

Test the changes code works:
e.g., python -m http.server 8000   
http://localhost:8000/index.html

Test the game fully to make sure it runs properly now that it is bundled.

If there are minor errors, fix and re-bundle.

Finally, to upload to the website, submit the single html file.


