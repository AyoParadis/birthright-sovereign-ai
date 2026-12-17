# Protecting the community's shared knowledge

The community chooses a cloud provider and owns and manages the account. Residents control billing, admin access and account recovery. Both caretakers need to be able to restore a backup without Birthright or the original computer.

Back up the community's decisions, observations and guides with their sources, corrections and sharing rules. Keep one encrypted copy on site for offline recovery. Upload the first backup to the community’s cloud account. Each night after that, send only the new and changed parts. Each saved date should let residents recover the whole collection.

## Before anyone depends on the system

- Agree on the maximum time residents can work without the system and how much recent work they can afford to lose. Nightly uploads can leave up to a day of changes missing after a site loss, and more during an outage. Show the time of the last verified copy.
- Measure the first upload, nightly changes and total storage, including attachments and release files. Measure how long writes stop during backup. If either limit is exceeded, change the backup method or storage plan before launch.
- Agree where to get a compatible replacement computer. Arrange a loan or rental for drills. Test search first so people can work while the AI is unavailable.
- Keep an encrypted, community-controlled record of the network settings, certificate authority, sign-in keys, renewal dates, administrator list and recovery contacts. Keep it separate from the machine. Practise a handover to two new caretakers, rotate credentials and verify the previous caretakers can no longer sign in.

## How we’ll test backups

We plan to try [restic](https://restic.readthedocs.io/en/stable/040_backup.html). It splits files into pieces and checks which ones it already has before encrypting and storing new pieces. A saved date points to everything needed for that day, including pieces shared with earlier dates.

1. Pause new saves, finish pending work and stop Convex briefly. Take a consistent snapshot of the encrypted volume with the database, attachments and settings. If Convex runs on Postgres, take a database dump instead of copying live files. Restart Convex and confirm residents can save again. If the drive can’t take snapshots, make a consistent local copy while stopped and measure the delay.
2. Back up the stable files to an encrypted repository on a separate local drive. Let restic find what changed before encrypting it. Encrypting the whole collection into a new file each night would defeat that check.
3. [Copy the saved snapshot](https://restic.readthedocs.io/en/stable/045_working_with_repos.html) to an independent encrypted cloud repository. With Backblaze B2, connect through its S3-compatible service, as restic recommends. When setting it up, use the same file splitting settings with `--copy-chunker-params`. Test a restore using only the cloud account and the community’s recovery kit.
4. Schedule a nightly run and catch up after outages. Keep unsent versions locally until the remote copy passes its checks. Show the last verified date for each location and alert both caretakers if a run fails.
5. Agree with residents how far back they need to go. The calculator assumes seven nightly versions. Keep the last good version through failures. Use [restic’s retention tools](https://restic.readthedocs.io/en/stable/060_forget.html) to remove expired versions and reclaim only unused pieces. Never delete shared pieces by hand. Check the provider’s own retention settings and tell contributors when withdrawn records will expire.

**Recovery keys.** Give the scheduled job only the access it needs. Keep permission to erase backups separate. Protect the credentials used for unattended backups and store spare keys in two secure locations away from the server. Test that residents can recover both copies without Birthright.

**Unsent drafts.** Exclude drafts from personal cloud backups. Warn residents before sign-out if a draft hasn't reached the server. Show failed saves immediately.

## What to do when something breaks

| What happens | First action |
| --- | --- |
| The network fails | Use the server directly. Check router settings and on-site DNS before reconnecting phones. |
| A power cut outlasts the UPS | Use the paper fallback for essential work. Reconcile entries after restart. |
| The drive is full, missing or damaged | Stop taking new entries. Show what wasn't saved. Keep the damaged drive untouched and restore onto a different one. |
| The AI gives a bad answer or won't start | Let residents search the original sources, compare accounts and flag any answer that misrepresents their experience. |
| An update breaks the app | Go back to the previous app and its matching backup. Keep later entries separate until someone can check them. |
| A storm, fire or flood damages the site | Put people first. Wait until the site is safe. From a safe location, download the latest verified cloud backup to a clean replacement computer. |
| A device is stolen or someone changes files without permission | Disconnect affected equipment. From a clean device, cancel access, change exposed keys and tell the people responsible for privacy. Keep earlier copies safe. Restore from before the problem began. |
| A backup fails | Show a warning on the app even without internet. Both caretakers check it daily. Keep the last good copy, fix the problem and repeat the backup. |
| A contributor removed their work or someone's access changed | Keep a separate, protected list of removals and changed permissions. Apply it before opening a restored copy. If the list is incomplete, keep the affected material private until the people responsible confirm access. |

## Restore service

Keep the matching Git release, Docker Compose file, software images, installers and model files with the recovery kit. Save an encrypted copy of the kit in the community's cloud account after each release so it survives a site failure.

1. Prepare an isolated replacement computer with an encrypted drive. Keep the original backups untouched.
2. Use the most recent verified backup from before the fault. If the cloud is unreachable, use the on-site drive. If both are unavailable, wait for cloud access. Decrypt it with the community's key and check the last change it includes.
3. Load the saved Docker images and matching Git release. Restore the Convex data folder and settings. Verify the SSD mount, then start Convex with external connections and automatic jobs disabled.
4. Before reopening sign-in, revoke old sessions, apply withdrawals and update permissions. Use two test accounts to verify access restrictions.
5. Reopen search. Ask residents to trace a decision to its original sources and check the latest corrections. Review pending drafts and paper entries for duplicates before restarting the AI.
6. Make a fresh backup and verify the next scheduled run. Document recovery time and any lost work.

Before anyone adds private records, test offline for seven days with sample records. Each caretaker must restore the system on another computer without Birthright’s help. Test recovery monthly and after major changes. Cover both drive and cloud restores.

[Back to the build plan](PLAN.md)
