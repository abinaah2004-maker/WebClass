(() => {
  "use strict";
  const h = React.createElement;
  const lessons = [
    {topic:"At work",ko:"잠시 쉬어도 돼요?",pron:"jamsi swieodo dwaeyo?",en:"May I take a short break?",choices:["May I take a short break?","Where is the bus stop?","I have finished eating.","How much is this?"],correct:0},
    {topic:"At a shop",ko:"이거 얼마예요?",pron:"igeo eolmayeyo?",en:"How much is this?",choices:["Please wait a moment.","How much is this?","I am going to school.","It is very delicious."],correct:1},
    {topic:"Everyday",ko:"천천히 말씀해 주세요.",pron:"cheoncheonhi malsseumhae juseyo.",en:"Please speak slowly.",choices:["Please speak slowly.","I don't understand Korean.","Where do you live?","Can I pay by card?"],correct:0},
    {topic:"At a restaurant",ko:"물 좀 주세요.",pron:"mul jom juseyo.",en:"Please give me some water.",choices:["I would like rice.","Please give me some water.","I am full.","What time is it?"],correct:1},
    {topic:"At school",ko:"숙제가 언제까지예요?",pron:"sukjega eonjeggajiyeyo?",en:"When is the homework due?",choices:["Where is the classroom?","I am a student.","When is the homework due?","Can you help me?"],correct:2}
  ];

  function App() {
    const [index,setIndex] = React.useState(0);
    const [chosen,setChosen] = React.useState(null);
    const [answers,setAnswers] = React.useState([]);
    const [mode,setMode] = React.useState("learn");
    const [finished,setFinished] = React.useState(false);
    const lesson = lessons[index];
    const score = answers.filter((answer,i)=>answer===lessons[i].correct).length;

    function choose(choice) {
      if(chosen!==null || finished) return;
      setChosen(choice);
      setAnswers(current=>{const next=current.slice();next[index]=choice;return next;});
    }
    function next() {
      if(index===lessons.length-1) {setFinished(true);return;}
      setIndex(current=>current+1);
      setChosen(null);
    }
    function restart() {
      setIndex(0);setChosen(null);setAnswers([]);setFinished(false);setMode("quiz");
    }
    function changeMode(nextMode) {
      setMode(nextMode);
      if(nextMode==="quiz") {setIndex(0);setChosen(null);setAnswers([]);setFinished(false);}
    }

    const top = h("div",{className:"top"},
      h("div",null,h("p",{className:"eyebrow"},"PRACTICAL KOREAN · MINI LESSON"),
        h("h1",null,"Learn Korean",h("br"),"With Me")),
      h("a",{href:"../../index.html#projects"},"← Back to portfolio")
    );
    const tabs = h("div",{className:"tabs"},
      h("button",{type:"button",className:"tab "+(mode==="learn"?"active":""),onClick:()=>changeMode("learn")},"Learn"),
      h("button",{type:"button",className:"tab "+(mode==="quiz"?"active":""),onClick:()=>changeMode("quiz")},"Quick quiz")
    );

    let content;
    if(mode==="quiz" && finished) {
      content=h("div",{className:"quiz-result"},
        h("p",{className:"small"},"QUIZ COMPLETE"),
        h("div",{className:"sentence"},score+" / "+lessons.length),
        h("p",{className:"translation"},score===lessons.length?"Perfect score! 잘했어요.":"Good practice! Review the lessons and try again."),
        h("button",{type:"button",className:"btn",onClick:restart},"Try again")
      );
    } else if(mode==="learn") {
      content=h(React.Fragment,null,
        h("div",{className:"sentence"},lesson.ko),
        h("div",{className:"pron"},lesson.pron),
        h("p",{className:"translation"},lesson.en),
        h("p",{className:"small"},"Say the Korean sentence aloud, then move to the next lesson.")
      );
    } else {
      content=h(React.Fragment,null,
        h("p",{className:"muted"},"What does this sentence mean?"),
        h("div",{className:"sentence"},lesson.ko),
        h("div",{className:"pron"},lesson.pron),
        h("div",{className:"options"},lesson.choices.map((choice,n)=>
          h("button",{type:"button",key:n,className:"option "+(chosen===null?"":n===lesson.correct?"good":n===chosen?"bad":""),onClick:()=>choose(n),disabled:chosen!==null},choice)
        )),
        chosen!==null?h("div",{className:"answer",role:"status"},chosen===lesson.correct?"Correct! 잘했어요.":"Not quite. The correct meaning is: "+lesson.en):null
      );
    }

    const controls = mode==="learn" ?
      h("div",{className:"actions"},
        h("button",{type:"button",className:"btn",onClick:()=>{setIndex(current=>(current+1)%lessons.length);setChosen(null);}},index===lessons.length-1?"Start again":"Next lesson →")
      ) :
      !finished ? h("div",{className:"actions"},
        h("button",{type:"button",className:"btn",onClick:next,disabled:chosen===null},index===lessons.length-1?"See result":"Next question →"),
        h("span",{className:"small"}, "Score: "+score+" / "+(index+1))
      ) : null;

    return h("main",{className:"app"},top,
      h("section",{className:"panel"},tabs,
        h("p",{className:"small"},"LESSON "+(index+1)+" / "+lessons.length+" · "+lesson.topic.toUpperCase()),
        h("div",{className:"progress"},h("span",{style:{width:((index+1)/lessons.length*100)+"%"}})),
        content,controls,
        h("p",{className:"small"},"Tip: read the Korean, practise the pronunciation, and try to remember the English meaning.")
      )
    );
  }
  ReactDOM.createRoot(document.getElementById("root")).render(h(App));
})();