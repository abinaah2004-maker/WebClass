(function () {
  const React = window.React;
  const Router = window.ReactRouterDOM;
  if (!React || !Router) { window.Week13Extras = {}; return; }
  const h = React.createElement;
  const useState = React.useState;
  const courses = [
    {id:"react-foundations",title:"React Foundations",level:"Beginner",topics:["Components","Props","State"]},
    {id:"router-and-navigation",title:"Routing and Navigation",level:"Intermediate",topics:["Routes","Link","NavLink","useParams"]},
    {id:"api-development",title:"Working with APIs",level:"Intermediate",topics:["fetch","useEffect","JSON"]}
  ];
  function CourseCatalog() {
    const pair = Router.useSearchParams();
    const params = pair[0], setParams = pair[1];
    const q = (params.get("q") || "").toLowerCase();
    const level = params.get("level") || "All";
    const shown = courses.filter(c => (level === "All" || c.level === level) && (c.title + c.topics.join(" ")).toLowerCase().includes(q));
    return h(React.Fragment,null,
      h("section",{className:"page-heading"},h("p",{className:"eyebrow"},"EXERCISE 02"),h("h1",null,"Course directory"),h("p",{className:"intro"},"Search courses, filter by level and open a dynamic course detail page.")),
      h("div",{className:"course-toolbar"},
        h("input",{className:"search-input",value:params.get("q") || "",placeholder:"Search courses",onChange:e=>{const n=new URLSearchParams(params);if(e.target.value)n.set("q",e.target.value);else n.delete("q");setParams(n,{replace:true});}}),
        h("select",{value:level,onChange:e=>{const n=new URLSearchParams(params);if(e.target.value==="All")n.delete("level");else n.set("level",e.target.value);setParams(n,{replace:true});}},["All","Beginner","Intermediate"].map(v=>h("option",{key:v,value:v},v)))),
      h("p",{className:"result-count"},shown.length+" courses found"),
      h("div",{className:"course-grid"},shown.map(c=>h("article",{className:"panel course-card",key:c.id},h("p",{className:"course-code"},c.level),h("h2",null,c.title),h("ul",{className:"tags"},c.topics.map(t=>h("li",{key:t},t))),h(Router.Link,{className:"button primary",to:"/courses/"+c.id},"View course"))))
    );
  }
  function CourseDetail() {
    const p = Router.useParams();
    const c = courses.find(x=>x.id===p.courseId);
    if (!c) return h("section",{className:"panel"},h("h1",null,"Course not found"),h(Router.Link,{to:"/courses"},"Back to courses"));
    return h("section",{className:"course-detail"},h("p",{className:"eyebrow"},"COURSE DETAILS"),h("h1",null,c.title),h("p",null,"This page reads courseId from the URL using useParams()."),h("ul",{className:"timeline"},c.topics.map(t=>h("li",{key:t},t))),h(Router.Link,{className:"button primary",to:"/courses"},"All courses"));
  }
  function RouterStudio() {
    const [path,setPath] = useState("/");
    const [answer,setAnswer] = useState({});
    const [destination,setDestination] = useState("/courses");
    const [replace,setReplace] = useState(false);
    const navigate = Router.useNavigate();
    const pair = Router.useSearchParams(), params = pair[0], setParams = pair[1];
    const questions = [
      ["Which hook reads dynamic route values?",["useLocation()","useParams()","useNavigate()"],"useParams()"],
      ["Which component displays a nested child route?",["<Outlet />","<Link />","<Routes />"],"<Outlet />"],
      ["Which hook navigates after an event?",["useSearchParams()","useNavigate()","useParams()"],"useNavigate()"],
      ["Which hook reads query-string values?",["useSearchParams()","useLocation()","useParams()"],"useSearchParams()"]
    ];
    const matched = path==="/"?"Home":path==="/about"?"About":path==="/courses"?"Course list":path.indexOf("/courses/")===0?"Course detail":"404 page";
    const topic = params.get("topic") || "router";
    return h(React.Fragment,null,
      h("section",{className:"page-heading"},h("p",{className:"eyebrow"},"EXERCISES 01-04"),h("h1",null,"Router Studio"),h("p",{className:"intro"},"Seven practical React Router activities and a short study guide.")),
      h("div",{className:"router-studio-grid"},
        h("section",{className:"panel router-task"},h("h2",null,"01 / Route matching"),h("select",{value:path,onChange:e=>setPath(e.target.value)},["/","/about","/courses","/courses/react-foundations","/missing"].map(v=>h("option",{key:v,value:v},v))),h("p",{className:"lab-observation"},"Matched page: "+matched),h("pre",{className:"lab-code"},"Route path: /courses/:courseId")),
        h("section",{className:"panel router-task"},h("h2",null,"02 / Link and NavLink"),h("p",null,"Try active navigation links."),h("nav",{className:"studio-tabs"},h(Router.NavLink,{to:"/",end:true},"Home"),h(Router.NavLink,{to:"/about"},"About"),h(Router.NavLink,{to:"/courses"},"Courses"))),
        h("section",{className:"panel router-task"},h("h2",null,"03 / Dynamic parameters"),h("p",null,"Open a detail page and read courseId with useParams()."),courses.map(c=>h(Router.Link,{key:c.id,className:"button",to:"/courses/"+c.id},c.title))),
        h("section",{className:"panel router-task"},h("h2",null,"04 / Search parameters"),h("input",{value:topic,onChange:e=>{const n=new URLSearchParams(params);n.set("topic",e.target.value);setParams(n,{replace:true});}}),h("p",{className:"lab-observation"},"Query value: "+topic)),
        h("section",{className:"panel router-task"},h("h2",null,"05 / Programmatic navigation"),h("select",{value:destination,onChange:e=>setDestination(e.target.value)},["/","/about","/courses","/router-studio"].map(v=>h("option",{key:v,value:v},v))),h("label",{className:"toggle-line"},h("input",{type:"checkbox",checked:replace,onChange:e=>setReplace(e.target.checked)})," Replace history entry"),h("button",{className:"button primary",onClick:()=>navigate(destination,{replace})},"Navigate")),
        h("section",{className:"panel router-task"},h("h2",null,"06 / Nested routes"),h("p",null,"The workspace demonstrates a parent layout with child routes."),h(Router.Link,{className:"button",to:"/practice/layout"},"Open workspace")),
        h("section",{className:"panel router-task"},h("h2",null,"07 / Fallback route"),h("p",null,"Test the wildcard route."),h(Router.Link,{className:"button",to:"/invalid-route"},"Open 404"))
      ),
      h("section",{className:"panel study-check"},h("p",{className:"eyebrow"},"EXERCISE 03 / STUDY GUIDE"),h("h2",null,"Check your understanding"),
        questions.map((item,i)=>h("div",{className:"study-question",key:i},h("h3",null,(i+1)+". "+item[0]),h("div",{className:"study-options"},item[1].map(option=>h("button",{className:"button",type:"button",key:option,"aria-pressed":answer[i]===option,onClick:()=>setAnswer(old=>Object.assign({},old,{[i]:option}))},option))),answer[i]?h("p",{className:"lab-observation"},answer[i]===item[2]?"Correct.":"Not quite. Try again."):null)),
        h("p",{className:"result-count"},Object.keys(answer).filter(i=>answer[i]===questions[Number(i)][2]).length+" / 4 correct"))
    );
  }
  window.Week13Extras = {CourseCatalog:CourseCatalog,CourseDetail:CourseDetail,RouterStudio:RouterStudio};
})();