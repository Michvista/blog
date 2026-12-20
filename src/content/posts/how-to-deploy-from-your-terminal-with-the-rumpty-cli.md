---
title: "How to Deploy From Your Terminal With the Rumpty CLI"
description: "Install the Rumpty CLI, log in, deploy a folder to a live URL, then update, roll back and clean up without opening the dashboard."
publishedDate: 2026-12-20
author: "Olumide Michelle"
authorType: "Person"
cover: "/journal/img/rumpty-cli-deploy-social.jpg"
coverWidth: 1200
coverHeight: 630
card: "/journal/img/rumpty-cli-deploy-card.webp"
hero: "/journal/img/rumpty-cli-deploy-hero.webp"
coverAlt: "A cream terminal window connected by a line to an orange app square on a blue Journal background"
tags:
  - "CLI"
  - "Deployment"
  - "Node.js"
draft: false
---

Let's be honest.

Half of us deploy by opening the dashboard and clicking things until it works.

Then two weeks later we have to do it again and we can't remember which things we clicked.

The Rumpty CLI fixes that. You type one command and your folder is live on a real URL.

Same command next time. Same result. No guessing.

This guide takes you from nothing to a live app in about ten minutes. Then we'll update it, break it on purpose and roll it back.

## What you need

A RumptyCloud account with at least one workspace.

A terminal. Any terminal. Yes even the one you keep closing by accident.

A CLI version newer than v1.2.0 because that's when folder deploys arrived. Don't worry the install below gets you the latest one.

## Step 1. Install the CLI

On macOS or Linux run this

```bash
curl -fsSL https://get.rumptycloud.com | sh
```

On Windows open PowerShell and run this

```powershell
irm https://get.rumptycloud.com/install.ps1 | iex
```

The installer checks the download before it installs anything. So no you are not piping a mystery file into your machine. Well you are but it's a verified mystery.

Now check it worked

```bash
rumpty --version
```

If you get a version number you're good.

If you get `command not found` close the terminal and open a new one. It's always the terminal you forgot to restart.

## Step 2. Log in

```bash
rumpty login
```

The CLI shows you a code and opens your browser.

Check the code in the browser matches the one in your terminal. Click **Approve sign-in**. Done.

Your terminal will say `Logged in as` followed by your username.

If the browser refuses to open run `rumpty login --no-browser` and open the link yourself.

### Logging in from CI

There's no browser in a CI pipeline. Nobody is there to click approve.

So create a personal API key in your profile and pass it in like this

```bash
printenv RUMPTY_API_KEY | rumpty login --token-stdin
```

This keeps the key out of your shell history. Because we have all pasted a secret into a terminal and then pressed the up arrow in a screen share.

## Step 3. Pick your workspace

See every workspace you have access to

```bash
rumpty ws
```

Set one as your default so you don't have to type it on every single command

```bash
rumpty ws use acme
```

Replace `acme` with your own workspace slug. I'm using `acme` all through this post so swap it everywhere.

Not sure which one you're in? Ask

```bash
rumpty ws current
```

It tells you the workspace and why it picked that one. Very useful when you're about to deploy and want to be sure it's not the production workspace.

## Step 4. Make a tiny app

We need something to deploy. Let's keep it small so nothing can go wrong. Famous last words.

```bash
mkdir hello-rumpty
cd hello-rumpty
```

Create `server.js`

```js
const http = require("node:http");

const port = Number(process.env.PORT || 3000);
const greeting = process.env.GREETING || "Hello from the Rumpty CLI!";

http
  .createServer((req, res) => {
    res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
    res.end(`${greeting}\n`);
  })
  .listen(port, "0.0.0.0", () => {
    console.log(`listening on 0.0.0.0:${port}`);
  });
```

Create `package.json`

```json
{
  "name": "hello-rumpty",
  "private": true,
  "version": "1.0.0",
  "scripts": {
    "start": "node server.js"
  },
  "engines": {
    "node": ">=20"
  }
}
```

Two files. No dependencies. Nothing to install.

One thing to notice. The app listens on `0.0.0.0` and not `127.0.0.1`.

That matters. If your app only listens on localhost the platform can't reach it and you'll spend an hour wondering why your perfectly working app is not working.

## Step 5. Do a dry run first

Before you deploy anything run this inside the folder

```bash
rumpty deploy --dry-run
```

It lists every file that would be uploaded and the total size. It uploads nothing.

For our app you should see just `package.json` and `server.js`.

Now here's the part I love.

The CLI refuses to upload files that look like secrets. Your `.env`. Your `.pem` files. Your SSH keys. That `.npmrc` with a token in it.

So if you're the kind of person who has a `.env` sitting in every project folder. And you are. The CLI stops you before it leaves your laptop.

It also skips `.git` and `node_modules` and anything in your `.gitignore`. So no you will not be uploading 400MB of `node_modules` today.

## Step 6. Deploy

