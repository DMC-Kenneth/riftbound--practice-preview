(()=>{
/* ===== Arcane Royal 背景音樂＋音效 =====
   背景音樂：CC0 真管弦樂（主頁 A Legend Will Rise / CodeManu；
   對戰 Determined Pursuit / Emma_MA，授權見 audio-credits.txt），
   base64 嵌入 music-data.js，第一次撳掣先 lazy load＋decode，唔阻塞開局。
   音效：CC0 真樣本（Kenney 音效包，見 audio-credits.txt），base64 嵌入
   sfx-data.js，lazy load＋decode；未載入好之前用分層合成墊底。唔用官方音軌。
   用戶第一次撳掣先啟動（跟手機 autoplay 規則），可調音量或靜音。 */
const AU_BASE=((document.currentScript&&document.currentScript.src)||"").replace(/audio\.js.*$/,"");
let auCtx=null,auMaster=null,auMusic=null,auSfx=null,auVerb=null,auNoiseBuf=null;
let auMusicVol=0.35,auSfxVol=0.55;
try{const saved=JSON.parse(localStorage.getItem("arcane-royal:audio:v2")||"null");
 if(saved&&isFinite(saved.music)&&isFinite(saved.sfx)){auMusicVol=Math.min(1,Math.max(0,saved.music));auSfxVol=Math.min(1,Math.max(0,saved.sfx))}
 else{const old=localStorage.getItem("arcane-royal:audio:v1");if(old==="0"){auMusicVol=0;auSfxVol=0}else if(old==="2"){auMusicVol=0.7;auSfxVol=0.9}}}catch(e){}
let auVerbGain=null,auMusicFilter=null,auBattleMode=false,auMusicLoading=false,auSfxLoading=false,auDuckMul=1,auDuckTimer=null;const auTracks={},auSfxBuf={},auSfxLast={},auSfxActive={};
function auApply(){if(!auCtx)return;const t=auCtx.currentTime;
 if(auMusic)auMusic.gain.setTargetAtTime(auMusicVol*0.55*auDuckMul,t,.03);
 if(auSfx)auSfx.gain.setTargetAtTime(auSfxVol*0.9,t,.03);
 if(auVerbGain)auVerbGain.gain.setTargetAtTime(0.32*Math.max(auMusicVol,auSfxVol),t,.03)}
function auSave(){try{localStorage.setItem("arcane-royal:audio:v2",JSON.stringify({music:auMusicVol,sfx:auSfxVol}))}catch(e){}}
function auInit(){
 if(auCtx){if(auCtx.state!=="running"&&!document.hidden)auCtx.resume().catch(()=>{});auLoadMusic();auLoadSfx();return true}
 /* iOS Safari：AudioContext 必須喺 user gesture 內建立兼 resume，
    再播一格靜音 buffer 解鎖，之後 lazy decode 完先播都唔會被擋。 */
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
  auCtx=new AC();
  auMaster=auCtx.createGain();auMaster.gain.value=0.8;
  const comp=auCtx.createDynamicsCompressor();
  comp.threshold.value=-18;comp.knee.value=24;comp.ratio.value=5;
  comp.attack.value=0.004;comp.release.value=0.24;
  auMaster.connect(comp);comp.connect(auCtx.destination);
  /* 音樂總線：輕微 lowpass 讓位俾音效，唔搶高頻 */
  auMusic=auCtx.createGain();auMusic.gain.value=auMusicVol*0.55;
  auMusicFilter=auCtx.createBiquadFilter();auMusicFilter.type="lowpass";auMusicFilter.frequency.value=5600;auMusicFilter.Q.value=0.4;
  auMusic.connect(auMusicFilter);auMusicFilter.connect(auMaster);
  auSfx=auCtx.createGain();auSfx.gain.value=auSfxVol*0.9;auSfx.connect(auMaster);
  /* 生成式混響：1.9 秒、尾巴 lowpass 去沙聲 */
  auVerb=auCtx.createConvolver();
  const len=Math.floor(auCtx.sampleRate*1.9),imp=auCtx.createBuffer(2,len,auCtx.sampleRate);
  for(let ch=0;ch<2;ch++){const d=imp.getChannelData(ch);let lp=0;
   for(let i=0;i<len;i++){const w=Math.random()*2-1;lp+=0.32*(w-lp);
    d[i]=lp*Math.pow(1-i/len,2.4)*1.6}}
  auVerb.buffer=imp;
  const vLp=auCtx.createBiquadFilter();vLp.type="lowpass";vLp.frequency.value=3800;
  auVerbGain=auCtx.createGain();auVerbGain.gain.value=0.32*Math.max(auMusicVol,auSfxVol);
  auVerb.connect(vLp);vLp.connect(auVerbGain);auVerbGain.connect(auMaster);
  auNoiseBuf=auCtx.createBuffer(1,auCtx.sampleRate,auCtx.sampleRate);
  const nd=auNoiseBuf.getChannelData(0);let lp2=0;
  for(let i=0;i<nd.length;i++){const w=Math.random()*2-1;lp2+=0.55*(w-lp2);nd[i]=lp2*1.4}
  try{const b=auCtx.createBuffer(1,1,auCtx.sampleRate),s=auCtx.createBufferSource();
   s.buffer=b;s.connect(auCtx.destination);s.start(0)}catch(e){}
  if(auCtx.state!=="running")auCtx.resume().catch(()=>{});
  auLoadMusic();auLoadSfx();
  return true;
 }catch(e){return false}}
/* 重要音效（征服／勝利等）播嗰陣音樂輕微 ducking 讓位，之後回復 */
function auDuck(mul,ms){if(!auCtx||auMusicVol===0)return;
 auDuckMul=mul;auApply();clearTimeout(auDuckTimer);
 auDuckTimer=setTimeout(()=>{auDuckMul=1;auApply()},ms)}
function auWet(node,wet){if(!(wet>0))return;const g=auCtx.createGain();g.gain.value=wet;node.connect(g);g.connect(auVerb)}
function auSend(node,wet){node.connect(auSfx);auWet(node,wet)}
/* 基本音：柔和 attack，唔好有 click */
function auTone(freq,t0,dur,type,vol,slideTo,dest,wet){
 const o=auCtx.createOscillator(),g=auCtx.createGain();
 o.type=type||"sine";o.frequency.setValueAtTime(freq,t0);
 if(slideTo)o.frequency.exponentialRampToValueAtTime(Math.max(20,slideTo),t0+dur);
 g.gain.setValueAtTime(0,t0);
 g.gain.linearRampToValueAtTime(vol,t0+Math.min(0.015,dur*0.25));
 g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
 o.connect(g);
 if(dest){g.connect(dest);auWet(g,wet||0)}else auSend(g,wet||0);
 o.start(t0);o.stop(t0+dur+0.05)}
/* 鋼琴／撥弦：多諧波衰減，高次諧波衰減得快啲，似真弦 */
function auPluck(freq,t0,vol,dest,wet,dur){
 dur=dur||1.1;
 const parts=[[1,1,1],[2,0.42,0.55],[3,0.16,0.32],[4,0.06,0.2],[5.02,0.025,0.12]];
 for(const[m,a,dk]of parts){
  const o=auCtx.createOscillator(),g=auCtx.createGain();
  o.type="sine";o.frequency.value=freq*m;
  const d=dur*dk;
  g.gain.setValueAtTime(0,t0);
  g.gain.linearRampToValueAtTime(vol*a,t0+0.004);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+d);
  o.connect(g);
  if(dest){g.connect(dest);auWet(g,wet||0)}else auSend(g,wet||0);
  o.start(t0);o.stop(t0+d+0.05)}}
