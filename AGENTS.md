# rollout

The launch videos, texture and guide behind everything Archee Studio ships.

We build the agents that build the machines that build the world, so that more people get to build and more places get the pump. Its part: make people stop and look at what we ship, without saying anything about it that isn't true.

## Where things are

| Path | Holds |
| --- | --- |
| `films/NAME` | one film. `shots.blood` is the list of cuts, `sound.blood` the score and effects, `main.blood` the words and the picture |
| `films/NAME/model`, `films/NAME/type` | what the video shows, and the fonts |
| `films/studio.ts` | puts a film into Bloodshot, builds it, draws the sheet, renders it |
| `films/bloodshot.txt` | the Bloodshot commit every film is made with |
| `texture/melt.blood` | the look every film shares. A film gets a copy when it is built |
| `guide` | [open](guide/open.md), [help](guide/help.md), [film](guide/film.md), [launch](guide/launch.md) |

## Around it

| Repository | How it connects |
| --- | --- |
| [gearbox](https://github.com/Archee-Studio/gearbox) | the product in the first video |
| [Bloodshot](https://github.com/anomalyco/bloodshot) | the studio. It is Anomaly's project, under the MIT licence; we fetch it and never change it |

## Make a film

1. Read [the film guide](guide/film.md).
2. Copy `films/gearbox` to `films/NAME` and change the namespace in its three files.
3. Change `shots.blood`, then run `just look NAME` and open `out/NAME/sheet.jpg`. Fix the weakest shot. Repeat until there isn't one.
4. Run `just render NAME`. It takes several minutes. Play it with sound before you call it done.

## Rules

- The product is the star. It is on screen by the second beat, and it is ours: say what it does, not what somebody got wrong.
- A film shows only what the product really does. Numbers come from its repository.
- A film arrives here on the day its product launches, not before.
- Red means something is wrong. It is used for nothing else.
- No real person's face or voice without their yes.
- No comments in code. The reason for something goes in `guide`.
- Commits and pull request titles read `type(scope): what changed`.
- Commits, pull requests and issues credit people only.

## Check

`just check` looks at the layout, the links and the text. It does not draw anything, so look at the sheet too. GitHub runs it after the merge, and before that only for a pull request from a fork, once one of us starts it.
