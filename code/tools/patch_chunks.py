"""Put re-rendered frames into the chunks of an earlier run. python patch_chunks.py <old dir: cNN.mp4> <new dir: crFFFFF.mp4> <timeline.ts>
Old chunks are equal slices of the video (the plan step's rule: 20 machines). Every old chunk that overlaps a redone range is rebuilt
from the frames it has plus the new ones; untouched chunks are copied as they are. Result: <new dir>/cNN.mp4 only, every frame counted."""
import math, os, re, shutil, subprocess, sys
from pathlib import Path
old, new, tl = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
total = int(re.search(r'OLD_TOTAL = (\d+)', tl.read_text(encoding='utf-8')).group(1)); N = int(os.environ.get('OLD_CHUNKS', '20')); step = math.ceil(total / N)
probe = lambda f: [int(x) for x in subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=width,height,nb_read_packets', '-of', 'csv=p=0', str(f)], capture_output=True, text=True, check=True).stdout.strip().split(',')[:3]]
def tags(f):   # colour description must survive the re-encode, or the patched part shifts in colour
    q = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=pix_fmt,color_range,color_space,color_transfer,color_primaries', '-of', 'default=nw=1', str(f)], capture_output=True, text=True, check=True).stdout
    return dict(l.split('=', 1) for l in q.split())
R = {int(f.stem[2:]): (f, probe(f)[2]) for f in sorted(new.glob('cr*.mp4'))}; src = {s + k: (f, k) for s, (f, n) in R.items() for k in range(n)}; used = set(); left = 0
for k, a in enumerate(range(0, total, step)):
    b = min(total, a + step); o, out = old / f'c{k:02d}.mp4', new / f'c{k:02d}.mp4'; hit = [i for i in range(a, b) if i in src]
    if o.exists(): n = probe(o)[2]; assert n == b - a, f'{o}: {n} frames, expected {b - a}'
    if not hit: assert o.exists(), f'chunk {k:02d} ({a}-{b - 1}) is missing and was not redone'; shutil.copy(o, out); left += n; continue
    assert o.exists() or len(hit) == b - a, f'chunk {k:02d} is missing and only {len(hit)} of {b - a} frames were redone'
    # runs of consecutive frames from one file -> trim + concat
    runs = []
    for i in range(a, b):
        f, j = src.get(i, (o, i - a))
        if runs and runs[-1][0] == f and runs[-1][2] == j: runs[-1][2] += 1
        else: runs.append([f, j, j + 1])
    tg = tags(runs[0][0]); assert all(tags(f) == tg for f, _, _ in runs), 'colour tags differ between old and new frames'
    opt = [x for k, o_ in (('color_range', '-color_range'), ('color_space', '-colorspace'), ('color_transfer', '-color_trc'), ('color_primaries', '-color_primaries')) if tg.get(k, 'unknown') not in ('unknown', 'reserved') for x in (o_, tg[k])]
    cmd = ['ffmpeg', '-v', 'error', '-y'] + [x for f, _, _ in runs for x in ('-i', str(f))]
    g = ';'.join(f'[{i}:v]trim=start_frame={p}:end_frame={q},setpts=PTS-STARTPTS,format={tg["pix_fmt"]}[v{i}]' for i, (_, p, q) in enumerate(runs)) + ';' + ''.join(f'[v{i}]' for i in range(len(runs))) + f'concat=n={len(runs)}:v=1:a=0[o]'
    subprocess.run(cmd + ['-filter_complex', g, '-map', '[o]', '-r', '30', '-c:v', 'libx264', '-preset', 'medium', '-crf', '8', '-pix_fmt', tg['pix_fmt']] + opt + [str(out)], check=True)
    assert tags(out) == tg, (tags(out), tg)
    n = probe(out)[2]; assert n == b - a, f'{out}: {n} frames, expected {b - a}'; used |= set(hit); left += n; print(f'c{k:02d}: {len(hit)} of {b - a} frames replaced')
assert used == set(src) and left == total, (len(used), len(src), left, total)
for f, _ in R.values(): f.unlink()
print(f'{total} frames, {len(used)} redone')