/* 弦樂墊一音（音效 conquer/victory 用）：三把 detune sawtooth 經 lowpass＋vibrato */
function auPad(freq,t0,dur,vol,cutoff,dest){
 const f=auCtx.createBiquadFilter();f.type="lowpass";f.frequency.value=cutoff;f.Q.value=0.5;
 const g=auCtx.createGain();
 g.gain.setValueAtTime(0,t0);
 g.gain.linearRampToValueAtTime(vol,t0+Math.min(0.9,dur*0.35));
 g.gain.setValueAtTime(vol,t0+Math.max(0.9,dur-0.7));
 g.gain.linearRampToValueAtTime(0,t0+dur+0.25);
 f.connect(g);g.connect(dest||auMusic);auWet(g,0.5);
 const lfo=auCtx.createOscillator(),lg=auCtx.createGain();
 lfo.frequency.value=4.6+Math.random()*0.7;lg.gain.value=3.2;
 lfo.connect(lg);lfo.start(t0);lfo.stop(t0+dur+0.3);
 for(const det of[-7,0,7]){
  const o=auCtx.createOscillator();o.type="sawtooth";o.frequency.value=freq;o.detune.value=det;
  lg.connect(o.detune);o.connect(f);o.start(t0);o.stop(t0+dur+0.3)}}
