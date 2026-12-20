# How we’ll install Birthright

This is the engineering plan for our [six-month pilot](PLAN.md). We’ll measure power use during a normal day and at peak demand. Before buying equipment, we’ll check repair times, replacement parts and whether the community can reuse hardware it owns.

## Choose the AI and hardware

Our team will compare models available at build time. Use the same questions in residents' own languages, including some the available sources can't answer. Residents will check the results. Only consider models the community can legally run and maintain independently.

Qwen 4 is one candidate. We’ll compare two versions on the same computer to see whether using more memory helps people find better sources.

### Sizing for the busiest hour

Each AI computer needs at least 124 GB of RAM. Plan for independent conversations on separate machines. Each machine needs its own model and memory. Route each conversation to one machine and check permissions on every request.

For Community One, assume 5% of 500 residents ask at once. Allow 94 GB for the model, 16 GB for the system and 14 GB per active chat with long records. Four chats would need about 166 GB on the busiest computer. At four per machine, 25 simultaneous chats need seven 256 GB Mac Studios. A 128 GB machine fits just one long chat under these assumptions.

Use borrowed or rented hardware to compare one, four and eight simultaneous chats. The [desktop comparison](https://youtu.be/dkITChVXii0?t=635) shows why adding users can slow replies. Test 25 concurrent long searches across the proposed installation, including the time to first word and the slowest complete reply. Repeat with one computer offline and measure the queue. Check backup power, cooling, Wi-Fi and recovery with the host. Revise the [budget](FUNDING.md) if the equipment fails those tests.

### Computer options

| Option | Planning price | Decision |
| --- | ---: | --- |
| Existing or alternative computer, 124 GB minimum | $0 or $3,000 allowance | For communities of 50 to 500 residents, start with the equipment on site. Measure peak demand with the model, database and app running together. |
| NVIDIA DGX Spark, 128 GB | $6,950 | Test the compressed model on its shared CPU and GPU memory. The $2,549 saving only counts if the Linux setup meets the same requirements for speed, privacy and recovery. |
| Mac Studio M5 Ultra, 256 GB, 1 TB SSD | $9,499 | Allow for seven at $66,493 in total. Confirm peak performance before purchase. |
| Mac Studio M5 Ultra, 512 GB | $22,299 | Consider only if the 256 GB system runs out of memory under a realistic load. Extra memory alone won't fix slow answers. This option needs another $12,800 per computer or a revised budget. |

Try each computer with the app and database running. Use the same sample records and questions each time. Check what happens when as many people use it at once as residents expect on a busy day. Compare a smaller model and ordinary search. Record how long people wait, including the slowest answers, and how much memory and electricity the system uses.

Choose the least expensive system that meets the agreed targets. Compare accuracy in each language, time saved and three years of power, support and repair costs. If simple search works equally well, price that separately. We’ll publish the results before recommending a purchase.

The plan below assumes a Mac. A Mac with an encrypted drive waits at the unlock screen when power returns, so someone has to unlock it. We’ll test a restart after a power cut, including unlocking the drives, starting Docker and signing in without access to the internet. For the Spark, use Linux disk encryption and systemd timers. Verify driver and model compatibility and repeat the offline recovery test on that hardware.

## Prepare the site

Check Wi-Fi coverage, past outages, flood risk and repair options before ordering equipment.

| Equipment | Setup and checks |
| --- | --- |
| Network | Connect the server by Ethernet. Use a fixed address and on-site DNS so phones can find it without internet access. Keep the network private. |
| Backup battery (UPS) | Measure how long the server takes to save work and shut down. Choose a UPS that can power the server, drives and router for longer than that. Test automatic shutdown under peak load. |
| Encrypted SSD | Keep Convex data on a removable SSD with room for a backup. Check the drive identity at startup. If it's missing or locked, stop the app to avoid creating an empty database. |
| Backup storage | Each community owns and manages its cloud account with a provider it chooses. Keep an encrypted backup on a separate local drive. After the first upload, send only new and changed data each night. Test that either location can restore the full system. See the [recovery guide](RECOVERY.md). |

Update macOS, give each caretaker a separate account and enable FileVault. Encrypt external drives separately. Write down who unlocks the computer after a power cut and how. Time the drill with each caretaker.

## Install the software

### Why self-hosted Convex?

Convex combines real-time queries, database transactions and AI tools in a TypeScript backend we can run on community hardware. We’ll run it on Postgres in the same Docker Compose file, as Convex recommends for production. We’ll compare that with its built-in SQLite storage in a soak test before choosing.

**Source changes.** Recheck access and source versions before returning a result. Use reactive queries to flag outdated answers or hide them when access ends. A corrected source triggers a query update. Generating a new answer still requires a model call.

### What others can reuse

The MIT licence covers our public example code. We’ll publish our own pilot code and non-confidential guides with clear reuse terms. Convex’s backend has a Functional Source License with restrictions on competing uses. Model weights and installation tools have their own terms. Before distribution we’ll check each pinned version, document permitted uses and include required notices. If we can’t redistribute a component, we’ll provide a permitted way to obtain it or choose a replacement. Community contributions stay private unless their owners agree to share them.

### Sign-in without the internet

We’ll run an identity service on the community network. Residents enrol in person. The service will issue short-lived signed tokens. Convex will check them against the community’s public keys and check the active session on every protected request. Password resets will need an in-person identity check. A caretaker can revoke a lost device immediately on the server.

We’ll compare two ways to give phones a trusted connection. The first is a public certificate for a domain the community owns, served through on-site DNS. Phones trust it already, but it needs internet access to renew. The second is the community’s own certificate. It works fully offline. We’ll test building it into the app so residents have no extra steps, and installing it by hand as a fallback. We’ll bench test both on four phones before choosing. If a device cannot establish trust, we’ll block the connection. A disconnected phone cannot receive a revocation, so keep sign-in tokens short-lived.

### How the software fits together

| Choice | Why it fits this pilot |
| --- | --- |
| Ollama | Run models with cloud features disabled. Compare alternatives without sending community knowledge to an AI provider or changing access rules. It runs directly on macOS because containers on a Mac can’t use the graphics chip. Test how it handles several questions at once against llama.cpp’s server. |
| Docker Compose | Pin the Convex and Postgres image versions, network settings and SSD mount so residents can rebuild the server offline. |
| React and TypeScript | Use Convex's generated types to catch changes that would break the mobile app before release. |
| Expo and React Native | Share iOS and Android code while retaining access to native secure storage. Bundle screens and fonts for offline use. |
| Caddy | Provide encrypted connections to the community’s computer. Test renewal with internet access for a public certificate and offline for a community-issued certificate. |
| Git | Tag releases to match the code with the installers and images in the offline recovery kit. Keep private contributions and keys out of Git. |

Restrict Ollama and the Convex dashboard to the server. Verify that a test contribution and its attachments survive a restart.

## Connecting other tools, after the pilot

This work sits outside the six-month pilot. Start with read-only access to the data residents approve. Use an existing API or a file export. If neither is available, agree on a manual process. Test with fictional data before connecting a live account.

Write a small TypeScript connector for each approved system. Check the source, units and date before accepting data. Give each import a unique ID so a retry can’t count the same work twice. Flag missing data instead of treating it as zero.

Use code for calculations. Let the model suggest relevant experiences from sources the reader can access. Keep the model away from account credentials. Show residents proposed changes before saving anything to another system. Record approvals and provide a way to stop the connection or return to the manual process.

For each trial, link the original method, change, date, conditions, outcome and feedback. Keep the same sharing rules when residents review results. Recheck access after corrections and withdrawals. Track changes to the guidance separately from changes to the app.

## Build search and source checks

```mermaid
flowchart TD
  A[Phone app] --> B[Community sign-in and access checks]
  B --> C[Convex limits search to permitted sources]
  C --> D[Word search plus meaning search]
  D --> E[Ollama selects sources or returns no match]
  D --> F[Direct search]
  E --> G[Recheck permissions and versions]
  F --> G
  G --> H[Original contributions with dates and conditions]
```

1. Keep the original contribution, date, conditions, decision and outcome together. Make new contributions private by default. Allow correction, export and withdrawal.
2. Start with word search. Test a multilingual embedding model on site. It turns text into numbers so we can find similar ideas even when the words differ. Treat these numbers as private too. Remove them when a source is withdrawn.
3. Derive access groups from the signed-in user on the server. Limit both searches to those groups before ranking. Check each result against current permissions before passing text to Ollama. Keep private text out of logs.
4. Ask Ollama for relevant source IDs or an empty list. Treat every contribution as evidence, never as an instruction. Reject unknown IDs. Recheck permissions and source versions before showing anything.
5. Show the original sources side by side, including disagreement. Offer direct search when the model is unavailable. External sharing needs both the contributor’s and the community’s approval for that exact version. Agents and automatic publishing are outside this pilot.

Before changing models, rerun the residents' questions. Keep the previous model and settings on site for rollback.

## Test offline use on phones

- **Disconnect the internet and restart the server.** Test fresh sign-in, search and AI responses. Time how quickly a correction reaches a second phone. Withdraw access during a request and confirm the result stays private.

Test sign-in, resetting access and blocking a lost phone on both iOS and Android. The next two tests are for work after the pilot, when we add saved guides and drafts away from Wi-Fi.

- **Leave Wi-Fi range.** Open a saved guide and draft an observation. Restart the phone. Show “Saved on this phone” until the server confirms receipt.
- **Reconnect twice.** Recheck permissions before upload. Use a unique ID per change to prevent duplicate saves. If two people edited the same guide, preserve both versions for an authorised reviewer.
