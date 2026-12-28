(()=>{
/* ===== 原創 Arcane Royal 背景音樂＋音效（WebAudio 即時合成，唔用任何官方音軌／音檔） =====
   D 小調 8 小節進行 Dm–B♭–F–C–Dm–B♭–Gm–A：弦樂墊（vibrato＋合唱 detune）＋
   鋼琴式多諧波衰減琶音＋主旋律線＋圓潤低音；對戰時加柔和低鼓／shaker。
   音效分層合成（transient＋body＋tail），音高跟返 D 小調，唔用刺耳方波。
   用戶第一次撳掣先啟動（跟手機 autoplay 規則），頂欄／主頁可調音量或靜音。 */
let auCtx=null,auMaster=null,auMusic=null,auSfx=null,auVerb=null,auNoiseBuf=null;
let auMusicVol=0.35,auSfxVol=0.55;
try{const saved=JSON.parse(localStorage.getItem("arcane-royal:audio:v2")||"null");
 if(saved&&isFinite(saved.music)&&isFinite(saved.sfx)){auMusicVol=Math.min(1,Math.max(0,saved.music));auSfxVol=Math.min(1,Math.max(0,saved.sfx))}
 else{const old=localStorage.getItem("arcane-royal:audio:v1");if(old==="0"){auMusicVol=0;auSfxVol=0}else if(old==="2"){auMusicVol=0.7;auSfxVol=0.9}}}catch(e){}
let auStep=0,auNextT=0,auTimer=null,auIntensity=0.35,auIntenSm=0.35,auVerbGain=null;
function auApply(){if(!auCtx)return;const t=auCtx.currentTime;
 if(auMusic)auMusic.gain.setTargetAtTime(auMusicVol,t,.03);
 if(auSfx)auSfx.gain.setTargetAtTime(auSfxVol*0.9,t,.03);
 if(auVerbGain)auVerbGain.gain.setTargetAtTime(0.32*Math.max(auMusicVol,auSfxVol),t,.03)}
function auSave(){try{localStorage.setItem("arcane-royal:audio:v2",JSON.stringify({music:auMusicVol,sfx:auSfxVol}))}catch(e){}}
function auInit(){
 if(auCtx){if(auCtx.state!=="running"&&!document.hidden)auCtx.resume().catch(()=>{});return true}
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
  auCtx=new AC();
  auMaster=auCtx.createGain();auMaster.gain.value=0.8;
  const comp=auCtx.createDynamicsCompressor();
  comp.threshold.value=-18;comp.knee.value=24;comp.ratio.value=5;
  comp.attack.value=0.004;comp.release.value=0.24;
  auMaster.connect(comp);comp.connect(auCtx.destination);
  /* 音樂總線：輕微 lowpass 讓位俾音效，唔搶高頻 */
  auMusic=auCtx.createGain();auMusic.gain.value=auMusicVol;
  const mLp=auCtx.createBiquadFilter();mLp.type="lowpass";mLp.frequency.value=6200;mLp.Q.value=0.4;
  auMusic.connect(mLp);mLp.connect(auMaster);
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
  auNextT=auCtx.currentTime+0.08;auStep=0;
  auTimer=setInterval(auSchedule,90);
  return true;
 }catch(e){return false}}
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
/* 旋律音：sine＋弱諧波＋vibrato，慢入慢出 */
function auLead(freq,t0,dur,vol){
 const o=auCtx.createOscillator(),o2=auCtx.createOscillator(),g=auCtx.createGain(),g2=auCtx.createGain();
 o.type="sine";o.frequency.value=freq;
 o2.type="triangle";o2.frequency.value=freq*2;g2.gain.value=0.12;
 const lfo=auCtx.createOscillator(),lg=auCtx.createGain();
 lfo.frequency.value=5.1;lg.gain.setValueAtTime(0,t0);
 lg.gain.linearRampToValueAtTime(freq*0.006,t0+Math.min(0.45,dur*0.6));
 lfo.connect(lg);lg.connect(o.frequency);lg.connect(o2.frequency);
 const atk=Math.min(0.09,dur*0.3);
 g.gain.setValueAtTime(0,t0);
 g.gain.linearRampToValueAtTime(vol,t0+atk);
 g.gain.setValueAtTime(vol,t0+Math.max(atk,dur-0.14));
 g.gain.linearRampToValueAtTime(0,t0+dur);
 o.connect(g);o2.connect(g2);g2.connect(g);g.connect(auMusic);auWet(g,0.55);
 o.start(t0);o2.start(t0);lfo.start(t0);
 o.stop(t0+dur+0.05);o2.stop(t0+dur+0.05);lfo.stop(t0+dur+0.05)}
/* 弦樂墊一音：三把 detune sawtooth 經 lowpass＋vibrato */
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
/* 圓潤低音：sine＋二諧波 */
function auBass(freq,t0,dur,vol){
 auTone(freq,t0,dur,"sine",vol,null,auMusic,0.06);
 auTone(freq*2,t0,dur*0.7,"sine",vol*0.28,null,auMusic,0.04)}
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
/* 合成低鼓：sine 音高跌＋柔和 transient */
function auKick(t0,vol){
 auTone(110,t0,0.26,"sine",vol,40,auMusic,0.05);
 auNoise(t0,0.03,vol*0.12,900,"lowpass",0,auMusic)}
/* 背景音樂：86 BPM，8 小節 Dm–B♭–F–C–Dm–B♭–Gm–A，每小節 8 個八分音符 */
const AU_BARS=[
 {root:73.42,pad:[146.83,174.61,220],arp:[293.66,349.23,440,587.33],mel:[[0,587.33,3],[4,523.25,2],[6,440,2]]},
 {root:58.27,pad:[116.54,146.83,174.61],arp:[233.08,293.66,349.23,466.16],mel:[[0,466.16,3],[4,440,2],[6,349.23,2]]},
 {root:87.31,pad:[174.61,220,261.63],arp:[349.23,440,523.25,698.46],mel:[[0,698.46,2],[2,659.25,2],[4,523.25,4]]},
 {root:65.41,pad:[130.81,164.81,196],arp:[261.63,329.63,392,523.25],mel:[[0,523.25,3],[4,587.33,2],[6,659.25,2]]},
 {root:73.42,pad:[146.83,174.61,220],arp:[293.66,440,349.23,587.33],mel:[[0,880,3],[4,783.99,2],[6,698.46,2]]},
 {root:58.27,pad:[116.54,146.83,174.61],arp:[233.08,349.23,293.66,466.16],mel:[[0,698.46,3],[4,587.33,2],[6,466.16,2]]},
 {root:98,pad:[196,233.08,293.66],arp:[392,466.16,587.33,783.99],mel:[[0,587.33,3],[4,466.16,2],[6,392,2]]},
 {root:55,pad:[110,138.59,164.81],arp:[220,277.18,329.63,440],mel:[[0,440,2],[2,493.88,2],[4,554.37,4]]}];
function auSchedule(){
 if(!auCtx||auMusicVol===0||auCtx.state!=="running"||document.hidden){if(auCtx)auNextT=Math.max(auNextT,auCtx.currentTime+0.05);return}
 if(auNextT<auCtx.currentTime-0.3)auNextT=auCtx.currentTime+0.04;
 const spb=60/86/2; /* 八分音符 */
 while(auNextT<auCtx.currentTime+0.3){
  const t=auNextT,step=auStep%8,barIdx=Math.floor(auStep/8)%8,ch=AU_BARS[barIdx];
  auIntenSm+=(auIntensity-auIntenSm)*0.06; /* 強度平滑過渡，唔好突然跳 */
  const inten=auIntenSm,battle=inten>0.55;
  if(step===0){ /* 弦樂墊＋低音根音，墊音跨小節重疊少少冇接縫 */
   const cutoff=750+inten*650;
   ch.pad.forEach(fr=>auPad(fr,t,spb*8+0.3,0.016+inten*0.011,cutoff));
   auBass(ch.root,t,spb*5,0.13+inten*0.05);
  }
  if(step===5)auBass(ch.root*1.5,t,spb*3,0.07+inten*0.03); /* 五度輕推 */
  /* 鋼琴琶音：主頁疏啲（四分音符），對戰密啲（八分音符），力度有起伏 */
  if(battle||step%2===0){
   const fr=ch.arp[(step+(barIdx%2))%4];
   const accent=step===0?1:step%4===2?0.8:0.58;
   auPluck(fr,t,(0.045+inten*0.04)*accent,auMusic,0.42,1.15);
  }
  /* 主旋律：第二個四小節先入，唔好由頭吵到尾 */
  if(barIdx>=2)for(const[ms,mf,md]of ch.mel)
   if(ms===step)auLead(mf,t,spb*md,0.038+inten*0.026);
  if(battle){ /* 對戰鼓組：低鼓＋柔和 shaker，唔用爆噪聲 */
   if(step===0||step===3||step===6)auKick(t,0.16+inten*0.1);
   if(step%2===1)auNoise(t,0.07,0.016+inten*0.014,5200,"highpass",0.08,auMusic);
   if(step===4)auNoise(t,0.11,0.028+inten*0.02,1900,"bandpass",0.15,auMusic);
  }
  auStep++;auNextT+=spb;
 }
}
/* 音效：分層合成，音高跟 D 小調（D F G A C） */
function sfx(name){
 if(auSfxVol===0||!auCtx||auCtx.state!=="running")return;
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
window.royalAudio={unlock:auInit,play:sfx,battle(on){auInit();auIntensity=on?.8:.35},
 music:()=>auMusicVol,sfxVol:()=>auSfxVol,setMusic:v=>setChannelVol("music",v),setSfx:v=>setChannelVol("sfx",v)};
document.addEventListener("pointerdown",e=>{auInit();if(e.target.closest?.("button"))sfx("click")},{capture:true,passive:true});
document.addEventListener("keydown",()=>auInit(),{capture:true});
document.addEventListener("visibilitychange",()=>{if(document.hidden)auCtx?.suspend().catch(()=>{});else if(auMusicVol||auSfxVol)auInit()});
window.auVolInput=function(kind,el){const v=Number(el.value)/100;setChannelVol(kind,v);
 el.style.setProperty("--fill",el.value+"%");const out=el.closest(".vol-row")?.querySelector(".vol-pct");if(out)out.textContent=el.value+"%"};
window.audioSettings=function(inBattle=false){
 const row=(kind,label,icon,val)=>'<div class="vol-row"><div class="vol-head"><span>'+icon+' '+label+'</span><b class="vol-pct">'+Math.round(val*100)+'%</b></div>'
  +'<input class="vol-bar" type="range" min="0" max="100" step="1" value="'+Math.round(val*100)+'" style="--fill:'+Math.round(val*100)+'%" aria-label="'+label+'" oninput="auVolInput(\''+kind+'\',this)" onchange="royalAudio.play(\'click\')"></div>';
 sheet(tr("音樂及音效","Music & sound"),
  row("music",tr("音樂","Music"),"🎵",auMusicVol)+row("sfx",tr("音效","Sound effects"),"🔊",auSfxVol)
  +btn(tr("返回","Back"),inBattle?'menu()':'settings()'));
};
})();
