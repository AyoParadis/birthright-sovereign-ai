# Community One

We’re seeking [US$379,182](FUNDING.md) to build, install and hand over a working system to one community. The six months start when we have funding and a host agreement.

## What we’ll build

We haven’t chosen the first task yet. We’ll start by asking residents where they could use a hand and what they’d prefer to keep doing as they do now.

| Who it’s for | What we’ll build |
| --- | --- |
| Residents | A phone app for iPhone and Android, built with Expo, to share how they work, compare results and update guidance when something changes. Contributors control access and can correct or withdraw what they share. |
| Installers | A setup guide and scripts that check hardware and storage, connect the model to the app and run offline checks before handover. |
| The people who run the system | Controls to manage accounts, check backup status, restore the system and export the community’s knowledge with its sharing rules. |

[Try the early prototype on one computer](prototype/) with fictional contributions. The shared installation and field trial are still ahead of us.

We’re planning the pilot for 50 to 500 residents. Connections to other tools and drafts away from Wi-Fi sit outside the six-month budget. We’ll plan them with residents once the app is in use.

## Six months with one community

| When | Milestone |
| --- | --- |
| Month 1 | Map the work residents do, the tools they use and how they make decisions. Identify repetitive work and decisions where a change could make the biggest difference. Agree on priorities and start measuring. |
| Month 2 | Install the first version of the app and test it with fictional data. Check sign-in on residents’ phones, a restart after a power cut, privacy, offline use and recovery before using anyone’s private information. |
| Months 3 and 4 | Once the checks pass, residents contribute their experience, try changes and record the results. Each week we’ll review what worked, what failed and why. Update the guidance and software, then try again. |
| Month 5 | Compare each change with how people worked in month one. Compare costs, resources, quality and who does the work. Residents decide what to keep, improve or stop. |
| Month 6 | Two residents and a trained stand-in run the installation independently and train others. Hand over the equipment, code and guides. Publish findings residents approve. |
| After month 6 | Stay on call for six more months. The host budget includes $1,600 in total stipends for the two caretakers during this period. Record downtime, support requests and recovery times. Publish the findings residents approve. |

## How we’ll choose what to build

Walk through the work with the people who do it. Find out where they lose time, where mistakes are costly and which decisions rely on knowledge only a few people hold. Rank improvements by likely benefit, risk and the time needed to build and maintain them. Keep a list of the work that can wait.

For each priority, agree on what to measure, who can see it, how often to collect it and when to delete it. Start with figures residents already have permission to use. Choose a few measures together and agree on what would count as an improvement. Ask what must stay at least as good, such as the quality of the food or the reliability of the water supply.

Sometimes changing a step is enough. Where software helps, we’ll add it to the app. Let ordinary software handle calculations and repeated steps. Use AI to find related experience and help explain changes. Automating steps in other tools comes after the pilot, and residents decide what can run automatically.

## How collective intelligence grows

In months 3 and 4, residents will add past decisions and new experiences side by side. Link each change to the original advice, the conditions and the outcome. Keep conflicting results visible. A method that failed in one place may work elsewhere.

At each weekly review, residents can correct an explanation, add missing context or withdraw a contribution. The next person can see the updated guidance and the experience behind it. We’ll record which version of the software was in use so we can tell whether a change helped.

Use the [host discussion guide](HOST.md) to record interest separately from a decision to take part. The community selects two caretakers and a stand-in. Our team works with them, an installer and an independent privacy reviewer.

Agree on [who controls the knowledge](RIGHTS.md) before anyone contributes. Follow the [installation plan](INSTALLATION.md) with fictional data until the privacy review and recovery checks pass. If a check fails, fix the problem and repeat the test before moving on.

## What will it cost to keep running?

We’ve budgeted $86,993 to install seven 256 GB Mac Studios and equip the site. At 500 residents, we’re planning for 25 people searching long records at once. Each computer would serve up to four people. We’ll test this assumption before ordering.

