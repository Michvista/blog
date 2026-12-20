---
title: "What Is a CLI and Why Use the Rumpty CLI"
description: "A plain guide to what a CLI is, how to read a command, and the Rumpty CLI features that make deploys repeatable, scriptable and harder to mess up."
publishedDate: 2026-12-20
author: "Olumide Michelle"
authorType: "Person"
cover: "/journal/img/what-is-a-cli-social.jpg"
coverWidth: 1200
coverHeight: 630
card: "/journal/img/what-is-a-cli-card.webp"
hero: "/journal/img/what-is-a-cli-hero.webp"
coverAlt: "A cream command bar split into orange, green and yellow blocks with labelled pins on a blue Journal background"
tags:
  - "CLI"
  - "Automation"
  - "Deployment"
draft: false
---

Every few years someone says the command line is dead.

Then they hit a bug at 2am and the first thing they do is open a terminal.

The CLI never went anywhere. It just got quieter about it.

So let's talk about what a CLI actually is. Why people still use it. And what the Rumpty CLI does that makes it worth learning.

## What is a CLI

CLI means Command Line Interface.

It's a way to control a program by typing commands instead of clicking buttons.

That's it. That's the whole definition.

People mix up three words here so let's clear that up.

The **terminal** is the window you type in.

The **shell** is the program inside that window that reads what you typed. Bash. Zsh. PowerShell.

The **CLI** is the set of commands a specific tool gives you. `git` has one. `npm` has one. `rumpty` has one.

So when someone tells you to use the CLI they mean open a terminal and type the tool's commands.

## How to read a command

Commands look scary until you break them up. Here's a real one

```bash
rumpty deploy --plan deploy-tiny --port 3000 --yes
```

`rumpty` is the program.

`deploy` is what you want it to do.

`--plan deploy-tiny` is a flag with a value. Use this plan.

`--port 3000` is another flag. My app listens on port 3000.

`--yes` is a flag with no value. Don't ask me questions just go.

That's every command really. Program. Action. Flags.

A few more things you'll run into.

**Short names.** In the Rumpty CLI `ws` means `workspaces` and `lb` means `load-balancer`. Because typing is hard.

**The double dash.** In `rumpty exec my-vm -- uptime` everything after `--` is the command that runs on the VM. It tells the CLI to stop reading flags and pass the rest along.

**Help.** When you're lost type `--help`. Every command explains itself

```bash
rumpty deploy --help
```

Nobody remembers every flag. The people who look like they do are just good at `--help`.

## Why people still use the CLI

Dashboards are great. You can see everything. Click around. Explore.

But here's the thing. You never deploy just once.

You deploy on your laptop. Then in CI. Then your teammate needs to do it. Then you need to do it again in three weeks and you've forgotten everything.

A dashboard is great for looking at stuff. A CLI is great for doing the same thing the same way every time.

### It's a recipe you can share

"Go to settings then click the second tab then scroll down then click the blue button" is not a recipe. It's a hostage negotiation.

A command is a recipe. Paste it in Slack and your teammate gets the exact same result.

### It works in scripts and CI

No human is clicking buttons inside a CI pipeline. The CLI was built for that.

The Rumpty CLI gives you what a pipeline needs.

`RUMPTY_API_KEY` and `RUMPTY_WORKSPACE` handle login and workspace without a browser.

`--yes` skips the questions so your pipeline doesn't hang forever waiting for someone to type y.

`--json` on a deploy prints one clean result at the end that a script can read.

`--detach` starts a deploy and gives you your terminal back right away.

### It plays well with other tools

Most read commands can give you JSON

```bash
rumpty deploy ls -o json
```

Feed that into `jq` or a script or whatever you want. The output is built to be read by machines and not just people.

### It's fast

Stopping a VM in a dashboard means find the page. Find the VM. Click. Confirm.

In the terminal

```bash
rumpty vm stop my-vm
```

Done. Back to your coffee.

## The Rumpty CLI stops you from hurting yourself

Here's what I like most about the Rumpty CLI. It assumes you're going to make mistakes.

Because you are. We all are.

### It won't upload your secrets

