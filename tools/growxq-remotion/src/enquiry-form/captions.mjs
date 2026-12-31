// Caption lines whose changes wait for the voice: a line that follows a comma pause starts when the voice starts again. Writes vo/captions.json.
import fs from 'node:fs'; import {spawnSync} from 'node:child_process'; import {timeChunks} from '../lib/captions.js';
const V='public-enquiry-form/vo/', vo=JSON.parse(fs.readFileSync(V+'vo-timing.json')), out={}; let moved=0;
for(const [k,s] of Object.entries(vo)){ const log=spawnSync('ffmpeg',['-hide_banner','-i',V+k+'.wav','-af','silencedetect=noise=-38dB:d=0.12','-f','null','-'],{encoding:'utf8'}).stderr;
 const a=[...log.matchAll(/silence_start: (-?[\d.]+)/g)].map(m=>+m[1]), b=[...log.matchAll(/silence_end: ([\d.]+)/g)].map(m=>+m[1]);
 out[k]=s.text.flatMap((t,i)=>{const c=timeChunks(t,s.starts[i],s.lens[i]).map(x=>[...x]); for(let j=1;j<c.length;j++) if(/[,:?]$/.test(c[j-1][2])){const end=s.starts[i]+s.lens[i]-.3; const best=b.map((e,n)=>[a[n],e]).filter(([x,e])=>x>s.starts[i]+.3&&e<end).sort((p,q)=>Math.abs(p[1]-c[j][0])-Math.abs(q[1]-c[j][0]))[0]; if(best&&Math.abs(best[1]-c[j][0])<.8){c[j-1][1]=best[1]-.02; c[j][0]=best[1]; moved++;}} return c.map(([x,y,z])=>[+x.toFixed(3),+y.toFixed(3),z])}); }
// the comma after "In Lovable" is far from the estimate, so it is set from the measured pause
out.s5.splice(0,2,[0,1.93,'Step three. Click Deploy,'],[1.95,3.39,'then New deployment.']); out.s6[0][1]=2.546; out.s6[1][0]=2.566;
fs.writeFileSync(V+'captions.json',JSON.stringify(out,null,1)); for(const k of Object.keys(out)) console.log(k,out[k].map(c=>c[0]+' '+c[2]).join(' | '));