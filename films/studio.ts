import { $ } from "bun";
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
const pin = (await Bun.file(join(root, "films/bloodshot.txt")).text()).trim();
const studio = process.env.BLOODSHOT ?? join(root, "out/bloodshot");
const [verb = "", film = ""] = process.argv.slice(2);
const source = join(root, "films", film);
const out = join(root, "out", film);
const frame = (n: number) => `f${n}`;

function stop(reason: string): never {
  console.error(reason);
  process.exit(1);
}

async function setup() {
  if (process.platform !== "darwin") stop("The texture is written for Metal, so films render on a Mac only.");
  if (!existsSync(studio)) await $`git clone --filter=blob:none https://github.com/anomalyco/bloodshot.git ${studio}`;
  await $`git -C ${studio} checkout --quiet ${pin}`;
  await $`${join(studio, "scripts/bloodshot")} setup`.cwd(studio);
}

async function build() {
  if (!existsSync(join(source, "main.blood"))) stop(`There is no film called "${film}". Films: ${films().join(", ")}`);
  if (!existsSync(join(studio, "scripts/bloodshot"))) stop("Run `just setup` first.");
  const stage = join(studio, "src/examples/studies/rollout");
  const files = join(studio, "target/files", film);
  rmSync(stage, { recursive: true, force: true });
  mkdirSync(stage, { recursive: true });
  mkdirSync(files, { recursive: true });
  mkdirSync(out, { recursive: true });
  for (const name of readdirSync(source).filter((name) => name.endsWith(".blood"))) cpSync(join(source, name), join(stage, name));
  cpSync(join(root, "texture/melt.blood"), join(stage, "melt.blood"));
  if (existsSync(join(source, "type"))) cpSync(join(source, "type"), files, { recursive: true });
  for (const name of existsSync(join(source, "model")) ? readdirSync(join(source, "model")) : []) {
    await $`tar -xf ${join(source, "model", name)} -C ${files}`;
  }
  await $`${join(studio, "scripts/bloodshot")} build rollout`.cwd(studio);
}

const run = (args: string[], spp: number) =>
  $`${join(studio, "target/rollout")} ${args}`.cwd(studio).env({ ...process.env, BLOODSHOT_SPP: String(spp) }).quiet();

async function length() {
  const report = await run(["--lint", "--json"], 1).nothrow();
  const frames = Number(/"frames":(\d+)/.exec(report.stdout.toString())?.[1]);
  return frames || stop(report.stderr.toString());
}

async function look() {
  await build();
  const picks = Array.from({ length: Math.ceil((await length()) / 24) }, (_, beat) => beat * 24 + 12);
  const stills = join(out, "stills");
  rmSync(stills, { recursive: true, force: true });
  await run(["--size", "960x540", "--scale", "1", "--stills", stills, "--at", picks.map(frame).join(","), "--json"], 8);
  const list = join(stills, "list.txt");
  await Bun.write(list, picks.map((n) => `file 'f${n}.png'`).join("\n"));
  await $`ffmpeg -v error -y -f concat -i ${list} -vf scale=480:-2,tile=8x${Math.ceil(picks.length / 8)} -frames:v 1 ${join(out, "sheet.jpg")}`;
  console.log(join(out, "sheet.jpg"));
}

async function render() {
  await build();
  const frames = await length();
  const parts = 4;
  const cuts = Array.from({ length: parts + 1 }, (_, i) => Math.round((frames * i) / parts));
  const pieces = cuts.slice(1).map((end, i) => ({ from: cuts[i] ?? 0, end, path: join(out, `piece-${i}.mp4`) }));
  await Promise.all(pieces.map(({ from, end, path }) =>
    run(["-o", path, "--backend", "ffmpeg", "--crf", "17", "--no-verify", "--no-audio", "--from", frame(from), "--to", frame(end)], 8)));
  const list = join(out, "pieces.txt");
  await Bun.write(list, pieces.map(({ path }) => `file '${path}'`).join("\n"));
  const sound = join(studio, "target/files", film, "sound.wav");
  const movie = join(out, `${film}.mp4`);
  await $`ffmpeg -v error -y -f concat -safe 0 -i ${list} -i ${sound} -map 0:v -map 1:a -c:v libx264 -crf 21 -maxrate 45M -bufsize 60M -pix_fmt yuv420p -c:a aac -b:a 256k -shortest -movflags +faststart ${movie}`;
  console.log(movie);
}

const films = () => readdirSync(join(root, "films")).filter((name) => existsSync(join(root, "films", name, "main.blood")));
const verbs: Record<string, () => Promise<void>> = { setup, look, render };
await (verbs[verb] ?? (async () => stop("Say setup, look FILM or render FILM.")))();