function auNoise(t0,dur,vol,filterFreq,type,wet,dest,slideTo){
 const src=auCtx.createBufferSource();src.buffer=auNoiseBuf;src.loop=true;
 src.playbackRate.value=0.9+Math.random()*0.2;
 const f=auCtx.createBiquadFilter();f.type=type||"bandpass";
 f.frequency.setValueAtTime(filterFreq,t0);
 if(slideTo)f.frequency.exponentialRampToValueAtTime(Math.max(60,slideTo),t0+dur);
 f.Q.value=0.9;
 const g=auCtx.createGain();
 g.gain.setValueAtTime(0,t0);
 g.gain.linearRampToValueAtTime(vol,t0+Math.min(0.02,dur*0.3));
 g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
 src.connect(f);f.connect(g);
 if(dest){g.connect(dest);auWet(g,wet||0)}else auSend(g,wet||0);
 src.start(t0);src.stop(t0+dur+0.05)}
/* 背景音樂：lazy load music-data.js，decode 後兩首同時 loop，用 gain crossfade 分主頁／對戰 */
function auB64Bytes(b64){const bin=atob(b64.replace(/\s/g,"")),bytes=new Uint8Array(bin.length);
 for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return bytes.buffer}
function auDecode(buf){return new Promise((res,rej)=>{
 try{const r=auCtx.decodeAudioData(buf,res,rej);if(r&&r.catch)r.catch(rej)}catch(e){rej(e)}})}
function auStartTrack(name,buffer){
 if(auTracks[name])return;
 const src=auCtx.createBufferSource();src.buffer=buffer;src.loop=true;
 const g=auCtx.createGain();g.gain.value=0;
 src.connect(g);g.connect(auMusic);src.start();
 auTracks[name]={src,gain:g};auCrossfade(true)}
function auCrossfade(fast){
 if(!auCtx)return;const t=auCtx.currentTime,tau=fast?0.5:1.1;
 if(auTracks.menu)auTracks.menu.gain.gain.setTargetAtTime(auBattleMode?0:0.95,t,tau);
 if(auTracks.battle)auTracks.battle.gain.gain.setTargetAtTime(auBattleMode?0.9:0,t,tau);
 if(auMusicFilter)auMusicFilter.frequency.setTargetAtTime(auBattleMode?9500:5600,t,tau)}
function auLoadMusic(){
 if(!auCtx||auMusicLoading||auMusicVol===0)return;
 if(window.royalMusicData){auDecodeMusic();return}
 auMusicLoading=true;
 const sc=document.createElement("script");
 sc.src=AU_BASE+"music-data.js?rev=mus1";sc.async=true;
 sc.onload=()=>{auMusicLoading=false;auDecodeMusic()};
 sc.onerror=()=>{auMusicLoading=false};
 document.head.appendChild(sc)}
function auDecodeMusic(){
 const data=window.royalMusicData;if(!data||!auCtx)return;
 for(const name of["menu","battle"]){
  if(auTracks[name]||!data[name])continue;
  auDecode(auB64Bytes(data[name])).then(buf=>auStartTrack(name,buf)).catch(()=>{})}}
/* 音效樣本：lazy load sfx-data.js，逐個 decode；播唔到就用合成墊底 */
function auLoadSfx(){
 if(!auCtx||auSfxLoading||auSfxVol===0)return;
 if(window.royalSfxData){auDecodeSfx();return}
 auSfxLoading=true;
 const sc=document.createElement("script");
 sc.src=AU_BASE+"sfx-data.js?rev=sfx1";sc.async=true;
 sc.onload=()=>{auSfxLoading=false;auDecodeSfx()};
 sc.onerror=()=>{auSfxLoading=false};
 document.head.appendChild(sc)}
