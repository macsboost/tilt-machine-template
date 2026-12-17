# My Arcade Game

A game for [Tilt Arcade](https://tilt-arcade.com).

**Play the latest build:** `https://tilt-arcade.com/p/OWNER/REPOSITORY` (replace with this repository's owner and name)

## Make it yours

1. Select **Use this template** on GitHub to create your own public repository.
2. Describe the game you want to an AI coding assistant, or edit `src/` yourself. `AGENTS.md` tells the assistant the rules.
3. Edit the name, description and colors in `tilt.json`, and replace `preview/cover.webp`.
4. Push to `main`. The release workflow packs the game and publishes a release. About a minute later the link above plays it.

Every push that changes the game publishes a new version. The link always plays the newest one, marked as an unreviewed build.

## Get a cabinet in the arcade

Open **Creator Studio** on [tilt-arcade.com](https://tilt-arcade.com), choose **Submit** and enter this repository. Follow the claim step shown there. After a review your game gets a cabinet in the hall, with scores and tickets.

## Rules in short

One web page in `src/`, everything bundled, no network access, under 50 MiB, drawn on one canvas. The full list is in `AGENTS.md`.
