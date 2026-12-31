// Caption lines whose changes wait for the voice: a line that follows a comma pause starts when the voice starts again. Writes vo/captions.json.
import fs from 'node:fs'; import {spawnSync} from 'node:child_process'; import {timeChunks} from '../lib/captions.js';
const V='public-chrome-extension/vo/', vo=JSON.parse(fs.readFileSync(V+'vo-timing.json')), out={}; let moved=0;
for(const [k,s] of Object.entries(vo)){ const log=spawnSync('ffmpeg',['-hide_banner','-i',V+k+'.wav','-af','silencedetect=noise=-38dB:d=0.12','-f','null','-'],{encoding:'utf8'}).stderr;
 const a=[...log.matchAll(/silence_start: (-?[\d.]+)/g)].map(m=>+m[1]), b=[...log.matchAll(/silence_end: ([\d.]+)/g)].map(m=>+m[1]);
 out[k]=s.text.flatMap((t,i)=>{const c=timeChunks(t,s.starts[i],s.lens[i]).map(x=>[...x]); for(let j=1;j<c.length;j++) if(/[,:?]$/.test(c[j-1][2])){const end=s.starts[i]+s.lens[i]-.3; const best=b.map((e,n)=>[a[n],e]).filter(([x,e])=>x>s.starts[i]+.3&&e<end).sort((p,q)=>Math.abs(p[1]-c[j][0])-Math.abs(q[1]-c[j][0]))[0]; if(best&&Math.abs(best[1]-c[j][0])<.8){c[j-1][1]=best[1]-.02; c[j][0]=best[1]; moved++;}} return c.map(([x,y,z])=>[+x.toFixed(3),+y.toFixed(3),z])}); }
// keep the product name "Chrome Web Store" on one line
const w=out.s12, wi=w.findIndex(c=>/Chrome Web$/.test(c[2])); if(wi<0) throw new Error('s12 caption changed'); w.splice(wi,2,[w[wi][0],10.18,'you can publish it on'],[10.2,11.5,"Google's Chrome Web Store"],[11.55,w[wi+1][1],"after it passes Google's review."]);
fs.writeFileSync(V+'captions.json',JSON.stringify(out,null,1)); console.log('lines moved to the voice:',moved); for(const k of Object.keys(out)) console.log(k,out[k].map(c=>c[0]+' '+c[2]).join(' | '));