function auDecodeSfx(){
 const data=window.royalSfxData;if(!data||!auCtx)return;
 for(const name of Object.keys(data)){
  if(auSfxBuf[name])continue;
  auSfxBuf[name]=[];
  data[name].forEach((layer,i)=>{
   auDecode(auB64Bytes(layer[0])).then(buf=>{auSfxBuf[name][i]={buf,gain:layer[1],delay:layer[2],rate:layer[3],wet:layer[4]}}).catch(()=>{})})}}
function auPlaySample(name){
 const layers=auSfxBuf[name];
 if(!layers||!layers.length||layers.some(l=>!l))return false;
 const now=auCtx.currentTime,minGap=name==="click"?0.035:0.05;
 if(auSfxLast[name]&&now-auSfxLast[name]<minGap)return true; /* 限流：太密就跳過，唔疊爆 */
 auSfxLast[name]=now;
 const active=auSfxActive[name]||(auSfxActive[name]=[]);
 while(active.length>=3){try{active.shift().stop()}catch(e){}} /* 同類最多3把聲，截斷最舊 */
 for(const l of layers){
  const src=auCtx.createBufferSource();src.buffer=l.buf;src.playbackRate.value=l.rate||1;
  const g=auCtx.createGain();g.gain.value=l.gain;
  src.connect(g);auSend(g,l.wet||0);
  active.push(src);
  src.onended=()=>{const i=active.indexOf(src);if(i>=0)active.splice(i,1)};
  src.start(now+0.005+(l.delay||0))}
 return true}
/* 音效：分層合成，音高跟 D 小調（D F G A C） */
function sfx(name){
 if(auSfxVol===0||!auCtx||auCtx.state!=="running")return;
 if(name==="conquer"||name==="hold")auDuck(0.55,1400);
 else if(name==="victory"||name==="defeat")auDuck(0.45,2200);
 try{if(auPlaySample(name))return}catch(e){}
 sfxSynth(name)}
