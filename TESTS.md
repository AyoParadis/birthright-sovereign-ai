# What we can check so far

The [early code](example.mts) checks whether a search respects what people choose to share. If someone corrects a record or takes it back, the old version should stop appearing in results.

These checks use sample records on one computer. They don’t test sign-in or tell us how useful the app will be. We’ll learn that by working with [our first host](HOST.md).

## Run the checks

You’ll need Git and Node.js 24.2 or newer.

```sh
git clone https://github.com/AyoParadis/birthright-sovereign-ai.git
cd birthright-sovereign-ai
node --test example.test.mts
node evaluate.mts
```

Once you’ve downloaded the code, both checks work offline. The search still brings back unrelated records. Of the two questions with no answer in our sample, one returned a match by mistake.

If you already use Ollama, turn off its cloud features and start it locally. Run `node evaluate.mts MODEL` with the name of an installed model in place of `MODEL`. It can only choose from the records the search found. With just five questions, the results tell us very little about accuracy.

The [MIT licence](LICENSE) covers the example code and its tests. It grants no rights to community contributions, model weights or the Birthright name and artwork.