Folder deploys refuse to upload files that look like secrets. `.env` files. `.pem` and `.key` files. SSH keys. An `.npmrc` with a token inside.

If it finds one it stops and tells you which file. Nothing leaves your machine.

So the `.env` you swore you'd add to `.gitignore` last month? The CLI has your back.

### You can preview before you do anything

Want to see what a deploy would upload without uploading it?

```bash
rumpty deploy --dry-run
```

Want to see what changed compared to what's live?

```bash
rumpty deploy diff
```

Syncing a folder to a bucket? Preview that too

```bash
rumpty sync ~/photos my-backups --dry-run
```

Look before you leap. The CLI makes the looking part easy.

### Dangerous commands ask first

Deleting things asks for confirmation. Deleting a VM makes you type the VM's name.

Annoying? A little. Less annoying than deleting the wrong VM.

### Database queries are read only

```bash
rumpty db query prod-db "SELECT count(*) FROM users"
```

The server refuses writes from this command. So no you cannot accidentally `DELETE FROM users` from your terminal on a Monday morning. You'll have to find another way to ruin your week.

### Rollback is one command

Bad deploy? Go back to a run that worked

```bash
rumpty deploy rollback hello-rumpty --run <run-id> --yes
```

It reuses the old image. No rebuild. No waiting.

## It's not just for deploys

Once you get the pattern you can drive most of RumptyCloud from the same terminal.

SSH into a VM without managing keys

```bash
rumpty ssh my-vm
```

Run one command on a VM

```bash
rumpty exec my-vm -- uptime
```

Reach a private database on a VM from your laptop

```bash
rumpty port-forward my-vm 5432:5432
```

Copy files to a VM

```bash
rumpty cp ./app.tar.gz my-vm:/tmp/
```

List your databases and buckets

```bash
rumpty db ls
rumpty bucket ls
```

Check your bill

```bash
rumpty billing
```

Same pattern every time. Pick the thing. Pick the action. Add flags.

## Your AI assistant can use it too

AI coding tools like Cursor and Claude Code can now manage infrastructure for you. They just need a safe way to talk to your account.

The Rumpty CLI sets that up in one line

```bash
rumpty mcp install cursor
```

It writes the config for your editor. When it connects you approve what the assistant is allowed to do in your browser.

We have a full guide on this in [How to Use Rumpty MCP](/blog/how-to-use-rumpty-mcp/).

## When the CLI is not the answer

I'm not going to pretend the terminal is perfect.

It's harder to discover things. A dashboard shows you what exists. A CLI expects you to know what to type.

It's easy to paste something destructive without reading it. We've all done it.

It's bad at visual stuff. Charts and metrics belong in a dashboard.

So here's the rule. Use the dashboard to look around. Use the CLI to do things you'll repeat or share.

RumptyCloud gives you both and they manage the same stuff. Use whichever one fits.

## Learn it in 20 minutes

Here's the fastest way to get comfortable.

Install it

```bash
curl -fsSL https://get.rumptycloud.com | sh
```

On Windows

```powershell
irm https://get.rumptycloud.com/install.ps1 | iex
```

Log in and pick your workspace

```bash
rumpty login
rumpty ws use acme
```

Swap `acme` for your workspace slug. Run `rumpty ws` to see yours.

Start with commands that only read things. They can't break anything

```bash
rumpty deploy ls
rumpty vm ls
rumpty db ls
```

Turn on tab completion so you stop typo-ing VM names

```bash
rumpty completion zsh > "${fpath[1]}/_rumpty"
```

That one is for zsh. Swap in `bash` or `fish` if that's what you use.

Then deploy something small. Our step by step guide walks you through it in [How to Deploy From Your Terminal With the Rumpty CLI](/blog/how-to-deploy-from-your-terminal-with-the-rumpty-cli/).

## Wrapping up

The CLI didn't need to beat the dashboard. It just needed to be better at the boring stuff. Repeating. Sharing. Automating.

The Rumpty CLI does that and it quietly saves you from yourself along the way.

So open a terminal. Type `rumpty --help`. Break something small. Roll it back.

That's how everybody learns.

Full docs are at [docs.rumptycloud.com/cli](https://docs.rumptycloud.com/cli/introduction).