function sfxSynth(name){
 const t=auCtx.currentTime+0.01;
 try{
  if(name==="click"){auPluck(1174.66,t,0.045,null,0.18,0.28);
   auNoise(t,0.025,0.012,3400,"highpass",0)}
  else if(name==="draw"){auNoise(t,0.16,0.05,1500,"bandpass",0.1,null,2600);
   auPluck(587.33,t+0.03,0.03,null,0.25,0.5)}
  else if(name==="focus"){auPluck(440,t,0.055,null,0.4,0.9);
   auPluck(659.25,t+0.09,0.05,null,0.45,1.0)}
  else if(name==="rune"){auNoise(t,0.14,0.04,1700,"bandpass",0.18,null,900);
   auTone(349.23,t,0.22,"sine",0.07,174.61,null,0.22);
   auPluck(698.46,t+0.02,0.028,null,0.3,0.5)}
  else if(name==="recycle"){auPluck(880,t,0.04,null,0.4,0.8);
   auPluck(587.33,t+0.1,0.04,null,0.4,0.9);
   auNoise(t,0.2,0.03,1000,"bandpass",0.25,null,600)}
  else if(name==="gold"||name==="goldGain"){
   [1174.66,1567.98,1760].forEach((f,i)=>auPluck(f,t+i*0.05,0.038,null,0.42,0.85));
   if(name==="gold")auPluck(587.33,t+0.16,0.032,null,0.4,0.8)}
  else if(name==="summon"){auNoise(t,0.42,0.055,480,"bandpass",0.35,null,1100);
   [293.66,440,587.33].forEach((fr,i)=>auPluck(fr,t+i*0.06,0.06,null,0.5,1.3));
   auTone(73.42,t,0.65,"sine",0.13,110,null,0.28);
   auNoise(t+0.16,0.3,0.02,4200,"highpass",0.4)}
  else if(name==="spell"){auNoise(t,0.4,0.06,2100,"bandpass",0.45,null,5200);
   auPluck(880,t+0.05,0.045,null,0.55,1.1);
   auPluck(1318.51,t+0.16,0.035,null,0.55,1.0);
   auTone(220,t,0.4,"sine",0.05,440,null,0.4)}
  else if(name==="gear"){auNoise(t,0.05,0.05,2800,"highpass",0.15);
   auTone(523.25,t,0.14,"triangle",0.05,392,null,0.25);
   auPluck(783.99,t+0.08,0.05,null,0.4,0.9)}
  else if(name==="whoosh"){auNoise(t,0.36,0.075,700,"bandpass",0.25,null,2400);
   auTone(196,t,0.32,"sine",0.04,98,null,0.18)}
  else if(name==="hit"){auTone(130,t,0.24,"sine",0.26,42,null,0.2);
   auNoise(t,0.14,0.11,650,"lowpass",0.15);
   auNoise(t,0.05,0.05,3000,"highpass",0.2);
   auTone(293.66,t,0.3,"triangle",0.045,146.83,null,0.35)}
  else if(name==="death"){auPluck(440,t,0.055,null,0.6,1.4);
   auPluck(349.23,t+0.14,0.05,null,0.6,1.5);
   auNoise(t,0.55,0.045,380,"lowpass",0.45,null,160);
   auTone(98,t+0.05,0.8,"sine",0.11,49,null,0.45)}
  else if(name==="conquer"){[293.66,440,587.33,880].forEach((fr,i)=>{
    auPluck(fr,t+i*0.1,0.07,null,0.55,1.6);
    auPad(fr/2,t+i*0.1,0.9,0.02,1600,auSfx)});
   auTone(73.42,t,1.0,"sine",0.16,null,null,0.35);
   auNoise(t+0.4,0.45,0.025,5200,"highpass",0.5)}
  else if(name==="hold"){[587.33,880,1174.66].forEach((fr,i)=>
    auPluck(fr,t+i*0.12,0.055,null,0.7,1.8));
   auTone(293.66,t,1.1,"sine",0.06,null,null,0.6)}
  else if(name==="skill"){auNoise(t,0.55,0.05,1300,"bandpass",0.5,null,3600);
   auPluck(587.33,t+0.08,0.05,null,0.55,1.2);
   auPluck(1174.66,t+0.3,0.055,null,0.65,1.4);
   auTone(146.83,t,0.6,"sine",0.09,293.66,null,0.45)}
  else if(name==="turn"){auPluck(587.33,t,0.05,null,0.5,1.0);
   auPluck(880,t+0.12,0.05,null,0.5,1.1)}
  else if(name==="turnFoe"){auPluck(440,t,0.04,null,0.5,1.0);
   auPluck(349.23,t+0.12,0.04,null,0.5,1.1)}
  else if(name==="victory"){[293.66,440,587.33,880,1174.66].forEach((fr,i)=>{
    auPluck(fr,t+i*0.15,0.075,null,0.6,1.9);
    auPad(fr/2,t+i*0.15,1.2,0.022,1700,auSfx)});
   auTone(73.42,t,1.7,"sine",0.18,null,null,0.45);
   auNoise(t+0.6,0.7,0.03,5200,"highpass",0.55)}
  else if(name==="defeat"){[440,349.23,293.66,220].forEach((fr,i)=>
    auPluck(fr,t+i*0.28,0.06,null,0.65,1.7));
   auTone(73.42,t+0.85,1.5,"sine",0.13,55,null,0.55)}
 }catch(e){}}

function setChannelVol(kind,v){v=Math.min(1,Math.max(0,Number(v)||0));
 if(kind==="music")auMusicVol=v;else auSfxVol=v;auSave();if(v)auInit();auApply()}
window.royalAudio={unlock:auInit,play:sfx,state:()=>auCtx?auCtx.state:"none",battle(on){auBattleMode=!!on;auInit();auCrossfade()},
 music:()=>auMusicVol,musicTracks:()=>Object.keys(auTracks),sfxReady:()=>Object.keys(auSfxBuf).filter(n=>auSfxBuf[n].length&&auSfxBuf[n].every(l=>l)).length,sfxVol:()=>auSfxVol,setMusic:v=>setChannelVol("music",v),setSfx:v=>setChannelVol("sfx",v)};
