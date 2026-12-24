(()=>{
/* ===== 原創 Arcane Royal 背景音樂＋音效（WebAudio 即時合成，唔用任何官方音軌） =====
   史詩管弦電子風：弦樂墊＋鋼琴琶音＋低鼓，D 小調進行；音效全合成。
   用戶第一次撳掣先啟動（跟手機 autoplay 規則），頂欄／主頁可調音量或靜音。 */
let auCtx=null,auMaster=null,auMusic=null,auSfx=null,auVerb=null,auNoiseBuf=null;
let auMusicVol=0.35,auSfxVol=0.55;
try{const saved=JSON.parse(localStorage.getItem("arcane-royal:audio:v2")||"null");
 if(saved&&isFinite(saved.music)&&isFinite(saved.sfx)){auMusicVol=Math.min(1,Math.max(0,saved.music));auSfxVol=Math.min(1,Math.max(0,saved.sfx))}
 else{const old=localStorage.getItem("arcane-royal:audio:v1");if(old==="0"){auMusicVol=0;auSfxVol=0}else if(old==="2"){auMusicVol=0.7;auSfxVol=0.9}}}catch(e){}
let auStep=0,auNextT=0,auTimer=null,auIntensity=0.45,auVerbGain=null;
function auApply(){if(!auCtx)return;const t=auCtx.currentTime;
 if(auMusic)auMusic.gain.setTargetAtTime(auMusicVol,t,.03);
 if(auSfx)auSfx.gain.setTargetAtTime(auSfxVol*0.9,t,.03);
 if(auVerbGain)auVerbGain.gain.setTargetAtTime(0.5*Math.max(auMusicVol,auSfxVol),t,.03)}
function auSave(){try{localStorage.setItem("arcane-royal:audio:v2",JSON.stringify({music:auMusicVol,sfx:auSfxVol}))}catch(e){}}
function auInit(){
 if(auCtx){if(auCtx.state!=="running"&&!document.hidden)auCtx.resume().catch(()=>{});return true}
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
  auCtx=new AC();
  auMaster=auCtx.createGain();auMaster.gain.value=0.85;
  const comp=auCtx.createDynamicsCompressor();
  auMaster.connect(comp);comp.connect(auCtx.destination);
  auMusic=auCtx.createGain();auMusic.gain.value=auMusicVol;auMusic.connect(auMaster);
  auSfx=auCtx.createGain();auSfx.gain.value=auSfxVol*0.9;auSfx.connect(auMaster);
  /* 生成式混響 */
  auVerb=auCtx.createConvolver();
  const len=Math.floor(auCtx.sampleRate*2.2),imp=auCtx.createBuffer(2,len,auCtx.sampleRate);
  for(let ch=0;ch<2;ch++){const d=imp.getChannelData(ch);
   for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
  auVerb.buffer=imp;
  auVerbGain=auCtx.createGain();auVerbGain.gain.value=0.5*Math.max(auMusicVol,auSfxVol);
  auVerb.connect(auVerbGain);auVerbGain.connect(auMaster);
  auNoiseBuf=auCtx.createBuffer(1,auCtx.sampleRate,auCtx.sampleRate);
  const nd=auNoiseBuf.getChannelData(0);
  for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  auNextT=auCtx.currentTime+0.08;auStep=0;
  auTimer=setInterval(auSchedule,90);
  return true;
 }catch(e){return false}}
function auSend(node,wet){node.connect(auSfx);
 if(wet>0){const g=auCtx.createGain();g.gain.value=wet;node.connect(g);g.connect(auVerb)}}
function auTone(freq,t0,dur,type,vol,slideTo,dest,wet){
 const o=auCtx.createOscillator(),g=auCtx.createGain();
 o.type=type||"sine";o.frequency.setValueAtTime(freq,t0);
 if(slideTo)o.frequency.exponentialRampToValueAtTime(Math.max(20,slideTo),t0+dur);
 g.gain.setValueAtTime(0,t0);
 g.gain.linearRampToValueAtTime(vol,t0+Math.min(0.02,dur*0.2));
 g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
 o.connect(g);
 if(dest){g.connect(dest);if(wet){const wg=auCtx.createGain();wg.gain.value=wet;g.connect(wg);wg.connect(auVerb)}}
 else auSend(g,wet||0);
 o.start(t0);o.stop(t0+dur+0.05)}
function auNoise(t0,dur,vol,filterFreq,type,wet){
 const src=auCtx.createBufferSource();src.buffer=auNoiseBuf;src.loop=true;
 const f=auCtx.createBiquadFilter();f.type=type||"bandpass";f.frequency.value=filterFreq;f.Q.value=0.8;
 const g=auCtx.createGain();
 g.gain.setValueAtTime(vol,t0);
 g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
 src.connect(f);f.connect(g);auSend(g,wet||0);
 src.start(t0);src.stop(t0+dur+0.05)}
/* 背景音樂排程：92 BPM，每小節一和弦 Dm–B♭–F–C（原創進行） */
const AU_CHORDS=[
 {root:73.42,pad:[146.83,174.61,220,293.66],arp:[293.66,349.23,440,587.33,440,349.23]},
 {root:58.27,pad:[116.54,146.83,174.61,233.08],arp:[233.08,293.66,349.23,466.16,349.23,293.66]},
 {root:87.31,pad:[174.61,220,261.63,349.23],arp:[349.23,440,523.25,698.46,523.25,440]},
 {root:65.41,pad:[130.81,164.81,196,261.63],arp:[261.63,329.63,392,523.25,392,329.63]}];
function auSchedule(){
 if(!auCtx||auMusicVol===0||auCtx.state!=="running"||document.hidden){if(auCtx)auNextT=Math.max(auNextT,auCtx.currentTime+0.05);return}
 if(auNextT<auCtx.currentTime-0.3)auNextT=auCtx.currentTime+0.04;
 const spb=60/92/2; /* 八分音符 */
 while(auNextT<auCtx.currentTime+0.28){
  const t=auNextT,step=auStep%32,bar=Math.floor(auStep/8)%4,ch=AU_CHORDS[bar];
  const inten=auIntensity;
  if(step%8===0){ /* 弦樂墊 */
   ch.pad.forEach(fr=>{[-4,4].forEach(det=>{
    const o=auCtx.createOscillator(),g=auCtx.createGain(),f=auCtx.createBiquadFilter();
    o.type="sawtooth";o.frequency.value=fr;o.detune.value=det;
    f.type="lowpass";f.frequency.value=900+inten*700;
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(0.028+inten*0.02,t+0.7);
    g.gain.setValueAtTime(0.028+inten*0.02,t+spb*8-0.6);
    g.gain.linearRampToValueAtTime(0,t+spb*8+0.15);
    o.connect(f);f.connect(g);g.connect(auMusic);
    const wg=auCtx.createGain();wg.gain.value=0.6;g.connect(wg);wg.connect(auVerb);
    o.start(t);o.stop(t+spb*8+0.2)})});
   auTone(ch.root,t,spb*8,"triangle",0.16,null,auMusic,0.15); /* 低音根音 */
  }
  if(step%2===0){ /* 鋼琴式琶音 */
   const fr=ch.arp[(step/2)%6];
   auTone(fr,t,0.55,"triangle",0.05+inten*0.035,null,auMusic,0.5);
   auTone(fr*2,t,0.3,"sine",0.016,null,auMusic,0.5);
  }
  if(inten>0.55){ /* 戰鬥鼓：低鼓＋軍鼓噪聲 */
   if(step%8===0||step%8===3||step%8===6)
    auTone(120,t,0.22,"sine",0.22*inten,42,auMusic,0.1);
   if(step%8===2||step%8===6){
    const src=auCtx.createBufferSource();src.buffer=auNoiseBuf;src.loop=true;
    const f=auCtx.createBiquadFilter();f.type="highpass";f.frequency.value=1400;
    const g=auCtx.createGain();g.gain.setValueAtTime(0.05*inten,t);
    g.gain.exponentialRampToValueAtTime(0.0001,t+0.13);
    src.connect(f);f.connect(g);g.connect(auMusic);src.start(t);src.stop(t+0.16)}
  }
  auStep++;auNextT+=spb;
 }
}
/* 音效 */
function sfx(name){
 if(auSfxVol===0||!auCtx||auCtx.state!=="running")return;
 const t=auCtx.currentTime+0.01;
 try{
  if(name==="click"){auTone(1250,t,0.07,"triangle",0.06,900,null,0.15);
   auNoise(t,0.04,0.025,3200,"highpass",0)}
  else if(name==="draw"){auNoise(t,0.14,0.08,1400,"bandpass",0.12);auTone(620,t,0.16,"triangle",0.035,940,null,0.22)}
  else if(name==="focus"){auTone(440,t,0.25,"triangle",0.065,660,null,0.45);auTone(880,t+0.08,0.33,"sine",0.06,null,null,0.5)}
  else if(name==="rune"){auNoise(t,0.19,0.065,1800,"bandpass",0.22);auTone(700,t,0.15,"triangle",0.07,260,null,0.25)}
  else if(name==="recycle"){auTone(980,t,0.28,"sine",0.07,290,null,0.45);auNoise(t,0.24,0.06,900,"bandpass",0.3)}
  else if(name==="gold"||name==="goldGain"){[1046.5,1568,2093].forEach((f,i)=>auTone(f,t+i*.045,.23,"triangle",.05,name==="gold"?f*.67:null,null,.38))}
  else if(name==="summon"){auNoise(t,0.5,0.1,500,"bandpass",0.4);
   [293.66,440,587.33,880].forEach((fr,i)=>auTone(fr,t+i*0.07,0.6,"triangle",0.09,null,null,0.6));
   auTone(73.42,t,0.7,"sine",0.16,146.83,null,0.3)}
  else if(name==="spell"){auNoise(t,0.45,0.12,2400,"bandpass",0.5);
   auTone(880,t,0.45,"sawtooth",0.035,1760,null,0.6);
   auTone(1320,t+0.12,0.4,"triangle",0.07,660,null,0.6)}
  else if(name==="gear"){auTone(520,t,0.16,"square",0.045,380,null,0.3);
   auNoise(t,0.12,0.07,2600,"highpass",0.2);
   auTone(780,t+0.09,0.25,"triangle",0.07,null,null,0.4)}
  else if(name==="whoosh"){auNoise(t,0.4,0.14,900,"bandpass",0.3);
   auTone(220,t,0.35,"sine",0.05,90,null,0.2)}
  else if(name==="hit"){auTone(150,t,0.28,"sine",0.32,45,null,0.25);
   auNoise(t,0.2,0.2,700,"lowpass",0.2);
   auNoise(t,0.09,0.12,3400,"highpass",0.3);
   auTone(196,t,0.4,"sawtooth",0.05,98,null,0.4)}
  else if(name==="death"){auTone(392,t,0.7,"triangle",0.1,130,null,0.7);
   auNoise(t,0.6,0.08,420,"lowpass",0.5);
   auTone(98,t+0.08,0.8,"sine",0.14,49,null,0.5)}
  else if(name==="conquer"){[293.66,369.99,440,587.33,739.99].forEach((fr,i)=>{
    auTone(fr,t+i*0.11,0.85,"sawtooth",0.045,null,null,0.7);
    auTone(fr/2,t+i*0.11,0.85,"triangle",0.09,null,null,0.5)});
   auTone(73.42,t,1.1,"sine",0.2,null,null,0.4);
   auNoise(t+0.44,0.5,0.06,5200,"highpass",0.6)}
  else if(name==="hold"){[587.33,880,1174.66].forEach((fr,i)=>
    auTone(fr,t+i*0.13,1.0,"sine",0.09,null,null,0.85));
   auTone(293.66,t,1.2,"triangle",0.07,null,null,0.7)}
  else if(name==="skill"){auTone(196,t,0.7,"sawtooth",0.05,784,null,0.6);
   auNoise(t,0.7,0.1,1600,"bandpass",0.6);
   auTone(1174.66,t+0.42,0.7,"triangle",0.1,null,null,0.8)}
  else if(name==="turn"){auTone(587.33,t,0.35,"triangle",0.07,null,null,0.6);
   auTone(880,t+0.13,0.5,"triangle",0.07,null,null,0.6)}
  else if(name==="turnFoe"){auTone(440,t,0.35,"triangle",0.05,null,null,0.6);
   auTone(349.23,t+0.13,0.5,"triangle",0.05,null,null,0.6)}
  else if(name==="victory"){[293.66,440,587.33,880,1174.66,880,1174.66].forEach((fr,i)=>{
    auTone(fr,t+i*0.16,1.1,"sawtooth",0.05,null,null,0.8);
    auTone(fr/2,t+i*0.16,1.1,"triangle",0.1,null,null,0.6)});
   auTone(73.42,t,1.8,"sine",0.22,null,null,0.5)}
  else if(name==="defeat"){[440,349.23,293.66,220].forEach((fr,i)=>{
    auTone(fr,t+i*0.3,1.0,"triangle",0.1,null,null,0.8);
    auTone(fr/2,t+i*0.3,1.0,"sine",0.09,null,null,0.6)});
   auTone(73.42,t+0.9,1.6,"sine",0.16,55,null,0.6)}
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
