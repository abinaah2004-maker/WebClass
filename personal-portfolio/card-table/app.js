const h = React.createElement;
const SUITS = ["♠", "♥", "♦", "♣"];
const RANKS = ["2","3","4","5","6","7","8","9","10","J","Q","K","A"];
const NAMES = ["You","Maya","Arjun","Sam"];
const value = r => RANKS.indexOf(r) + 2;
const cardText = c => c.rank + c.suit;

const red = c => c.suit === "♥" || c.suit === "♦";

/* Original synthesized UI and card sounds; no external audio files needed. */
let gameAudio=null;
function playGameSound(kind="tap"){
  try{
    const Engine=window.AudioContext||window.webkitAudioContext;if(!Engine)return;
    if(!gameAudio)gameAudio=new Engine();
    const ctx=gameAudio;if(ctx.state==="suspended")ctx.resume().catch(()=>{});
    const now=ctx.currentTime;
    const notes=kind==="card"?[[420,0,.055],[300,.045,.075]]:
      kind==="draw"?[[560,0,.07],[760,.055,.09]]:
      kind==="throw"?[[260,0,.09],[190,.055,.12]]:
      [[680,0,.035],[510,.025,.045]];
    notes.forEach(([hz,offset,duration])=>{
      const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=kind==="tap"?"square":"triangle";
      osc.frequency.setValueAtTime(hz,now+offset);gain.gain.setValueAtTime(.0001,now+offset);
      gain.gain.exponentialRampToValueAtTime(kind==="tap"?.035:.075,now+offset+.008);
      gain.gain.exponentialRampToValueAtTime(.0001,now+offset+duration);
      osc.connect(gain);gain.connect(ctx.destination);osc.start(now+offset);osc.stop(now+offset+duration+.015);
    });
  }catch(e){}
}
function actionSound(label){
  const t=String(label||"").toLowerCase();
  playGameSound(/throw|discard/.test(t)?"throw":/pick|draw/.test(t)?"draw":"tap");
}