/* 第一次撳任何位置就起音樂。主頁 UI 係 Godot iframe（#sanctuary 入面），
   iframe 入面嘅撳掣事件唔會傳到外層 document——之前要去設定（外層 HTML）
   調音量先觸發就係咁。所以要同時監聽 iframe 入面嘅事件（同源），
   兼喺 iframe 載入後補綁；外層 canvas fallback 同一般按鈕就靠 document。 */
function auGesture(e){auInit();if(e&&e.target&&e.target.closest&&e.target.closest("button"))sfx("click")}
for(const ev of["pointerdown","touchstart","click"])
 document.addEventListener(ev,auGesture,{capture:true,passive:true});
document.addEventListener("keydown",()=>auInit(),{capture:true});
function auBindFrame(frame){
 if(!frame||frame.dataset.auBound)return;frame.dataset.auBound="1";
 const bind=()=>{try{const d=frame.contentDocument;if(!d||d.__auBound)return;d.__auBound=true;
  for(const ev of["pointerdown","touchstart","click"])
   d.addEventListener(ev,()=>auInit(),{capture:true,passive:true});
 }catch(e){}};
 frame.addEventListener("load",bind);bind()}
try{new MutationObserver(()=>document.querySelectorAll("iframe").forEach(auBindFrame))
 .observe(document.documentElement,{childList:true,subtree:true});
 document.querySelectorAll("iframe").forEach(auBindFrame)}catch(e){}
/* Idle 預載音樂／音效 data（只載入 base64 字串，唔建 AudioContext，
   唔阻塞開局）；第一次撳掣時 decode 即播，減少無聲空窗。 */
function auPreloadData(){
 if(document.hidden)return;
 const load=(src,done)=>{const sc=document.createElement("script");
  sc.src=src;sc.async=true;sc.onload=done||null;sc.onerror=done||null;
  document.head.appendChild(sc)};
 if(auSfxVol>0&&!window.royalSfxData)load(AU_BASE+"sfx-data.js?rev=sfx1");
 if(auMusicVol>0&&!window.royalMusicData)
  setTimeout(()=>{if(!document.hidden&&!window.royalMusicData)
   load(AU_BASE+"music-data.js?rev=mus1")},1200)}
try{if(window.requestIdleCallback)requestIdleCallback(auPreloadData,{timeout:4000});
 else setTimeout(auPreloadData,2500)}catch(e){}
document.addEventListener("visibilitychange",()=>{if(document.hidden)auCtx?.suspend().catch(()=>{});else if(auMusicVol||auSfxVol)auInit()});
window.auVolInput=function(kind,el){const v=Number(el.value)/100;setChannelVol(kind,v);
 el.style.setProperty("--fill",el.value+"%");const out=el.closest(".vol-row")?.querySelector(".vol-pct");if(out)out.textContent=el.value+"%"};
window.audioSettings=function(inBattle=false){
 const row=(kind,label,icon,val)=>'<div class="vol-row"><div class="vol-head"><span>'+icon+' '+label+'</span><b class="vol-pct">'+Math.round(val*100)+'%</b></div>'
  +'<input class="vol-bar" type="range" min="0" max="100" step="1" value="'+Math.round(val*100)+'" style="--fill:'+Math.round(val*100)+'%" aria-label="'+label+'" oninput="auVolInput(\''+kind+'\',this)" onchange="royalAudio.play(\'click\')"></div>';
 sheet(tr("音樂及音效","Music & sound"),
  row("music",tr("音樂","Music"),"🎵",auMusicVol)+row("sfx",tr("音效","Sound effects"),"🔊",auSfxVol)
  +'<p class="vol-note" style="opacity:.65;font-size:12px;line-height:1.5">'+tr("背景音樂：A Legend Will Rise（CodeManu）／Determined Pursuit（Emma_MA）；音效：Kenney 音效包。全部 CC0 授權，詳見 audio-credits.txt。","Music: A Legend Will Rise (CodeManu) / Determined Pursuit (Emma_MA); sound effects: Kenney packs. All CC0. See audio-credits.txt.")+'</p>'
  +btn(tr("返回","Back"),inBattle?'menu()':'settings()'));
};
})();
