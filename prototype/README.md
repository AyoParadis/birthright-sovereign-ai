# Try the early web app

Run the app on one computer with Git and Node.js 24.2 or newer. The first setup needs internet to download the packages and a small English search model. The setup checks each model file before saving it.

```sh
git clone https://github.com/AyoParadis/birthright-sovereign-ai.git
cd birthright-sovereign-ai/prototype
npm ci
npm run prepare-model
npm test
npm run compare
npm start
```

Open [the app](http://127.0.0.1:43219/) on the same computer. You can disconnect from the internet after setup. To check that the files are on disk, stop the server with Ctrl+C and run `npm start` again while disconnected.

## What to check

1. Ask a question. Switch between meaning and word search. MiniLM ranks possible sources by meaning. It can return a related story even when the answer is missing.
2. Switch to Jo and stop sharing the contribution about sandy soil. Switch back to Cam and check that it’s gone. Jo can share it again.
3. Run `npm run compare` to see both searches on ten questions with known sources and two without answers. We wrote these questions for development. The pilot will use fresh questions from residents.

Use fictional information only. Anyone can switch views. Sharing changes last until the server restarts. This version has no sign-in, persistent database, generated answers or access from other devices. The [installation plan](../INSTALLATION.md) covers those next steps.

Our code uses the [MIT licence](../LICENSE). The model and packages keep their own licences.
