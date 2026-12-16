# Jetstream · Tilt Arcade starter

Turn this racing table into your own pinball machine. The arcade supplies the 3D engine, controls, artwork and sound. All you need to edit is [machine.json](machine.json).

## First play

1. Open [Creator Studio](https://tilt-arcade.com/?studio=1) and choose **Load Jetstream starter**. If you downloaded this project as a ZIP, extract it and select **Machine file** to open `machine.json`. You can test the machine as a guest.
2. Give the table a title and description, pick two colors and change a shot. For a first experiment, change `"spinner": [236, 490]` to `"spinner": [216, 490]`. This moves it 20 mm left.
3. Choose **Test play**. Try the launch, spinner and both ramps. Use **Back to arcade** to return to your design, then choose **Save JSON**. Keep the filename `machine.json`.

## Submit your table

1. Fork this repository or [create a public repository](https://github.com/new) and upload the three extracted files at the root. Replace the sample `machine.json` with your saved version. Keep the license and the original table credit.
2. Sign in to Creator Studio. Choose **Submit**, enter your repository URL and confirm you have permission to publish the design. Put your new claim code on a single line in a file named `.tilt-claim` at the root. This public proof expires after seven days. Never copy a parent’s code or put a password or access token in this file.
3. Commit both `machine.json` and `.tilt-claim`. Publish a stable GitHub release from that commit, mark it **Latest**, and match its tag to the file version. For version `1.0.0`, use `v1.0.0`. Drafts and prereleases are skipped.
4. To help the scanner find the release, add the GitHub topic `tilt-arcade-machine` and leave `discoverable` set to true. Check **Submit** for review status. The first release needs review before it can appear in the arcade.
5. For updates, increase the version and publish a new release. Keep existing tags unchanged. After successful verification, you can remove `.tilt-claim` from future releases.

## Tune the shots

Choose a base layout (0 space, 1 racing, 2 ocean, 3 city). Edit any of the optional `tuning` fields below or omit them to inherit that layout. Coordinates are whole millimetres from the upper left, with Y increasing toward the drain.

| Field | Values |
| --- | --- |
| bumpers | 3–5 triples of [x, y, radius], X 112–338, Y 180–365, radius 18–29 |
| spinner | [x, y], X 190–270, Y 470–525 |
| rampX | 110–135, mirrored across the playfield |
| rampOffset | −28 to 28, added to the left ramp Y and subtracted from the right |
| bankOffset | −28 to 34, shifts the target banks in opposite directions |

Keep room for a ball between bumpers and away from the core, kickouts, portals and moving ramp gates.

Set six world names and ten mission titles in play order. `missionOrder` selects a shot objective for each title. Use indices 0–8 exactly once and finish with 9. Jetstream starts with objective 1.

| Index | Objective |
| --- | --- |
| 0 | 5 bumper or slingshot hits |
| 1 | 2 ramps or spinner crossings |
| 2 | 6 targets or bumpers |
| 3 | 2 core hits or portals |
| 4 | 3 ramps or targets |
| 5 | 3 portals or spinner crossings |
| 6 | 8 bumpers or core hits |
| 7 | 3 core hits |
| 8 | 5 ramps, portals or targets |
| 9 | 12 major shots in 45 seconds |

Choose Easy, Medium, Advanced or Expert difficulty. Use plain text, six-digit hex colors and a three-part version. Keep the file within 32 KiB. Scripts, external URLs, ads, credentials, ownership fields and custom score values are unsupported.

## Credits

Keep the parent ID in `derivedFrom` when remixing an existing table. Retain the [MIT notice](LICENSE) for the sample manifest. Only submit work that you have permission to share and use commercially.

Built by [macsboost.com](https://macsboost.com) - Mac McAlpine