function deck() {
  const d = SUITS.flatMap(s => RANKS.map(r => ({suit:s,rank:r,id:r+s})));
  for(let i=d.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]];}
  return d;
}
function Card({card,hidden=false,selected=false,onClick,disabled=false,small=false}) {
  return h("button",{type:"button",className:"playing-card"+(red(card)?" red":"")+(selected?" selected":"")+(small?" small":"")+(hidden?" back":""),
    onClick:onClick?()=>{playGameSound("card");onClick();}:undefined,disabled, "data-rank":hidden?"":card.rank, "aria-label":hidden?"Hidden card":cardText(card), title:hidden?"Hidden card":cardText(card)},
    hidden ? h("span",{className:"card-back-mark"},"✦") : h(React.Fragment,null,h("b",{className:"card-rank"},card.rank),h("span",{className:"card-suit"},card.suit)));
}
function Action({children,onClick,kind="primary",disabled=false}) {
  return h("button",{type:"button",className:"action "+kind,onClick:onClick?()=>{actionSound(children);onClick();}:undefined,disabled},children);
}
function estimateCallBid(hand){
  const spades=hand.filter(c=>c.suit==="♠"),aces=hand.filter(c=>c.rank==="A").length;
  const kings=hand.filter(c=>c.rank==="K").length,queens=hand.filter(c=>c.rank==="Q").length;
  const highSpades=spades.filter(c=>["A","K","Q","J"].includes(c.rank)).length;
  return Math.max(1,Math.min(8,Math.round(spades.length*.38+aces*.72+kings*.28+queens*.12+highSpades*.2)));
}
function freshCall(totals=[0,0,0,0],round=1){
  const d=deck(),hands=Array.from({length:4},(_,i)=>d.slice(i*13,(i+1)*13).sort((a,b)=>SUITS.indexOf(a.suit)-SUITS.indexOf(b.suit)||value(a.rank)-value(b.rank)));
  return {hands,bids:hands.map(estimateCallBid),won:[0,0,0,0],totals:[...totals],trick:[],leader:0,current:0,phase:"bid",round,message:"Your 13 cards are dealt. Study your hand, then set your bid."};
}
function callWinner(trick){
  let best=trick[0];const lead=trick[0].card.suit;
  for(const p of trick.slice(1)){const a=p.card,b=best.card;const beats=(a.suit==="♠"&&b.suit!=="♠")||(a.suit===b.suit&&value(a.rank)>value(b.rank));if(beats)best=p;}
  return best.player;
}
function legalCall(hand,trick){
  if(!trick.length)return hand;
  const leadSuit=trick[0].card.suit;
  const following=hand.filter(c=>c.suit===leadSuit);
  const spadesPlayed=trick.filter(p=>p.card.suit==="♠").map(p=>value(p.card.rank));
  const highestSpade=spadesPlayed.length?Math.max(...spadesPlayed):0;
  const highestLead= Math.max(...trick.filter(p=>p.card.suit===leadSuit).map(p=>value(p.card.rank)));
  if(following.length){
    // Follow suit. If the trick has not been trumped, beat the best lead-suit card when possible.
    if(leadSuit==="♠"||!spadesPlayed.length){
      const winners=following.filter(c=>value(c.rank)>highestLead);
      if(winners.length)return winners;
    }
    return following;
  }
  const spades=hand.filter(c=>c.suit==="♠");
  if(!spades.length)return hand;
  // When void in the led suit, trump. If a spade is already winning, overtrump when possible.
  if(highestSpade){
    const overtrumps=spades.filter(c=>value(c.rank)>highestSpade);
    if(overtrumps.length)return overtrumps;
  }
  return spadesPlayed.length?hand:spades;
}
function callAddCard(g,p,card){
  const x={...g,hands:g.hands.map((a,i)=>i===p?a.filter(c=>c.id!==card.id):[...a]),trick:[...g.trick,{player:p,card}],won:[...g.won],totals:[...g.totals]};
  x.lastPlayed=p;
  if(x.trick.length===4){
    const winner=callWinner(x.trick);x.won[winner]++;x.leader=winner;x.trickWinner=winner;
    if(x.hands.every(a=>a.length===0)){
      const points=x.won.map((n,i)=>Number((n>=x.bids[i]?x.bids[i]+(n-x.bids[i])*.1:-x.bids[i]).toFixed(1)));
      x.totals=x.totals.map((score,i)=>Number((score+points[i]).toFixed(1)));
      x.points=points;x.phase="roundDone";x.message="All 13 tricks are complete. The round scores are ready.";
    }else{
      x.phase="between";x.message="Trick complete. "+NAMES[winner]+" wins it.";
    }
  }else{
    x.current=(p+1)%4;x.phase="play";
    x.message=p===0?"Your card is on the table. The other players are playing.": "A card has been played.";
  }
  return x;
}
function callBots(g){
  if(g.phase!=="play"||g.current===0)return g;
  const p=g.current,options=legalCall(g.hands[p],g.trick);
  let card;
  if(!g.trick.length){
    const suitCounts={};g.hands[p].forEach(c=>suitCounts[c.suit]=(suitCounts[c.suit]||0)+1);
    card=[...options].sort((a,b)=>(suitCounts[b.suit]-suitCounts[a.suit])||(value(a.rank)-value(b.rank)))[0];
  }else{
    const current=callWinner(g.trick),winning=options.filter(c=>(c.suit==="♠"&&g.trick.find(p=>p.player===current)?.card.suit!=="♠")||(c.suit===g.trick.find(p=>p.player===current)?.card.suit&&value(c.rank)>value(g.trick.find(p=>p.player===current).card.rank)));
    card=winning.length?[...winning].sort((a,b)=>value(a.rank)-value(b.rank))[0]:[...options].sort((a,b)=>value(a.rank)-value(b.rank))[0];
  }
  return callAddCard(g,p,card);
}
function callPlay(g,card){
  const allowed=legalCall(g.hands[0],g.trick);
  if(!allowed.some(c=>c.id===card.id))return {...g,message:"Illegal play. Follow the exact suit led; if you are void, trump with a spade and overtrump when possible."};
  return callAddCard(g,0,card);
}
function teenValue(c){return c.rank==="A"?14:value(c.rank);}
function teenRank(hand){
  const nums=hand.map(teenValue).sort((a,b)=>b-a),sameSuit=hand.every(c=>c.suit===hand[0].suit);
  const counts={};nums.forEach(n=>counts[n]=(counts[n]||0)+1);
  const pair=Object.keys(counts).find(k=>counts[k]===2);
  let seq=0;
  if(nums[0]===14&&nums[1]===3&&nums[2]===2)seq=15;
  else if(nums[0]-nums[1]===1&&nums[1]-nums[2]===1)seq=nums[0];
  if(counts[nums[0]]===3)return [6,nums[0]];
  if(seq&&sameSuit)return [5,seq];
  if(seq)return [4,seq];
  if(sameSuit)return [3,...nums];
  if(pair){const p=Number(pair),k=nums.find(n=>n!==p);return [2,p,k];}
  return [1,...nums];
}
function cmpRank(a,b){const aa=teenRank(a),bb=teenRank(b);for(let i=0;i<Math.max(aa.length,bb.length);i++){const diff=(aa[i]||0)-(bb[i]||0);if(diff)return diff;}return 0;}
const HAND_NAMES=["","High card","Pair","Colour","Sequence","Pure sequence","Trail"];
function newTeen(stacks=[500,500,500,500],round=1){
  const d=deck(),hands=Array.from({length:4},()=>d.splice(0,3));
  const active=stacks.map(v=>v>=10);
  const ante=active.map(v=>v?10:0);
  const nextStacks=stacks.map((v,i)=>v-ante[i]);
  return {hands,seen:[false,false,false,false],active,contrib:ante,stacks:nextStacks,pot:ante.reduce((a,b)=>a+b,0),turn:0,round,phase:"play",message:"Round "+round+". Each active player paid a 10-chip ante. Your turn: stay blind, look, or pack.",lastWinner:null,turns:0};
}
function teenFinish(x,winner,showdown=false){
  x.phase="done";x.lastWinner=winner;x.showdown=showdown;
  x.stacks=[...(x.stacks||[0,0,0,0])];if(winner!==undefined&&winner!==null)x.stacks[winner]+=x.pot;
  x.message=NAMES[winner]+" wins the pot of "+x.pot+" practice chips.";return x;
}
function teenAdvance(g){
  if(g.phase!=="play"||g.turn===0)return g;
  const x={...g,active:[...g.active],seen:[...g.seen],contrib:[...g.contrib],hands:g.hands.map(a=>[...a])};
  let p=x.turn,guard=0;while(!x.active[p]&&guard++<4)p=(p+1)%4;
  const alive=x.active.map((v,i)=>v?i:-1).filter(i=>i>=0);
  if(alive.length<=1)return teenFinish(x,alive[0]??0);
  if(p===0){x.turn=0;return x;}
  if(alive.length>2&&Math.random()<.16){x.active[p]=false;x.message=NAMES[p]+" packed and left the hand.";}
  else{const cost=x.seen[p]?20:10;const paid=Math.min(cost,x.stacks[p]);x.contrib[p]+=paid;x.stacks[p]-=paid;x.pot+=paid;x.message=NAMES[p]+" stayed "+(x.seen[p]?"seen":"blind")+" and added "+cost+" chips.";if(!x.seen[p]&&Math.random()<.18)x.seen[p]=true;}
  x.turn=(p+1)%4;x.turns++;
  const still=x.active.map((v,i)=>v?i:-1).filter(i=>i>=0);if(still.length===1)return teenFinish(x,still[0]);
  let next=x.turn,skip=0;while(!x.active[next]&&skip++<4)next=(next+1)%4;x.turn=next;
  if(x.turn===0)x.message+=" Your turn. Choose whether to look, stay in, pack, or show.";
  return x;
}
function teenAct(g,action){
  let x={...g,active:[...g.active],seen:[...g.seen],contrib:[...g.contrib],hands:g.hands.map(a=>[...a])};
  if(action==="look"){if(x.seen[0])return x;x.seen[0]=true;x.message="You looked at your cards. Your next stay-in cost is now 20 chips.";return x;}
  if(action==="pack"){x.active[0]=false;x.message="You packed and left this hand.";x.turn=1;return teenAdvance(x);}
  if(action==="play"){const cost=x.seen[0]?20:10;const paid=Math.min(cost,x.stacks[0]);x.contrib[0]+=paid;x.stacks[0]-=paid;x.pot+=paid;x.message="You stayed "+(x.seen[0]?"seen":"blind")+" and added "+cost+" chips.";x.turn=1;return teenAdvance(x);}
  if(action==="show"){const other=x.active.findIndex((v,i)=>i!==0&&v);if(other<0)return x;const winner=cmpRank(x.hands[0],x.hands[other])>=0?0:other;x.message="Showdown against "+NAMES[other]+".";return teenFinish(x,winner,true);}
  if(action==="next")return teenAdvance(x);return x;
}
function dhValue(c){return c.rank==="A"?1:["J","Q","K"].includes(c.rank)?10:Number(c.rank);}
function dhTotal(hand){return hand.reduce((s,c)=>s+dhValue(c),0);}
function newDhumbal(totals=[0,0,0,0],round=1){
  const d=deck(),hands=Array.from({length:4},()=>d.splice(0,5)),discard=[d.pop()];
  return {hands,stock:d,discard,turn:0,phase:"throw",selected:[],drawn:null,drawSource:null,pairThrown:[false,false,false,false],pendingThrow:[],throws:0,round,totals:[...totals],history:[],lastAction:null,message:"Your turn: throw first. After throwing, pick one card. You need to have thrown a pair to pick from the discard pile."};
}
function dhRank(c){return c.rank==="A"?1:RANKS.indexOf(c.rank)+2;}
function dhIsRun(cards){
  if(cards.length<3||!cards.every(c=>c.suit===cards[0].suit))return false;
  const nums=cards.map(dhRank).sort((a,b)=>a-b);
  return nums.every((n,i)=>i===0||n===nums[i-1]+1);
}
function dhGroupType(cards){
  if(cards.length===1)return "Single";
  if(cards.every(c=>c.rank===cards[0].rank)){
    if(cards.length===2)return "Pair";
    if(cards.length===3)return "Three of a kind";
    if(cards.length===4)return "Four of a kind";
  }
  if(dhIsRun(cards))return "Run";
  return null;
}
function validDiscard(cards){return !!dhGroupType(cards);}
function dhResolve(g,caller=null,finisher=null,finalCards=[]){
  const totals=g.hands.map(dhTotal),others=totals.map((v,i)=>i).filter(i=>i!==caller);
  const caught=caller!==null&&others.some(i=>totals[i]<=totals[caller]);
  let winner=finisher!==null?finisher:caller;
  if(finisher===null&&caller===null)winner=totals.indexOf(Math.min(...totals));
  else if(caught)winner=others.reduce((best,i)=>totals[i]<totals[best]?i:best,others[0]);
  const charges=totals.map((v,i)=>i===winner?0:(caught&&i===caller?25:v));
  const roundPoints=[...charges],matchTotals=(g.totals||[0,0,0,0]).map((v,i)=>v+roundPoints[i]);
  return {...g,phase:"done",caller,caught,winner,finisher,finalCards:[...finalCards],finalTotals:totals,charges,roundPoints,matchTotals,message:finisher!==null?NAMES[finisher]+" finished after throwing; remaining hand: "+totals[finisher]+" points.":caller===null?"The stock ran out. The lowest hand wins.":caught?NAMES[caller]+" was caught and takes a 25-point penalty. "+NAMES[winner]+" had the lightest hand.":NAMES[caller]+" called Dhumbal and had the lowest total!"};
}
function dhCall(g,p=0){
  if(!g.hands[p].length||dhTotal(g.hands[p])>5)return {...g,message:"You can finish only with at least one card remaining and a hand total of 5 or less."};
  return dhResolve({...g,discard:[...g.discard,...(g.pendingThrow||[])]},p,null,g.pendingThrow||[]);
}
function dhStartTurn(g,p){
  return {...g,turn:p,phase:"throw",selected:[],drawn:null,drawSource:null};
}
function dhTakeStock(x){
  if(!x.stock.length&&x.discard.length>1){
    const top=x.discard.pop();x.stock=x.discard.splice(0);
    for(let i=x.stock.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x.stock[i],x.stock[j]]=[x.stock[j],x.stock[i]];}
    x.discard=[top];
  }
  return x.stock.pop()||null;
}
function dhWouldImprove(hand,card){
  const next=[...hand,card];
  if(next.some(c=>c.rank===card.rank&&c.id!==card.id))return true;
  for(const suit of SUITS){
    const nums=next.filter(c=>c.suit===suit).map(dhRank).sort((a,b)=>a-b);
    for(let i=0;i<nums.length;i++)for(let j=i+2;j<nums.length;j++){
      const part=nums.slice(i,j+1);
      if(part[part.length-1]-part[0]===part.length-1&&part.includes(dhRank(card)))return true;
    }
  }
  return false;
}
function dhBotTurn(g,p){
  let x={...g,hands:g.hands.map(a=>[...a]),stock:[...g.stock],discard:[...g.discard],pairThrown:[...(g.pairThrown||[false,false,false,false])],selected:[],history:[...(g.history||[])]};
  
  const hand=x.hands[p],groups={};hand.forEach(card=>(groups[card.rank]??=[]).push(card));
  const pairs=Object.values(groups).filter(a=>a.length>=2);
  const candidates=[];
  for(const cards of hand)candidates.push([cards]);
  pairs.forEach(group=>candidates.push(group.slice(0,2)));
  for(const suit of SUITS){
    const suited=hand.filter(card=>card.suit===suit).sort((a,b)=>dhRank(a)-dhRank(b));
    for(let i=0;i<suited.length;i++)for(let j=i+2;j<suited.length;j++){
      const run=suited.slice(i,j+1);if(dhIsRun(run))candidates.push(run);
    }
  }
  const thrown=candidates.sort((a,b)=>{
    const pairBias=(dhGroupType(b)==="Pair"?1:0)-(dhGroupType(a)==="Pair"?1:0);
    return pairBias||b.reduce((sum,card)=>sum+dhValue(card),0)-a.reduce((sum,card)=>sum+dhValue(card),0);
  })[0]||[hand[0]];
  const type=dhGroupType(thrown),ids=new Set(thrown.map(card=>card.id));
  x.hands[p]=hand.filter(card=>!ids.has(card.id));
  if(type==="Pair")x.pairThrown[p]=true;
  x.pendingThrow=thrown;x.throws=(x.throws||0)+1;
  x.lastAction={player:p,draw:null,drawn:null,thrown,type};
  x.history.push(x.lastAction);
  x.message=NAMES[p]+" threw "+thrown.map(cardText).join(", ")+".";
  if(x.hands[p].length>0&&dhTotal(x.hands[p])<=5)return dhResolve({...x,discard:[...x.discard,...thrown]},null,p,thrown);
  const top=x.discard[x.discard.length-1],takeDiscard=!!x.pairThrown[p]&&!!top&&dhWouldImprove(x.hands[p],top)&&Math.random()<.7;
  const drawn=takeDiscard?x.discard.pop():dhTakeStock(x);
  if(!drawn)return dhResolve(x,null);
  x.hands[p].push(drawn);
  x.discard.push(...thrown);x.pendingThrow=[];
  x.lastAction={...x.lastAction,draw:takeDiscard?"discard":"stock",drawn:takeDiscard?drawn:null};
  x.history[x.history.length-1]=x.lastAction;
  x.message+=" "+(takeDiscard?"Picked "+cardText(drawn)+" from the discard pile.":"Picked one card from the deck.");
  if(x.throws>=200)return dhResolve(x,null);
  return dhStartTurn(x,(p+1)%4);
}
function dhBots(g){
  if(g.phase!=="throw"||g.turn===0)return g;
  return dhBotTurn(g,g.turn);
}
function dhDraw(g,fromPile){
  if(g.phase!=="pick"||g.turn!==0)return g;
  if(fromPile&&!g.pairThrown[0])return {...g,message:"You must throw a pair before you can pick a card from the discard pile. Pick from the deck instead."};
  let x={...g,hands:g.hands.map(a=>[...a]),stock:[...g.stock],discard:[...g.discard],pendingThrow:[...(g.pendingThrow||[])],history:[...(g.history||[])]};
  let card;
  if(fromPile&&x.discard.length){card=x.discard.pop();x.drawSource="discard";}
  else{card=dhTakeStock(x);x.drawSource="stock";}
  if(!card)return dhResolve(x,null);
  x.hands[0].push(card);x.drawn=card.id;x.discard.push(...(x.pendingThrow||[]));x.pendingThrow=[];
  if(x.history.length){
    const last=x.history[x.history.length-1];
    if(last.player===0){last.draw=x.drawSource;last.drawn=x.drawSource==="discard"?card:null;}
  }
  x.lastAction={...(x.lastAction||{}),player:0,draw:x.drawSource,drawn:x.drawSource==="discard"?card:null};
  x.message="You picked "+(x.drawSource==="discard"?cardText(card)+" from the discard pile.":"one hidden card from the deck.")+" Your turn is complete.";
  if(x.throws>=200)return dhResolve(x,null);
  return dhStartTurn(x,1);
}
function dhThrow(g){
  if(g.phase!=="throw"||!g.selected.length)return g;
  const cards=g.hands[0].filter(card=>g.selected.includes(card.id)),type=dhGroupType(cards);
  if(!type)return {...g,message:"Invalid throw. Play one card, a same-rank pair/set, or a suited run of 3+ cards."};
  let x={...g,hands:g.hands.map((hand,i)=>i===0?hand.filter(card=>!g.selected.includes(card.id)):[...hand]),discard:[...g.discard],pendingThrow:[...cards],selected:[],drawn:null,drawSource:null,phase:"pick",throws:(g.throws||0)+1,history:[...(g.history||[])]};
  if(type==="Pair")x.pairThrown=[...(g.pairThrown||[false,false,false,false])].map((v,i)=>i===0?true:v);
  x.lastAction={player:0,draw:null,drawn:null,thrown:cards,type};
  x.history.push(x.lastAction);
  x.message="You threw "+type.toLowerCase()+": "+cards.map(cardText).join(", ")+". Now pick one card. Discard-pile picks require a pair thrown earlier.";
  return x;
}
function App(){
  const [mode,setMode]=React.useState("home"),[call,setCall]=React.useState(null),[teen,setTeen]=React.useState(null),[dh,setDh]=React.useState(null),[bid,setBid]=React.useState(3),[help,setHelp]=React.useState(false);
  const dhCelebrated=React.useRef(0);
  React.useEffect(()=>{
    if(mode!=="dh"||!dh||dh.phase!=="done"||dhCelebrated.current===dh.round)return;
    dhCelebrated.current=dh.round;
    try{
      const AudioEngine=window.AudioContext||window.webkitAudioContext;
      if(!AudioEngine)return;
      const ctx=new AudioEngine();
      ctx.resume().then(()=>{
        const now=ctx.currentTime;
        // Original victory fanfare for the Dhumbal table.
        [[523.25,0,.22],[659.25,.2,.22],[783.99,.4,.28],[1046.5,.72,.42],[783.99,1.18,.2],[1046.5,1.42,.55],[1318.51,2.05,.65]].forEach(([frequency,offset,duration])=>{
          const osc=ctx.createOscillator(),gain=ctx.createGain();
          osc.type="triangle";osc.frequency.setValueAtTime(frequency,now+offset);
          gain.gain.setValueAtTime(.0001,now+offset);
          gain.gain.exponentialRampToValueAtTime(.13,now+offset+.03);
          gain.gain.exponentialRampToValueAtTime(.0001,now+offset+duration);
          osc.connect(gain);gain.connect(ctx.destination);
          osc.start(now+offset);osc.stop(now+offset+duration+.03);
        });
        setTimeout(()=>ctx.close().catch(()=>{}),3200);
      }).catch(()=>{});
    }catch(e){}
  },[mode,dh?.phase,dh?.round]);
  const botSoundState=React.useRef("");
  React.useEffect(()=>{
    let signature="";
    if(mode==="call"&&call)signature="call:"+call.phase+":"+call.current+":"+call.trick.length;
    else if(mode==="teen"&&teen)signature="teen:"+teen.phase+":"+teen.turn+":"+teen.turns;
    else if(mode==="dh"&&dh)signature="dh:"+dh.phase+":"+dh.turn+":"+dh.throws;
    if(botSoundState.current&&signature!==botSoundState.current&&
      ((mode==="call"&&call?.phase==="play"&&call.current!==0)||
       (mode==="teen"&&teen?.phase==="play"&&teen.turn!==0)||
       (mode==="dh"&&dh?.phase==="throw"&&dh.turn!==0)))playGameSound("card");
    botSoundState.current=signature;
  },[mode,call?.phase,call?.current,call?.trick.length,teen?.phase,teen?.turn,teen?.turns,dh?.phase,dh?.turn,dh?.throws]);
  React.useEffect(()=>{
    if(mode!=="call"||!call)return;
    if(call.phase==="play"&&call.current!==0){
      const timer=setTimeout(()=>setCall(current=>current&&current.phase==="play"&&current.current!==0?callBots(current):current),720);
      return ()=>clearTimeout(timer);
    }
    if(call.phase==="between"){
      const timer=setTimeout(()=>setCall(current=>current&&current.phase==="between"?{...current,trick:[],phase:"play",current:current.leader,message:current.leader===0?"Your lead. Choose a card.":"The next trick is starting."}:current),1250);
      return ()=>clearTimeout(timer);
    }
  },[mode,call?.phase,call?.current,call?.trick.length]);
  React.useEffect(()=>{
    if(mode!=="teen"||!teen||teen.phase!=="play"||teen.turn===0)return;
    const timer=setTimeout(()=>setTeen(current=>current&&current.phase==="play"&&current.turn!==0?teenAdvance(current):current),850);
    return ()=>clearTimeout(timer);
  },[mode,teen?.phase,teen?.turn,teen?.turns]);
  React.useEffect(()=>{
    if(mode!=="dh"||!dh||dh.phase!=="throw"||dh.turn===0)return;
    const timer=setTimeout(()=>setDh(current=>current&&current.phase==="throw"&&current.turn!==0?dhBots(current):current),850);
    return ()=>clearTimeout(timer);
  },[mode,dh?.phase,dh?.turn,dh?.throws]);
  function startCall(){setCall(freshCall());setMode("call");}
  function startTeen(){setTeen(newTeen());setMode("teen");}
  function nextTeen(){setTeen(newTeen(teen.stacks,teen.round+1));}
  function startDh(){dhCelebrated.current=0;setDh(newDhumbal());setMode("dh");}
  function nextCall(){setCall(freshCall(call.totals,call.round+1));}
  function nextDh(){setDh(newDhumbal(dh.matchTotals||dh.totals,dh.round+1));}
  const top=h("header",{className:"topbar"},h("a",{href:"../index.html#projects",className:"back"},"← Portfolio"),h("div",{className:"brand"},"✦ CARD TABLE"),h("button",{className:"help-toggle",onClick:()=>{playGameSound("tap");setHelp(v=>!v);}},help?"Close guide":"How to play"));
  const home=()=>h("main",{className:"shell"},h("section",{className:"welcome"},
    h("p",{className:"eyebrow"},"THREE CLASSIC GAMES · ONE TABLE"),
    h("h1",null,"Pick a game.",h("br"),"Play your way."),
    h("p",{className:"intro"},"Learn the rules as you go, practise against friendly computer players, and enjoy smooth card animations. No real money, no pressure."),
    h("div",{className:"game-grid"},
      gameTile("♠","Call Break","Bid tricks, follow suits and use spades as trump.","4 players · 13 cards",startCall,"01"),
      gameTile("♥","Teen Patti","Build the strongest three-card hand. Choose blind or seen.","4 players · 3 cards",startTeen,"02"),
      gameTile("♦","Dhumbal","Keep your points low. Draw a card, discard and call at the right time.","4 players · 5 cards",startDh,"03")
    ),
    h("div",{className:"friendly-note"},h("b",null,"NEW TO THESE GAMES?")," Each table includes a short guide and clear turn instructions. All chips and scores are for practice only.")
  ));
  function gameTile(symbol,title,desc,meta,onClick,num){return h("button",{className:"game-tile",onClick:()=>{playGameSound("tap");onClick();}},h("span",{className:"tile-num"},num),h("span",{className:"tile-suit"},symbol),h("strong",null,title),h("p",null,desc),h("small",null,meta),h("span",{className:"tile-play"},"Play game ↗"));}
  const guide=help?h("aside",{className:"guide-pop"},h("b",null,"Quick guide"),h("p",null,"Call Break: win the number of tricks you bid. Spades beat other suits."),
    h("p",null,"Teen Patti: the strongest three-card hand wins. Blind means you have not looked at your cards."),
    h("p",null,"Dhumbal: lower card totals are better. Draw one, discard one or a same-rank set, and call when your hand is low.")):null;
  const header=(name,subtitle,onHome)=>h("div",{className:"game-heading"},h("div",null,h("p",{className:"eyebrow"},subtitle),h("h1",null,name)),h("button",{className:"action ghost",onClick:onHome},"← Game lobby"));
  let screen=null;
  if(mode==="home")screen=home();
  if(mode==="call"&&call){
    const bidding=call.phase==="bid";
    const playable=call.phase==="play"&&call.current===0?legalCall(call.hands[0],call.trick):[];
    const handView=h("div",{className:"hand-area call-hand-area"},
      h("h3",null,bidding?"Your 13 cards · study before bidding":"Your hand · choose a card"),
      h("div",{className:"hand call-hand"},call.hands[0].map(c=>h(Card,{key:c.id,card:c,disabled:!bidding&&!playable.some(x=>x.id===c.id),onClick:bidding?undefined:()=>{playGameSound("throw");setCall(callPlay(call,c));}})))
    );
    screen=h("main",{className:"shell game-screen"},header("Call Break","TRICK-TAKING · SPADE TRUMP",()=>setMode("home")),
      h("section",{className:"table-panel call-arena"},
        h("div",{className:"score-strip"},call.totals.map((v,i)=>h("span",{key:i},NAMES[i]+" · "+v.toFixed(1)))),
        h("div",{className:"call-matchbar"},h("span",null,"ROUND "+call.round+" / 5"),h("span",null,"TRICKS WON "+call.won.reduce((a,b)=>a+b,0)+" / 13"),h("span",null,"CARDS ON TABLE "+call.trick.length+"/4")),
        h("p",{className:"notice",role:"status"},call.message),
        bidding?h("div",{className:"bid-box call-bid-box"},
          h("p",null,"Look at your cards first. How many tricks do you think you can win?"),
          h("div",{className:"bid-controls"},h("input",{type:"range",min:1,max:8,value:Math.min(8,bid),onChange:e=>setBid(Number(e.target.value))}),h("strong",null,bid)),
          h("button",{className:"action primary",onClick:()=>setCall({...call,bids:[bid,...call.bids.slice(1)],phase:"play",current:0,message:"Your bid is "+bid+". You lead the first trick — choose a card."})},"Confirm bid · "+bid)
        ):null,
        h("div",{className:"players call-players"},call.hands.map((hand,i)=>h("div",{className:"player-seat"+(i===0?" you":"")+(call.current===i&&call.phase==="play"?" active":"") ,key:i},h("b",null,NAMES[i]),h("small",null,"BID "+call.bids[i]+" · WON "+call.won[i]),h("small",null,hand.length+" cards left"),h("small",null,call.current===i&&call.phase==="play"?"YOUR TURN":i===0?"YOUR SEAT":"IN THE HAND"),i===0?null:h("div",{className:"back-row"},Array.from({length:Math.min(hand.length,7)},(_,j)=>h(Card,{key:j,card:hand[j],hidden:true,small:true})))))),
        h("div",{className:"trick-zone"},h("span",{className:"zone-label"},"THE TABLE · TRICK "+Math.max(1,14-Math.max(...call.hands.map(hand=>hand.length)))),call.trick.length?call.trick.map(p=>h("div",{className:"trick-play played-card seat-"+p.player+(p.player===call.lastPlayed?" just-played":""),key:p.player},h("small",null,NAMES[p.player]),h(Card,{card:p.card,small:true}))):h("span",{className:"empty-table"},bidding?"Your cards are ready. Place your bid to begin.":"Waiting for the first card…"),call.trickWinner!==undefined&&call.phase==="between"?h("div",{className:"trick-winner"},"✦ "+NAMES[call.trickWinner]+" takes the trick"):null),
        handView,
        call.phase==="play"&&call.current!==0?h("div",{className:"call-auto-status","aria-live":"polite"},h("span",{className:"thinking-dots"},h("i"),h("i"),h("i"))," Other players are playing…"):null,
        call.phase==="roundDone"?h("div",{className:"result-box round-scoreboard"},h("h2",null,"Round "+call.round+" complete"),h("p",{className:"score-caption"},"Every trick is counted. Here is the updated table."),h("div",{className:"score-table-wrap"},h("table",{className:"round-score-table"},h("thead",null,h("tr",null,h("th",null,"Player"),h("th",null,"Bid"),h("th",null,"Won"),h("th",null,"Round"),h("th",null,"Total"))),h("tbody",null,call.points.map((p,i)=>h("tr",{className:i===0?"your-score":""},h("th",null,NAMES[i]),h("td",null,call.bids[i]),h("td",null,call.won[i]),h("td",{className:p>=0?"positive":"negative"},(p>0?"+":"")+p.toFixed(1)),h("td",null,call.totals[i].toFixed(1))))))),call.round<5?h(Action,{onClick:nextCall},"Next deal · "+(call.round+1)+"/5"):h("h2",null,"Match winner: "+NAMES[call.totals.indexOf(Math.max(...call.totals))]),call.round>=5?h(Action,{onClick:startCall,kind:"secondary"},"New match"):null):null
      ),
      h("div",{className:"how-card"},h("b",null,"CALL BREAK · NEPALI TABLE RULES"),h("p",null,"Four players receive 13 cards each. Look at your hand before bidding 1–8 tricks. Spades are always trump."),h("p",null,"1. FOLLOW SUIT: play the exact suit led whenever you have it. Same colour is not enough — hearts and diamonds are different suits."),h("p",null,"2. BEAT WHEN POSSIBLE: if nobody has played a spade, you must play a higher card of the led suit when you hold one. If you cannot beat it, any card of that suit is legal."),h("p",null,"3. TRUMP WHEN VOID: if you have none of the led suit, you must play a spade if you have one. If a spade is already winning, play a higher spade when possible (overtrump). If you cannot overtrump, any card is legal."),h("p",null,"4. WIN THE TRICK: the highest spade wins; if no spade was played, the highest card of the led suit wins. The winner leads next. Make your bid to score it; each extra trick adds 0.1, and missing your bid loses the bid amount."))
    );
  }
  if(mode==="teen"&&teen){
    const alive=teen.active.map((v,i)=>v?i:-1).filter(i=>i>=0);
    const other=alive.find(i=>i!==0);
    screen=h("main",{className:"shell game-screen"},header("Teen Patti","THREE-CARD SHOWDOWN · PRACTICE CHIPS",()=>setMode("home")),
      h("section",{className:"table-panel teen-arena"},
        h("div",{className:"teen-matchbar"},h("span",null,"ROUND "+teen.round),h("span",null,"PRACTICE MATCH · NO REAL MONEY")),h("div",{className:"teen-bankroll"},teen.stacks.map((v,i)=>h("span",{key:i},NAMES[i]+" · "+v+" chips"))),h("div",{className:"pot-pill"},"CENTRE POT · "+teen.pot+" chips"),
        h("p",{className:"notice",role:"status"},teen.message),
        h("div",{className:"players teen-players"},teen.active.map((active,i)=>h("div",{className:"player-seat"+(i===0?" you":"")+(active?"":" folded")+(teen.turn===i&&teen.phase==="play"?" active":"") ,key:i},h("b",null,NAMES[i]),h("small",null,active?(teen.seen[i]?"SEEN":"BLIND")+" · "+teen.contrib[i]+" in":"PACKED"),h("small",null,(teen.stacks[i]||0)+" chips left"),h("small",null,active?(i===0?"YOUR TURN":teen.turn===i?"ACTING NOW":"IN THE HAND"):"OUT"),i===0&&active?h("div",{className:"teen-hand"},teen.hands[0].map(c=>h(Card,{card:c,hidden:!teen.seen[0],small:true}))):h("div",{className:"back-row"},active?Array.from({length:3},(_,j)=>h(Card,{card:{rank:"?",suit:"♠"},hidden:true,small:true})):h("span",null,"Folded"))))),
        teen.phase==="play"&&teen.turn===0?h("div",{className:"teen-actions"},!teen.seen[0]?h(Action,{kind:"secondary",onClick:()=>setTeen(teenAct(teen,"look"))},"👁 Look at cards"):null,h(Action,{onClick:()=>setTeen(teenAct(teen,"play"))},"Stay in · "+(teen.seen[0]?20:10)+" chips"),h(Action,{kind:"danger",onClick:()=>setTeen(teenAct(teen,"pack"))},"Pack / Fold"),alive.length===2?h(Action,{kind:"secondary",onClick:()=>setTeen(teenAct(teen,"show"))},"Show cards"):null):teen.phase==="play"?h("div",{className:"turn-step teen-turn-step"},h("span",{className:"thinking-dots"},h("i"),h("i"),h("i")),h("p",null,NAMES[teen.turn]+" is choosing to stay in or fold…")):null,
        teen.phase==="done"?h("div",{className:"result-box"},h("h2",null,NAMES[teen.lastWinner]+" wins!"),h("p",null,"Pot: "+teen.pot+" practice chips"),teen.hands.map((hand,i)=>h("div",{className:"reveal-hand"},h("b",null,NAMES[i]+(teen.active[i]?"":" · folded")),hand.map(c=>h(Card,{card:c,small:true})),h("small",null,HAND_NAMES[teenRank(hand)[0]]))),h(Action,{onClick:nextTeen},"Next hand →")):null
      ),
      h("div",{className:"how-card"},h("b",null,"HAND RANKINGS · STRONGEST FIRST")," Trail (three same rank) → Pure sequence (same suit, consecutive) → Sequence → Colour (same suit) → Pair → High card. Blind means you have not looked. Seen means you have. Stay in to add practice chips, or pack to leave. This is a simplified friendly version; house rules can differ.")
    );
  }
  if(mode==="dh"&&dh){
    const activeTurn=dh.phase!=="done";
    const opponentSeats=[1,2,3].map(i=>h("div",{className:"dh-seat "+(dh.turn===i&&activeTurn?"active":"") ,key:i},
      h("div",{className:"dh-seat-head"},h("b",null,NAMES[i]),h("span",null,dh.hands[i].length+" cards")),
      h("div",{className:"dh-opponent-cards"},Array.from({length:Math.min(dh.hands[i].length,5)},(_,j)=>h(Card,{key:j,card:dh.hands[i][j],hidden:true,small:true}))),
      h("small",null,dh.phase==="done"?"Total: "+dh.finalTotals[i]:"Hand hidden")
    ));
    const action=dh.lastAction;
    const dhReveal=dh.phase==="done"?h("div",{className:"dh-reveal-grid"},dh.hands.map((hand,i)=>
      h("div",{className:"dh-reveal-player",key:i},
        h("b",null,NAMES[i]+" · hand "+dh.finalTotals[i]+" · round "+(dh.roundPoints[i]>0?"+":"")+dh.roundPoints[i]),
        h("div",{className:"hand"},hand.map(c=>h(Card,{key:c.id,card:c,small:true})))
      )
    )):null;
    const dhResult=dh.phase==="done"?h("div",{className:"result-box dh-result"},
      h("div",{className:"dh-champion"},h("span",{className:"dh-champion-crown"},"♛"),h("small",null,"ROUND CHAMPION"),h("h2",null,NAMES[dh.winner]+" WINS!"),h("p",null,dh.message)),
      dh.finisher!==null?h("div",{className:"dh-final-play"},h("b",null,"FINAL CARD PLAY · "+NAMES[dh.finisher]),h("div",{className:"dh-final-cards"},(dh.finalCards||[]).map(c=>h(Card,{key:c.id,card:c,small:true})))):null,
      dhReveal,
      h("h3",{className:"dh-total-heading"},"MATCH SCORE"),
      h("div",{className:"dh-scoreline result-scores"},dh.matchTotals.map((v,i)=>h("span",{key:i},NAMES[i]+" · "+v+" pts"))),
      h(Action,{onClick:nextDh},"Next round →")
    ):null;
    screen=h("main",{className:"shell game-screen"},header("Dhumbal","NEPALI LOW-COUNT CARD GAME · 4 PLAYERS",()=>setMode("home")),
      h("section",{className:"table-panel dhumbal-arena"},
        h("div",{className:"dh-matchbar"},h("span",null,"ROUND "+dh.round),h("span",null,"TURN "+(dh.throws+1)),h("span",null,"LOWEST TOTAL WINS")),h("div",{className:"dh-scoreline"},dh.totals.map((v,i)=>h("span",{key:i},NAMES[i]+" · "+v+" pts"))),
        h("p",{className:"notice",role:"status"},dh.message),
        h("div",{className:"dh-table-layout"},
          h("div",{className:"dh-seat-top"},opponentSeats[0]),
          h("div",{className:"dh-seat-left"},opponentSeats[1]),
          h("div",{className:"dh-seat-right"},opponentSeats[2]),
          h("div",{className:"dh-felt-centre"},
            h("div",{className:"dh-piles"},
              h("div",{className:"pile"},h("small",null,"DRAW DECK"),h("button",{className:"deck-stack",disabled:dh.phase!=="pick"||dh.turn!==0,onClick:()=>{playGameSound("draw");setDh(dhDraw(dh,false));}},h("span",null,"✦"),h("b",null,dh.stock.length+" left"))),
              h("div",{className:"pile"},h("small",null,"DISCARD PILE"),dh.discard.length?h(Card,{card:dh.discard[dh.discard.length-1],small:true,disabled:dh.phase!=="pick"||dh.turn!==0||!dh.pairThrown[0],onClick:()=>{playGameSound("draw");setDh(dhDraw(dh,true));}}):h("span",null,"Empty"),h("small",null,"TOP CARD"))
            ),
            dh.phase==="done"?h("div",{className:"dh-table-winner","aria-live":"polite"},h("span",{className:"dh-table-winner-crown"},"♛"),h("small",null,"ROUND WINNER"),h("strong",null,NAMES[dh.winner]),h("span",{className:"dh-table-winner-label"},"VICTORY!")):null,
            action?h("div",{className:"dh-last-action"},h("span",null,"LAST MOVE · "+NAMES[action.player]),action.draw==="discard"&&action.drawn?h("div",{className:"dh-drawn-card"},h("small",null,"PICKED UP"),h(Card,{card:action.drawn,small:true})):null,h("div",{className:"dh-move-cards"},action.thrown.map(c=>h(Card,{key:c.id,card:c,small:true}))),h("small",null,(action.type||"Move")+" · "+action.thrown.length+" card"+(action.thrown.length===1?"":"s")+(action.draw==="discard"&&action.drawn?" · from discard":" · blind draw"))):h("div",{className:"dh-last-action empty"}, "Cards thrown by each player appear here")
          ),
          h("div",{className:"dh-seat-bottom "+(dh.turn===0&&activeTurn?"active":"")},
            h("div",{className:"dh-seat-head"},h("b",null,"YOU"),h("span",null,dh.hands[0].length+" cards · "+dhTotal(dh.hands[0])+" points")),
            h("div",{className:"dh-you-backs"},h("span",null,"YOUR HAND"),
              h("div",{className:"hand dh-hand"},dh.hands[0].map(c=>h(Card,{key:c.id,card:c,selected:dh.selected.includes(c.id),disabled:dh.phase!=="throw",onClick:()=>setDh({...dh,selected:dh.selected.includes(c.id)?dh.selected.filter(id=>id!==c.id):[...dh.selected,c.id]})})))
            )
          )
        ),
        h("div",{className:"dh-control-row"},
          dh.turn===0&&dh.phase!=="done"?h("div",{className:"dh-action-dock"},
            h("div",{className:"dh-action-side dh-action-play"},
              h("b",{className:"dh-action-heading"},"THROW FIRST · THEN PICK"),
              h("div",{className:"dh-action-buttons"},
                h(Action,{onClick:()=>{playGameSound("throw");setDh(dhThrow(dh));},disabled:dh.phase!=="throw"||!validDiscard(dh.hands[0].filter(c=>dh.selected.includes(c.id)))},"Throw selected"),
                h(Action,{onClick:()=>setDh(dhDraw(dh,false)),disabled:dh.phase!=="pick"},"Pick from deck"),
                h(Action,{kind:"secondary",onClick:()=>setDh(dhDraw(dh,true)),disabled:dh.phase!=="pick"||!dh.discard.length||!dh.pairThrown[0]},"Pick discard"),
                dh.phase==="throw"?h(Action,{kind:"ghost",onClick:()=>setDh({...dh,selected:[]}),disabled:!dh.selected.length},"Clear"):null
              ),
              h("small",null,dh.phase==="throw"?"Select a card, pair, set or run and throw it first.":dh.pairThrown[0]?"Now pick from the deck or discard pile.":"Now pick from the deck. A discard-pile pick unlocks after you throw a pair.")
            ),
            h("div",{className:"dh-action-side dh-action-finish"},
              h("b",{className:"dh-action-heading"},"FINISH / REVEAL ALL"),
              h(Action,{kind:"secondary",onClick:()=>setDh(dhCall(dh,0)),disabled:dh.phase!=="pick"||dh.hands[0].length===0||dhTotal(dh.hands[0])>5},"Finish & Show Cards · "+dhTotal(dh.hands[0])+" pts"),
              h("small",null,dh.hands[0].length>0&&dhTotal(dh.hands[0])<=5?"Ready when you are — press Finish to reveal every player’s hand.":"Finish becomes available when your remaining hand is 5 points or less.")
            )
          ):null,
          dh.phase==="throw"&&dh.turn!==0?h("div",{className:"dh-turn-controls opponent-turn"},h("span",{className:"thinking-dots"},h("i"),h("i"),h("i")),h("span",null,NAMES[dh.turn]+" is taking a turn…")):null
        ),
        dh.history&&dh.history.length?h("div",{className:"dh-history"},h("b",null,"ROUND PLAY-BY-PLAY"),h("div",{className:"dh-history-list"},dh.history.slice(-8).reverse().map((m,i)=>h("div",{className:"dh-history-item",key:i},h("strong",null,NAMES[m.player]),h("span",null,m.type+" · "+m.thrown.map(cardText).join(" ")),h("small",null,m.draw==="discard"&&m.drawn?"Picked "+cardText(m.drawn):"Drew blind"))))):null,
        dhResult,
      ),
      h("div",{className:"how-card"},h("b",null,"DHUMBAL (JHYAP) · COMPLETE RULES"),
        h("p",null,h("strong",null,"Goal. "),"Keep your hand total as low as possible. Each player starts with five cards. You can finish only when at least one card remains and the total value of your remaining hand is 5 points or less. Emptying your hand alone does not win."),
        h("p",null,h("strong",null,"Card values. "),"Ace = 1; 2–10 = printed value; J, Q and K = 10 each. No trumps. This table uses a five-point call limit and a 25-point caught-call penalty."),
        h("p",null,h("strong",null,"Finish rule. "),"After throwing, if your remaining hand is 5 points or less, the Finish button becomes available. You decide when to press it; the game does not reveal your cards automatically. When you finish, all four players’ hands are revealed and the round ends."),
        h("p",null,h("strong",null,"Your turn. "),"First throw a valid card or group from your hand. Only after throwing, pick exactly one card. You may pick from the face-down deck at any time; you may pick the top discard only after you have thrown a pair (two cards of the same rank) during the game."),
        h("p",null,h("strong",null,"Valid throws. "),"Throw one card; two, three or four cards of the same rank; or a run of at least three consecutive cards of the same suit. A–2–3 is valid. Q–K–A and mixed-suit runs are not valid in this version."),
        h("p",null,h("strong",null,"Important restriction. "),"You must have thrown a pair before you are allowed to pick a previously discarded card from another player. Your own just-thrown cards are added to the discard pile only after you pick."),
        h("p",null,h("strong",null,"Calling and penalty. "),"When you call, all hands are revealed. You win only if every other player has a higher total. If anyone ties or beats your total, your call is caught and you receive 25 points; the lowest-hand opponent wins."),
        h("p",null,h("strong",null,"Scoring. "),"The round winner adds 0 points. Every other player adds their remaining hand value; a caught caller adds 25 instead of their hand value. Scores accumulate, so the lowest match score is best."),
        h("p",null,h("strong",null,"End of stock. "),"If the stock runs out and nobody calls, all hands are compared and the lowest hand wins. Some families use different call limits or court-card values.")
      )
    );
  }
  return h(React.Fragment,null,top,guide,screen);
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));