# Make a launch video

Somebody who has never heard of us should finish it knowing what the product is, what it does for them, and where to get it.

## The five parts

| Part | Beats | What happens |
| --- | --- | --- |
| Hook | 4 | one line, and the best picture we have |
| Product | 8 to 12 | somebody asks for something and gets it, on the real screen |
| Range | 16 to 24 | five to eight real results, a new one on every beat |
| Drop | 8 | the music stops, then the most impressive result of all |
| Name | 8 | the name, one line, and the address |

- 20 to 40 seconds.
- Say what it does, not how it was made and not what went wrong on the way. Those belong in the README.
- We made it, so say so. "Our agent designed this", never "an agent was asked to check this".
- At most six words on the screen, always in the same corner.
- If the picture says it, delete the line.
- A product with a screen shows the screen. A tool shows its output. A machine shows itself.

## The pace

- The music comes first. Pick the tempo, put every cut on a beat, then draw. At 150 beats a minute and 60 frames a second, a beat is exactly 24 frames.
- A new shot on every beat, or on every half beat while it builds.
- One silence, just before the best thing.
- Every cut has a sound, and it is the sound of that thing: steel for steel, a tick for a check.

## The picture

- Every shot is good enough to be the poster. Stop anywhere. If the frame is dull, cut it.
- One colour for each shot. Purple, blue, green and orange carry the product. Red is kept for faults.
- When cuts come faster than three a second, stay in neighbouring colours and leave out the white flash. Fast changes between bright colours can make people ill.
- Words need a quiet corner. The texture darkens the lower left for them; check that they can be read in every shot.
- Aim the camera at the part the words are about.

## The texture

`texture/melt.blood` draws the sky, the dots and the melting edge. A film adds it once and draws it once for each frame:

```blood
let melt = bloodshot.melt.add_melt(mut shaders)?
bloodshot.melt.Melt { ink: 0.0, seed: 1.3 }.draw(melt, mut stage, time_s)
```

| Setting | What it does |
| --- | --- |
| `ink` | the colour: 0 purple, 1 blue, 2 green, 3 orange, 4 red |
| `seed`, `zoom` | which piece of sky, and how close |
| `gone`, `solid` | where the picture has melted away, and where it is whole, from 0 on the left to 1 on the right |
| `cell` | the size of a dot |
| `shade` | how dark the corner under the words is |
| `flash` | how white a cut is |

It is written for Metal, so films render on a Mac.

## The first one

The gearbox is ours. Archee, our agent, designed it, and every number in the video comes from [its repository](https://github.com/Archee-Studio/gearbox): 126 parts, 166 passing checks, and bearings worked out to last 20,000 hours. The lines of text are from its [plan](https://github.com/Archee-Studio/gearbox/blob/main/design/plan.arcl), without the words `export seal` in front. It has been worked out on paper and not built yet, so the video says "on paper".
