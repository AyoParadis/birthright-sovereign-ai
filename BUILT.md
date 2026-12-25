# What we’ve built so far

**The app is built. Next, we want to run it with a real community.**

Birthright AI helps neighbours talk, keep what they learn and find it again. Each community has its own library and decides what to share with others.

[Try the demo](https://www.ourbirthrightai.com/community-owned-ai-demo/) · [Visit Demo Community](https://demo.ourbirthrightai.com/)

![Three screens from the Birthright AI phone app](images/app.webp)

*The app is real. The people and notes in it are made up.*

## Follow one idea

1. **James tells his neighbours.** Straw kept his raised beds damp for two days longer. This is an ordinary group chat.
2. **He saves it for later.** James turns his message into a note, adds that his soil is sandy and chooses who can read it.
3. **Sarah asks a question.** Does straw keep the soil damp? The answer comes from her neighbours’ notes and shows who wrote them. Straw brought slugs to Maria’s wet lettuce bed, and Sarah can read that too.
4. **AI helps tidy up. People decide.** Small AI helpers suggest how notes connect and draft short pages. Maria checks the words behind each one before she publishes, corrects or rejects it.
5. **The note travels.** James and his community both agree to share this one note with Hillside Growers, a separate community. Every chat and private note stays at home.
6. **Hillside adds something.** On heavy clay, straw made no difference. Amina writes that down too.

## How it works

```mermaid
flowchart LR
  subgraph R["Riverside’s own Wi-Fi"]
    A["Phones"] <--> B["Community computer<br/>messages, notes, search and AI"]
  end
  subgraph H["Hillside’s own Wi-Fi"]
    C["Community computer<br/>messages, notes, search and AI"] <--> D["Phones"]
  end
  B <-->|"Only approved notes"| C
```

| Part | What it does | Built with |
| --- | --- | --- |
| The app | People talk, write notes and ask questions. One phone can belong to several communities. | Expo and React Native for iPhone and Android, React for the website |
| The community’s computer | Keeps messages and notes, and checks who can see what every time someone looks. | Open-source Convex with SQLite |
| The AI helpers | Sort notes, suggest links and help answer questions. People can still search and read notes with the AI off. | Small open models on the same computer |
| The link between communities | Sends an approved note straight from one community to the other, with no central library. | Signed requests, and Open Knowledge Format for exports |

## Why we built it this way

- **Each community has its own computer** so people keep what they know if the internet fails or a company closes.
- **The AI only suggests** because it makes mistakes. In our tests, a small model proposed some poor links.
- **Answers show who said what** because straw helped on sand and did nothing on clay. One tidy answer would hide that.
- **Sharing needs two approvals**, from the person who wrote the note and from their community. If they take it back, the other community’s app stops showing it. We can’t erase a copy someone has already saved.
- **A community can leave.** The system runs without us, and people can export their notes in an open format.

## What we’ve tested

| What | Where it stands on 25 December 2026 |
| --- | --- |
| iPhone and Android apps | In private testing. Tried in simulators. |
| Demo Community | Online. Anyone with a Google account can ask to join. |
| Running without internet | Passed on one computer with outside network access blocked. |
| Two communities sharing a note | Passed on one computer, with separate people, storage and keys. |
| Backing up, restoring and upgrading | Passed on one computer without internet. |

## What still needs work

- Test on real phones over community Wi-Fi with the internet unplugged. Phones need a secure connection to the computer, and we’re still packaging that.
- Get an outside security review before communities exchange real records.
- Test languages with the people who speak them.
- Make AI answers faster on small computers.
- Whoever runs the computer could technically read what’s on it. Messages aren’t end-to-end encrypted.

## What comes next

We’re ready to start with our first host. [Community One](PLAN.md) is a six-month pilot in which residents choose the task, measure what changes and learn to run the system without us. After that, a second community can set up its own library, and the two can swap what they’ve learned.

[Support the pilot](https://www.ourbirthrightai.com/support/) · [Apply as a community](https://www.ourbirthrightai.com/apply/)

The phone app’s code isn’t in this repository yet. We’ll publish the pilot’s code and guides so other communities can use them. You can run the [early prototype](prototype/) today.
