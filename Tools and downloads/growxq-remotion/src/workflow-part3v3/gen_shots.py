# Part 3 v3: fit the voice to the slow recording.
# 1. Each scene's voice is brought to about 160 wpm (atempo) if it came out faster than 165 wpm.
# 2. For every screen sentence, the footage between its mark and the next mark is played at up to RMAX speed;
#    where the footage needs more time than the sentence, silence is added after that sentence.
# 3. Writes public-workflow-part3v3/vo/sN.wav + vo-timing.json and shots.json (camera follows the cursor).
# Inputs: vo-raw/ (sN.wav + vo-timing.json from make-vo), footage/take.marks.json, footage/take.cursor.json
import json, os, subprocess, re
D = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(D, '../../public-workflow-part3v3')
RAW = os.path.join(PUB, 'vo-raw')
RMAX0, RMIN = 1.8, 0.6
RMAXS = {18: 2.4, 19: 3.6, 15: 2.2}
SCREEN = {n: (3 if n == 4 else 0) for n in [3, 4] + list(range(5, 23))}  # scene -> first sentence on screen
cfg = json.load(open(os.path.join(D, 'config.base.json')))
raw = json.load(open(os.path.join(RAW, 'vo-timing.json')))
marks = json.load(open(os.path.join(PUB, 'footage/take.marks.json')))
M = {m['name']: m['t'] for m in marks}
mt = sorted(m['t'] for m in marks)
ev = json.load(open(os.path.join(PUB, 'footage/take.cursor.json')))['events']

def nxt(t):
    for x in mt:
        if x > t + 1e-6: return x
    return mt[-1]

def sh(cmd): subprocess.run(cmd, check=True, capture_output=True)
def dur(f): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)

WIN_AR = 788 / 1560
def view_for(f, t):
    pts = [(e['x'], e['y']) for e in ev if f - 0.3 <= e['t'] <= t + 0.3]
    if not pts: return [0, 0, 1920]
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    bw, bh = max(xs) - min(xs), max(ys) - min(ys)
    w = max(bw + 520, (bh + 360) / WIN_AR, 1180)
    w = min(w, 1920)
    h = w * WIN_AR
    cx, cy = (max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2
    x = min(max(cx - w / 2, 0), 1920 - w)
    y = min(max(cy - h / 2, 0), 1080 - h)
    return [round(x), round(y), round(w)]

out_vo, shots = {}, {}
os.makedirs(os.path.join(PUB, 'vo'), exist_ok=True)
tmp = os.path.join(PUB, 'vo-tmp'); os.makedirs(tmp, exist_ok=True)
prev_view = [0, 0, 1920]
for n in range(1, 25):
    key = f's{n}'; v = raw[key]
    src = os.path.join(RAW, f'{key}.wav')
    words = sum(len(x.split()) for x in v['text'])
    wpm = words / (sum(v['lens']) / 60)
    tempo = round(160 / wpm, 3) if wpm > 165 else 1.0
    if tempo != 1.0:
        sh(['ffmpeg', '-y', '-i', src, '-filter:a', f'atempo={tempo}', os.path.join(tmp, f'{key}-t.wav')])
        src = os.path.join(tmp, f'{key}-t.wav')
    starts = [s / tempo for s in v['starts']]; lens = [l / tempo for l in v['lens']]; total = dur(src)
    K = len(starts)
    tail = cfg['tail'][n - 1]
    if n not in SCREEN:
        sh(['cp', src, os.path.join(PUB, 'vo', f'{key}.wav')])
        out_vo[key] = {**v, 'starts': [round(s, 3) for s in starts], 'lens': [round(l, 3) for l in lens], 'total': round(total, 3)}
        print(key, 'graphic', round(total, 1), 'tempo', tempo); continue
    k0 = SCREEN[n]
    RMAX = RMAXS.get(n, RMAX0)
    pads = [0.0] * K
    sl = []
    tk = None
    for k in range(k0, K):
        m = M[f'{key}.{k + 1}']
        e = nxt(m)
        vseg = (starts[k + 1] - starts[k]) if k < K - 1 else (lens[k] + tail)
        if tk is None or tk < m: tk = m
        F = max(e - tk, 0.05)
        Dk = max(vseg, F / RMAX)
        rate = min(max(F / Dk, RMIN), RMAX)
        pads[k] = round(Dk - vseg, 3)
        sl.append((k, tk, tk + rate * Dk, Dk))
        tk = tk + rate * Dk
    # rebuild audio with pads after each sentence
    parts = []
    for k in range(K):
        a = starts[k]; b = starts[k + 1] if k < K - 1 else total
        seg = os.path.join(tmp, f'{key}-{k}.wav')
        sh(['ffmpeg', '-y', '-i', src, '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-ar', '44100', '-ac', '1', seg]); parts.append(seg)
        if pads[k] > 0.01:
            sil = os.path.join(tmp, f'{key}-{k}-s.wav')
            sh(['ffmpeg', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', f'{pads[k]:.3f}', sil]); parts.append(sil)
    lst = os.path.join(tmp, f'{key}.txt'); open(lst, 'w').write(''.join(f"file '{p}'\n" for p in parts))
    dst = os.path.join(PUB, 'vo', f'{key}.wav')
    sh(['ffmpeg', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-ar', '44100', '-ac', '1', dst])
    nst = []; acc = 0.0
    for k in range(K):
        nst.append(round(starts[k] + acc, 3)); acc += pads[k]
    # the last pad sits after the voice: keep it in the tail rather than in total
    last_pad = pads[K - 1]
    out_vo[key] = {**v, 'starts': nst, 'lens': [round(l, 3) for l in lens], 'total': round(dur(dst) - last_pad, 3)}
    if last_pad > 0: cfg['tail'][n - 1] = round(tail + last_pad, 3)
    # shots in scene time (0 = voice start)
    S = []
    for (k, f, t, Dk) in sl:
        at = 0.0 if k == k0 and n != 4 else nst[k] - (0.4 if n == 4 and k == k0 else 0)
        d = Dk if not (k == k0 and n != 4) else Dk + nst[k]
        vw = view_for(f, t)
        tr = min(0.8, d * 0.3)
        S.append({'take': 'take', 'from': round(f, 3), 'to': round(t, 3), 'at': round(at, 3), 'dur': round(d, 3), 'view': [[0, *prev_view], [round(tr, 3), *vw]] if vw != prev_view else [[0, *vw]]})
        prev_view = vw
    shots[key] = S
    print(key, 'tempo', tempo, 'pads', [p for p in pads if p], 'rates', [round((t - f) / Dk, 2) for (_, f, t, Dk) in sl])
json.dump(out_vo, open(os.path.join(PUB, 'vo', 'vo-timing.json'), 'w'), indent=1)
json.dump(shots, open(os.path.join(D, 'shots.json'), 'w'), indent=1)
json.dump(cfg, open(os.path.join(D, 'config.json'), 'w'), indent=1)
tot = sum(out_vo[k]['total'] + cfg['tail'][i] + cfg['pre'][i] for i, k in enumerate(out_vo))
print('film length', round(tot, 1), 's =', round(tot / 60, 2), 'min')