For a later installation with 50 residents and three simultaneous short questions, the [calculator](https://www.ourbirthrightai.com/sovereign-ai/#costs) estimates $8,450 to set up and $196 a year to run. The [community budget](FUNDING.md#what-another-community-would-pay) lists optional costs and busier scenarios.

## Tests before we buy equipment

These checks cost little and none needs the pilot computer.

1. **Phones.** Test both [connection options](INSTALLATION.md) on four phones, including iPhone and Android, on Wi-Fi without internet. Check sign-in, access resets and blocking a lost phone. Try the app stores on both platforms and direct installation from the community’s computer on Android.
2. **Power cut.** Cut the power, restore it and time how long it takes someone other than our engineer to unlock the drive and bring every service back.
3. **Several people at once.** Send realistic questions with long sources from one, four and eight people together. Test 25 simultaneous searches across the proposed seven computers. Record the wait before the first word and time to finish each reply. Borrow or rent hardware for this.
4. **Database.** Run Convex on Postgres and on its built-in storage for several weeks with the network unplugged. Deploy, export, restore into an empty folder and restart after a long shutdown.
5. **Backups.** Measure the site’s upload speed. Complete one backup to the local drive and the cloud, then have a caretaker restore everything.
6. **Languages.** Collect a few hundred real questions, including some with no answer. Compare word search, meaning search and both together in each language residents use.
7. **Power use.** Read idle and busy power at the wall and replace our estimate.

We’ll publish the results and change the plan where a check fails.

## Hand over the system

After the first backup, we plan to send only what’s new or changed each night. Check that residents can recover the whole collection from a saved date even if the original computer is gone.

Have each caretaker [restore a backup](RECOVERY.md) on another computer before private use. Leave them the code, installers, repair contacts and a printed guide. Practise updating the app and undoing an update without our help.

### How will we know if it helps?

We’ll ask residents what they want to improve and agree on how to tell whether it’s working. We’ll start with questions people already ask in the course of their work. Can they find a useful answer, check where it came from and tell when the records don’t agree? If there’s no answer, the app should say so.

We’ll compare the current way of working with simple search and AI on similar tasks. Use the same amount and quality of work for each comparison. Record changes in weather, prices or staffing that could explain the difference. If a simpler approach works just as well, we’ll keep it.

Residents might choose to track any of the following.

- **Resources.** Litres of water per kilo of food harvested, electricity per job, food lost in storage or parts repaired instead of replaced.
- **Organisation.** Hours spent scheduling, ordering supplies and following up, along with duplicate purchases, rush delivery fees and payments to outside specialists.
- **Reliability.** Jobs completed correctly the first time, faults that return within a month and hours without an essential service.
- **Workload and access.** Paid and unpaid hours by role, who takes on extra work and whether people can find and use guidance in their own language.
- **Local knowledge and control.** How many people can carry out a task independently and teach it to others? Can residents change access, withdraw a contribution and recover their records without Birthright?

Compare money saved with spending on equipment, power, backups, training, maintenance and support over the same period. Show one-off costs separately. Count time spent waiting, checking answers and correcting mistakes. Report hours returned to residents separately from any reduction in bills or wages. Ask whose work got easier and whose got harder before deciding what to keep.

Before anyone uses private records, we’ll test for seven days without internet. Two residents must each be able to restore the system without our help. If anyone sees a record they shouldn’t, we’ll stop, fix the problem and repeat the checks.

Residents decide what we can publish. We’ll explain what we tried, how often, what went wrong and what it cost. Some changes, like the effect on a harvest, may take longer than six months to judge. We’ll keep private contributions out of the public code.

### If Birthright closes

The host keeps its hardware, accounts, domain or internal network name, certificate authority, recovery keys and backups. Contributors retain control over sharing. Agree on ownership, removal, access disputes and succession in writing before collecting data.

We’ll provide versioned source code, build instructions, a list of licences, offline installers and exports in JSON with attachments, permissions and source history. The community can appoint another maintainer. We’ll test a rebuild without Birthright accounts. The mobile stores have their own signing and distribution rules. If the original developer accounts disappear, a new maintainer can sign and distribute a replacement from the code. We’ll test installing the Android app directly from the community’s computer. Convex’s backend licence limits competing commercial services for two years after each release. A community running its own system, with or without a paid maintainer, is permitted. We’ll test an alternative database and publish what we find.

Train the stand-in to cover either caretaker. Have the community practise replacing both, recovering keys and removing old access. See the [recovery procedure](RECOVERY.md).
