if(!process.env.AI_SPELL_TEST_CHILD){require('node:child_process').execFileSync(process.execPath,[__filename],{env:{...process.env,AI_SPELL_TEST_CHILD:'1'},stdio:'inherit'});module.exports={};return;}
const assert=require('node:assert');
const {run,context}=require('./runtime-fixture.cjs');
context.assert=assert;context.process=process;
run(`
(async()=>{
 const mk=(cardId,loc,owner)=>{const u={uid:uidSeq++,cardId,owner,loc,ready:true,damage:0,buffs:0,temp:0,equip:0,stunned:false};P(owner).units.push(u);return u};
 const reset=()=>{auditReset(true);G.players.forEach(p=>{p.units=[];p.gear=[];p.hand=[];p.trash=[];p.hidden={};p.isAI=true;p.xp=0;p.championZone=null;p.score=0});G.combat=null;difficulty='normal';G.turn=1;G.phase='main';G.log=[];G.bfs.forEach(b=>b.controller=null)};
 // Punch First: AI main phase must not cast it (alone or with a friendly unit),
 // and must never give the enemy unit +5.
 reset();P(1).hand=['punchFirst'];const foe=mk('watchful',0,0);
 await aiTurn(1);
 assert(P(1).hand.includes('punchFirst'),'AI keeps Punch First in main phase (no friendly unit)');
 assert.equal(foe.temp,0,'enemy unit must not gain +5');
 reset();P(1).hand=['punchFirst'];const mine=mk('watchful','base',1);const foe2=mk('watchful',0,0);
 await aiTurn(1);
 assert(P(1).hand.includes('punchFirst'),'AI keeps Punch First in main phase (saves it for showdown)');
 assert.equal(foe2.temp,0,'enemy unit must not gain +5 (friendly present)');
 // Even if cast directly, AI buff targets a friendly unit, not the preferred enemy.
 reset();P(1).hand=['punchFirst'];const mine3=mk('watchful','base',1);const foe3=mk('watchful',0,0);
 await playCardFromHand(1,'punchFirst',{target:foe3});
 assert.equal(mine3.temp,5,'AI Punch First buffs its own unit');
 assert.equal(foe3.temp,0,'AI Punch First does not buff enemy');
 // Charm: AI must not move an enemy base unit into a battlefield.
 reset();P(1).hand=['ogn043'];const ebase=mk('watchful','base',0);
 await aiTurn(1);
 assert(P(1).hand.includes('ogn043'),'AI keeps Charm when enemy is only in base');
 assert.equal(ebase.loc,'base','enemy base unit stays in base');
 // Charm: AI does use it to pull an enemy battlefield unit back to base.
 reset();P(1).hand=['ogn043'];const ebf=mk('watchful',0,0);
 await aiTurn(1);
 assert(!P(1).hand.includes('ogn043'),'AI casts Charm on battlefield enemy');
 assert.equal(ebf.loc,'base','enemy battlefield unit moved to its base');
 // Charm offensive: AI pulls a weaker enemy base unit into its defended
 // battlefield, wins the showdown and scores.
 reset();P(1).hand=['ogn043'];mk('watchful',0,1);mk('watchful',0,1);
 const prey=mk('watchful','base',0);
 await aiTurn(1);
 assert(!P(1).hand.includes('ogn043'),'AI casts Charm offensively when it can win');
 assert(!P(0).units.includes(prey),'pulled enemy unit dies in showdown');
 assert(P(1).score>=1,'AI scores after winning pulled showdown');
 // No win, no pull: stronger enemy base unit stays put.
 reset();P(1).hand=['ogn043'];mk('watchful',0,1);
 const strong=mk('watchful','base',0);strong.buffs=5;
 await aiTurn(1);
 assert(P(1).hand.includes('ogn043'),'AI keeps Charm when pull would lose');
 assert.equal(strong.loc,'base','stronger enemy base unit not pulled');
 // Scuttle Crab deathknell: opponent hand is shown in a popup (not log-only),
 // hidden cards included, and XP is gained.
 reset();P(0).isAI=false;P(1).hand=['watchful','punchFirst'];P(1).hidden={0:['ogn043']};
 let prompts=[];const oldAskP=askP;askP=async(pi,html)=>{prompts.push(html);return true};
 const crab=mk('unl053',1,0);
 await killUnit(crab,'戰鬥',{inCombat:true});
 askP=oldAskP;
 assert.equal(P(0).xp,1,'Scuttle Crab deathknell gains 1 XP');
 assert(prompts.some(h=>h.includes('迅捷蟹亡語')&&h.includes('警戒哨兵')&&h.includes('先發制人')&&h.includes('傾城')&&h.includes('知道')),
  'Scuttle Crab deathknell popup shows opponent hand and hidden card');
 assert(G.log.some(l=>l.includes('對手手牌')),'reveal is also logged');
 console.log('ai spell / charm / scuttle reveal checks passed');
})().catch(e=>{console.error(e);process.exitCode=1});
`);
