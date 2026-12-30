# Team answers through Telegram

One dedicated Telegram bot posts pending video decisions to the GrowXQ team group and to teammates who opt into private messages. The first reply to a particular bot message is sent back to the Claude Code session that asked. Any current group member can answer, including from a private chat with the bot. Every request names the video and checkpoint; replies to unrelated messages do not count.

One **standalone Google Apps Script** owned by the GrowXQ admin handles both tracker updates and Telegram replies. Its `script.google.com` URL is the service's web address, **not a Telegram URL**. Each teammate runs a local Claude Code session through `telegram-session.mjs`; that runner resumes its own session after a Telegram answer. The computer and runner must stay on and connected. Telegram polling runs once per minute, so allow roughly a minute plus the runner's 15-second poll.

| Setting | What it does | Where it comes from |
|---|---|---|
| `GROWXQ_AUTOMATION_URL` | One web app address used for tracker updates and Telegram replies. | Google displays it after the admin deploys `integrations/telegram/Code.gs`. |
| `GROWXQ_AUTOMATION_TOKEN` | One access key used with that address. | The admin runs `makeToken()` in that script and copies the printed value. |
| `BOT_TOKEN` | Lets the service talk to the Telegram bot. Never goes in a teammate's `.env`. | @BotFather; stored only in the admin's Apps Script properties. |

The URL and access key do not exist until the admin deploys the script. Leave both lines blank until then.

## Admin setup (once)

1. Create a dedicated bot with [@BotFather](https://t.me/BotFather). Keep its token private. Add the bot to the GrowXQ team group as an **administrator** so it can verify membership for private replies. Send `/start@YourBotUsername` in the group to create an update. Do not reuse a bot that has another webhook or poller.
2. Create a [standalone Google Apps Script](https://developers.google.com/apps-script/guides/standalone) project in the admin account. Copy `integrations/telegram/Code.gs` into it. Do not make the script bound to the shared Sheet: standalone ownership keeps the bot token and relay key out of the Sheet editors' script access.
3. In Project Settings > Script Properties, set `BOT_TOKEN` (from BotFather) and `SHEET_ID` (the GrowXQ video tracker spreadsheet ID from `references/drive-and-tracker.md`). Run `discoverGroupId()` and read the execution log. Set `GROUP_CHAT_ID` to the group ID it prints. Run `makeToken()` and copy the printed `GROWXQ_AUTOMATION_TOKEN` value. Never put these secrets in Git, chat or the Sheet cells.
4. Run `install()` and grant the requested Google permissions. It creates `Telegram requests` and `Telegram members` tabs, removes any webhook on this dedicated bot, and installs a one-minute poll trigger.
5. Deploy > New deployment > Web app. Run as **Me**; access **Anyone**. Copy the `/exec` URL as `GROWXQ_AUTOMATION_URL`. Share that URL and the automation token with teammates through your normal secure channel, not a Git commit.
6. Send a test request from a teammate machine, reply to its bot message in the group, and verify the local session resumes before relying on this for production.

Teammates who want private alerts open the bot privately and send `/start`. The bot checks current group membership before enabling DMs. A teammate can reply to the group copy or their private copy; the first answer wins. If the bot cannot message a teammate, the group copy still works. Removing someone from the group also removes their ability to answer or receive new private alerts.

## Teammate setup (each computer)

1. Pull this repo and run normal setup. Install and sign into Claude Code locally.
2. Add these lines to the repo's git-ignored `.env` file (never paste the key in Claude chat):

   ```text
   GROWXQ_AUTOMATION_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT/exec
   GROWXQ_AUTOMATION_TOKEN=THE_VALUE_PRINTED_BY_makeToken
   ```

3. From `tools/growxq-remotion`, start a video with:

   ```sh
   node scripts/telegram-session.mjs "your video topic"
   ```

   Leave this terminal and computer running. The runner prints the Claude session ID. If the runner stops, restart it with `node scripts/telegram-session.mjs --resume SESSION_ID` from the same repo on the same computer.

At each checkpoint, the manager uploads the review package to Drive, updates the tracker, and runs `node scripts/telegram-relay.mjs request <slug> <pre-go|stills|parts|question> "short question" "Drive URL"` from `tools/growxq-remotion`. It then ends the turn. A teammate replies **to the bot's request message** in the group or private chat. For pre-go and parts, start the reply with **GO** to approve; other text is treated as feedback. For stills, start with **Approve**, **Yes**, or **GO** to approve. For a general question, answer in plain text. Replies may include changes, such as `GO, but use the darker theme`; Claude should apply them before continuing where appropriate.

The runner grants only the matching video checkpoint and resumes the same Claude session. A Telegram reply does not authorize Git commits, pushes, publishing, or extra spend beyond the approved video. Claude Code's own tool permissions still apply. If a local permission dialog or login appears, the teammate at that computer must handle it there.

## Limits

- The bot token and Apps Script must be configured and the web app deployed before this works. The repo does not contain credentials or a live deployment.
- This mode uses Claude Code's noninteractive `-p` sessions. If Claude asks for a local tool permission it cannot obtain, the runner reports the failure; resume after the teammate fixes the local permission. A usage limit also pauses the runner until Claude Code is available again.
- A computer that is asleep or offline cannot make the next video step. Telegram keeps the answer in the relay until that computer's runner returns.
- Telegram text questions are limited to 2,500 characters; place the full script, stills and video parts in the shared Drive folder and include a review link.
- The bot polls Telegram once a minute because one Telegram bot cannot have independent `getUpdates` consumers on every teammate's computer. [Telegram Bot API](https://core.telegram.org/bots/api)
