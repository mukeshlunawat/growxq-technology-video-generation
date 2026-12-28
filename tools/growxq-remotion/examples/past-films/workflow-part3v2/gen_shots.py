# Builds shots.json from vo-timing.json so the screen scenes follow the voice. Take times are seconds of footage/<take>.mp4.
import json, os
D = os.path.dirname(os.path.abspath(__file__))
vo = json.load(open(os.path.join(D, '../../public-workflow-part3v2/vo/vo-timing.json')))
cfg = json.load(open(os.path.join(D, 'config.json')))
FULL = [60, 150, 1720]
TAB_L, TAB_R = [0, -60, 1000], [700, -60, 1000]
def end(n): return vo[f's{n}']['total'] + cfg['tail'][n - 1] + 0.7
def st(n): return vo[f's{n}']['starts'] + [end(n)]
def shot(a, b, f, t, views, mark=None, take='take', rate=1.3):
    d = round(b - a, 3)
    t = min(t, round(f + max(d, 0.1) * rate, 3))
    v = [[round(k * d, 3), x, y, w] for (k, x, y, w) in views]
    s = {'take': take, 'from': f, 'to': t, 'at': round(a, 3), 'dur': d, 'view': v}
    if mark: s['mark'] = mark
    return s
S = {}
s = st(3)
S['s3'] = [shot(-0.4, s[-1], 1.0, 32.0, [(0.0, *FULL)], take='takeb')]
s = st(4)
S['s4'] = [shot(-0.4, s[1], 43.5, 51.0, [(0.0, *TAB_L)], take='takeb'),
           shot(s[1], s[-1], 51.0, 64.0, [(0.0, *TAB_L), (0.55, *TAB_R)], [905, 68, 395, 200, 2.0], take='takeb')]
s = st(5)
S['s5'] = [
  shot(-0.4, s[1], 70.5, 74.2, [(0.0, *FULL)]),
  shot(s[1], s[2], 74.2, 90.0, [(0.0, *FULL), (0.12, 0, 40, 900)], [64, 404, 428, 44, 2.6]),
  shot(s[2], s[3], 90.5, 106.0, [(0.0, 560, 100, 820)], [760, 250, 400, 60, 0.6]),
  shot(s[3], s[-1], 107.5, 150.0, [(0.0, 520, 150, 880)], [780, 300, 390, 160, 1.0]),
]
s = st(6)
S['s6'] = [
  shot(-0.4, s[1], 2.0, 7.6, [(0.0, *FULL), (0.75, 560, 120, 820)], take='takec'),
  shot(s[1], s[2], 7.6, 17.5, [(0.0, 560, 120, 820)], [670, 140, 600, 270, 0.3], take='takec'),
  shot(s[2], s[3], 15.6, 18.0, [(0.0, 560, 120, 820)], [670, 140, 600, 270, 0.0], take='takec', rate=3),
  shot(s[3], s[-1], 16.0, 19.5, [(0.0, 560, 120, 820)], [670, 340, 600, 70, 0.2], take='takec', rate=3),
]
s = st(7)
S['s7'] = [
  shot(-0.4, s[1], 178.8, 190.0, [(0.0, *FULL), (0.3, 560, 230, 820)]),
  shot(s[1], s[2], 186.0, 192.0, [(0.0, 560, 230, 820)], [760, 380, 410, 320, 0.3]),
  shot(s[2], s[-1], 200.5, 208.5, [(0.0, *FULL), (0.3, 560, 470, 820)], [790, 770, 380, 70, 2.2], rate=2),
]
s = st(8)
S['s8'] = [
  shot(-0.4, s[1], 24.5, 31.8, [(0.0, *FULL), (0.85, 560, 120, 820)], take='takec', rate=2),
  shot(s[1], s[2], 31.6, 35.3, [(0.0, 560, 120, 820)], [670, 255, 600, 80, 0.2], take='takec'),
  shot(s[2], s[-1], 43.0, 49.8, [(0.0, *FULL), (0.4, 560, 120, 820)], [670, 255, 600, 80, 0.75], take='takec'),
]
s = st(9)
mid = s[1] + (s[2] - s[1]) * 0.36
mid2 = s[1] + (s[2] - s[1]) * 0.68
S['s9'] = [
  shot(-0.4, s[1], 247.6, 252.0, [(0.0, *FULL)]),
  shot(s[1], mid, 252.0, 262.0, [(0.0, *FULL)]),
  shot(mid, mid2, 275.0, 281.0, [(0.0, 470, 0, 1000)]),
  shot(mid2, s[2], 287.5, 296.0, [(0.0, 380, -60, 1000)], [915, 68, 390, 190, 0.4]),
  shot(s[2], s[-1], 305.0, 313.0, [(0.0, *FULL)], rate=2),
]
for k, lst in S.items():
    for sh in lst:
        if sh['at'] < 0: sh['dur'] = round(sh['dur'] + sh['at'], 3); sh['at'] = 0.0
json.dump(S, open(os.path.join(D, 'shots.json'), 'w'), indent=1)
for k, lst in S.items(): print(k, [(x['at'], x['dur'], round((x['to'] - x['from']) / x['dur'], 2)) for x in lst])