Here it is. The actual deploy.

```bash
rumpty deploy --plan deploy-tiny --port 3000 --yes
```

Here's what each part means

`--plan deploy-tiny` picks the plan. Yours might have a different name. Run plain `rumpty deploy` once and it will list the plans and prices your workspace can use.

`--port 3000` tells the platform which port your app listens on.

`--yes` accepts the defaults so it doesn't stop to ask you questions. The app name defaults to the folder name so it will be called `hello-rumpty`.

The CLI uploads your folder. Builds it. Streams the build log right there in your terminal. Then prints your URL.

Open it. You should see

```text
Hello from the Rumpty CLI!
```

That's a real app on the internet. You did not open a single dashboard tab.

### That new .rumpty folder

After the first deploy you'll see a `.rumpty/project.json` file in your folder.

It links this folder to the app. No secrets in it. You can commit it so your teammates deploy to the same app.

Next time you run `rumpty deploy` from this folder it goes straight to the same app. No questions asked.

If you ever want a fresh start delete that file and deploy again.

## Step 7. Check on it

See all your deployments

```bash
rumpty deploy ls
```

See everything about this one

```bash
rumpty deploy get hello-rumpty
```

Now logs. There are two kinds and people mix them up all the time.

Build logs tell you what happened while your app was being built

```bash
rumpty deploy logs hello-rumpty
```

App logs tell you what your app is printing while it runs

```bash
rumpty deploy logs hello-rumpty --app
```

So if your deploy failed check the build logs. If your deploy worked but the app is acting weird check the app logs.

Press Ctrl-C to stop watching.

## Step 8. Ship an update

You can update the app two ways.

### Change the code

Open `server.js` and change the greeting

```js
const greeting = process.env.GREETING || "Hello from version two!";
```

Then from the same folder

```bash
rumpty deploy
```

That's it. No flags this time because the folder already knows where to go.

Heads up. It uploads the folder exactly as it is right now. Including the changes you haven't committed. Including the `console.log("here 2")` you forgot to remove.

### Change an environment variable

Don't want to touch the code? Set a variable instead

```bash
rumpty deploy env set hello-rumpty GREETING="Shipped from the terminal"
```

This saves the variable and redeploys the app. Wait for it to finish and refresh your page.

Want to see your variables

```bash
rumpty deploy env ls hello-rumpty
```

The values are hidden by default. Add `--reveal` if you really want to see them. Maybe not during a screen share.

Got a whole `.env` file to load? Do this so the values never land in your shell history

```bash
rumpty deploy env set hello-rumpty --from-stdin < .env
```

## Step 9. Roll back

Let's say version two was a mistake. It happens. It happens a lot actually.

List your past runs

```bash
rumpty deploy runs hello-rumpty
```

Copy the ID of a run that worked. Then roll back to it

```bash
rumpty deploy rollback hello-rumpty --run <run-id> --yes --follow
```

Rollback doesn't rebuild anything. It reuses the image from that earlier run. So it's fast. Fast is what you want when something is on fire.

## Step 10. Check what changed before you deploy

This one is for people who like to know what they're shipping. Rare breed.

```bash
rumpty deploy diff
```

It compares your local folder with what's live right now and shows you the difference.

Want just the file names

```bash
rumpty deploy diff --name-only
```

Very handy before a Friday deploy. Not that you should be deploying on Friday.

## Step 11. Clean up

Done playing? Delete the app

```bash
rumpty deploy rm hello-rumpty
```

It asks you to confirm. Add `--yes` to skip that.

This deletes the app and everything about it. It can't be undone. So double check the name.

And yes please actually delete your test apps. Don't be the person with 14 `test-app-final-v3` deployments running for six months.

## When things go wrong

**`rumpty: command not found`**

Open a new terminal. On Windows reopen PowerShell.

**`choose a plan with --plan; there is no terminal to ask on`**

You're running in a script or CI and forgot the plan. Add `--plan` with your plan slug.

**Deploy stopped because of secrets**

The CLI found a file that looks like a secret. Add it to `.rumptyignore` or `.gitignore`. Put the real values in env vars with `rumpty deploy env set`.

**Deploy worked but the URL won't load**

Nine times out of ten it's the port. Your app has to listen on the same port you passed with `--port` and on `0.0.0.0`. Check `rumpty deploy logs hello-rumpty` to see what happened.

**Something timed out or you closed the terminal halfway**

Check what's still running in the background

```bash
rumpty ops ls
```

## That's it

You installed the CLI. Logged in. Picked a workspace. Deployed a folder. Updated it. Rolled it back. Deleted it.

All from one terminal window.

Every command here also works in a script or a CI pipeline. Which means the next person on your team doesn't have to guess which buttons you clicked.

Stuck on a flag? Every command explains itself

```bash
rumpty deploy --help
```

For everything else check the [Rumpty CLI docs](https://docs.rumptycloud.com/cli/introduction).
