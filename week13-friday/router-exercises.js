/* Week 13.2 Friday — additional React Router coursework */
(function () {
  const React=window.React, Router=window.ReactRouterDOM, h=React.createElement;
  const {useState}=React;
  const {Link,NavLink,useParams,useNavigate,useSearchParams,useLocation}=Router;

  const courses=[
    {id:"react-foundations",code:"WEB 201",title:"React Foundations",level:"Beginner",duration:"4 weeks",description:"Build reusable interfaces with components, props, state and events.",topics:["Components","Props","useState","Events"]},
    {id:"router-and-navigation",code:"WEB 214",title:"Routing & Navigation",level:"Intermediate",duration:"2 weeks",description:"Create a multi-page single-page application with nested and dynamic routes.",topics:["Routes","Link / NavLink","useParams","Outlet"]},
    {id:"api-development",code:"WEB 225",title:"Working with APIs",level:"Intermediate",duration:"3 weeks",description:"Load remote data, handle loading and errors, and build responsive data views.",topics:["fetch","useEffect","JSON","Error states"]},
    {id:"interface-design",code:"WEB 110",title:"Interface Design",level:"Beginner",duration:"2 weeks",description:"Use layout, spacing, typography and accessible interaction patterns.",topics:["CSS","Responsive layout","Accessibility","Design systems"]}
  ];

  function CourseCatalog(){
    const [params,setParams]=useSearchParams();
    const query=(params.get("q")||"").toLowerCase();
    const level=params.get("level")||"All";
    const filtered=courses.filter(c=>(level==="All"||c.level===level)&&(c.title+" "+c.description+" "+c.topics.join(" ")).toLowerCase().includes(query));
    function update(key,value){const next=new URLSearchParams(params);if(value&&value!=="All")next.set(key,value);else next.delete(key);setParams(next,{replace:true});}
    return h(React.Fragment,null,
      h("section",{className:"page-heading"},h("p",{className:"eyebrow"},"EXERCISE 02 · DYNAMIC COURSE CATALOG"),h("h1",null,"Course directory"),h("p",{className:"intro"},"Browse a small course catalogue. Search and level filters are stored in the URL, and every course has its own dynamic detail route.")),
      h("div",{className:"course-toolbar"},h("input",{className:"search-input",type:"search",value:params.get("q")||"",placeholder:"Search courses or topics…","aria-label":"Search courses",onChange:e=>update("q",e.target.value)}),
        h("select",{value:level,onChange:e=>update("level",e.target.value),"aria-label":"Filter by level"},["All","Beginner","Intermediate"].map(x=>h("option",{key:x,value:x},x)))),
      h("p",{className:"result-count","role":"status"},filtered.length+" courses found"),
      h("div",{className:"course-grid"},filtered.map(c=>h("article",{className:"panel course-card",key:c.id},
        h("div",{className:"course-code"},c.code+" · "+c.level),h("h2",null,c.title),h("p",null,c.description),
        h("div",{className:"course-meta"},h("span",null,c.duration),h("span",null,c.topics.length+" topics")),
        h("ul",{className:"tags"},c.topics.map(t=>h("li",{key:t},t))),
        h(Link,{className:"button primary",to:"/courses/"+c.id},"View course →")))),
      filtered.length===0&&h("div",{className:"empty-state"},"No courses match. Clear the search or choose another level."));
  }

  function CourseDetail(){
    const {courseId}=useParams(), navigate=useNavigate();
    const course=courses.find(c=>c.id===courseId);
    if(!course)return h("section",{className:"panel course-detail"},h("p",{className:"eyebrow"},"404 · COURSE NOT FOUND"),h("h1",null,"Course unavailable"),h("p",null,"That course ID does not match a catalogue record."),h(Link,{className:"button primary",to:"/courses"},"Back to courses"));
    return h("article",{className:"course-detail"},
      h("button",{className:"button",onClick:()=>navigate(-1)},"← Back"),
      h("p",{className:"eyebrow"},course.code+" · "+course.level),
      h("h1",null,course.title),h("p",{className:"intro"},course.description),
      h("div",{className:"case-grid"},h("section",{className:"panel"},h("h2",null,"Course overview"),h("p",null,"Estimated duration: "+course.duration),h("p",null,"This detail page is matched using the courseId URL parameter.")),
        h("section",{className:"panel"},h("h2",null,"What you will practise"),h("ul",{className:"timeline"},course.topics.map(t=>h("li",{key:t},t))))),
      h("div",{className:"actions"},h(Link,{className:"button primary",to:"/courses"},"Browse other courses"),h(Link,{className:"button",to:"/router-studio"},"Open Router Studio")));
  }

  function RouterStudio(){
    const [route,setRoute]=useState("/about");
    const [active,setActive]=useState("overview");
    const [params,setParams]=useSearchParams();
    const navigate=useNavigate(), location=useLocation();
    const [destination,setDestination]=useState("/courses");
    const [replace,setReplace]=useState(false);
    const [answers,setAnswers]=useState({});
    const studyQuestions=[
      {q:"Which hook reads a dynamic route segment such as /courses/:courseId?",options:["useLocation()","useParams()","useNavigate()"],answer:"useParams()",why:"useParams() returns the values matched from dynamic URL segments."},
      {q:"Which component renders the matched child route inside a parent layout?",options:["<Outlet />","<Link />","<Routes />"],answer:"<Outlet />",why:"Outlet is the placeholder where a matched nested child route is rendered."},
      {q:"Which hook navigates after an event or form submission?",options:["useSearchParams()","useNavigate()","useParams()"],answer:"useNavigate()",why:"useNavigate() returns a function for programmatic navigation."},
      {q:"Which hook reads and updates query-string values such as ?topic=router?",options:["useSearchParams()","useLocation()","useOutletContext()"],answer:"useSearchParams()",why:"useSearchParams() reads and updates URL query parameters."}
    ];
    const examples=["/","/about","/courses","/courses/react-foundations","/unknown"];
    const match=route==="/"?"Home":route==="/about"?"About":route==="/courses"?"Course list":route.startsWith("/courses/")?"Course details": "Not found";
    const q=params.get("topic")||"routing";
    const nested=location.pathname.includes("/nested/");
    function setTopic(value){const next=new URLSearchParams(params);if(value)next.set("topic",value);else next.delete("topic");setParams(next,{replace:true});}
    return h(React.Fragment,null,
      h("section",{className:"page-heading"},h("p",{className:"eyebrow"},"EXERCISES 01–04 · REACT ROUTER"),h("h1",null,"Router Studio"),h("p",{className:"intro"},"A hands-on set of route matching, navigation, URL parameter, search parameter, history and nested-route activities. Change the controls and inspect the route behaviour.")),
      h("div",{className:"router-studio-grid"},
        h("section",{className:"panel router-task"},h("div",{className:"lab-intro"},h("span",{className:"lab-number"},"01"),h("div",null,h("h2",null,"Route matching"),h("p",null,"Choose a URL and identify the page selected by the route table."))),
          h("label",{className:"task-label",htmlFor:"route-match"},"Test path"),h("select",{id:"route-match",value:route,onChange:e=>setRoute(e.target.value)},examples.map(x=>h("option",{key:x,value:x},x))),
          h("div",{className:"route-result"},h("span",null,"Matched element"),h("strong",null,match)),
          h("pre",{className:"lab-code"},"<Routes>\\n  <Route path=\\"/\\" element={<Home />} />\\n  <Route path=\\"/about\\" element={<About />} />\\n  <Route path=\\"/courses/:courseId\\" element={<CourseDetail />} />\\n  <Route path=\\"*\\" element={<NotFound />} />\\n</Routes>")),
        h("section",{className:"panel router-task"},h("div",{className:"lab-intro"},h("span",{className:"lab-number"},"02"),h("div",null,h("h2",null,"Link and NavLink"),h("p",null,"Move between child pages and observe the active navigation state."))),
          h("nav",{className:"studio-tabs","aria-label":"Sample navigation"},["overview","lessons","resources"].map(x=>h(NavLink,{key:x,to:"/router-studio?tab="+x,onClick:()=>setActive(x),className:active===x?"active":""},x))),
          h("p",{className:"lab-observation"},"Selected tab: "+active+". NavLink can apply an active class to the current destination."),
          h("div",{className:"actions"},h(Link,{className:"button",to:"/practice"},"Compare Link vs anchor"))),
        h("section",{className:"panel router-task"},h("div",{className:"lab-intro"},h("span",{className:"lab-number"},"03"),h("div",null,h("h2",null,"Dynamic URL parameters"),h("p",null,"Open a course detail page and read its courseId from the URL."))),
          h("div",{className:"actions"},courses.slice(0,3).map(c=>h(Link,{key:c.id,className:"button",to:"/courses/"+c.id},c.title))),
          h("p",{className:"lab-observation"},"The detail component uses useParams() to look up the matching course.")),
        h("section",{className:"panel router-task"},h("div",{className:"lab-intro"},h("span",{className:"lab-number"},"04"),h("div",null,h("h2",null,"Search parameters"),h("p",null,"Change a query value and watch the URL update without a full page reload."))),
          h("label",{className:"task-label",htmlFor:"topic-query"},"Topic in query string"),h("input",{id:"topic-query",value:q,onChange:e=>setTopic(e.target.value),placeholder:"Enter a topic"}),
          h("p",{className:"lab-observation"},"Current query value: "+q),
          h("pre",{className:"lab-code"},"const [searchParams, setSearchParams] = useSearchParams();\\nsearchParams.get('topic');")),
        h("section",{className:"panel router-task"},h("div",{className:"lab-intro"},h("span",{className:"lab-number"},"05"),h("div",null,h("h2",null,"Programmatic navigation"),h("p",null,"Use navigate() to move to a chosen route, with push or replace history behaviour."))),
          h("label",{className:"task-label",htmlFor:"destination"},"Destination"),h("select",{id:"destination",value:destination,onChange:e=>setDestination(e.target.value)},["/","/about","/courses","/router-studio"].map(x=>h("option",{key:x,value:x},x))),
          h("label",{className:"toggle-line"},h("input",{type:"checkbox",checked:replace,onChange:e=>setReplace(e.target.checked)})," Replace current history entry"),
          h("button",{className:"button primary",onClick:()=>navigate(destination,{replace})},"Navigate →")),
        h("section",{className:"panel router-task"},h("div",{className:"lab-intro"},h("span",{className:"lab-number"},"06"),h("div",null,h("h2",null,"Nested route layout"),h("p",null,"Open a shared parent layout and switch between its child views."))),
          h("div",{className:"nested-preview"},h("strong",null,"Workspace parent"),h("span",null,nested?"Nested child route is active":"The child view renders inside the shared Outlet")),
          h("div",{className:"actions"},h(Link,{className:"button primary",to:"/practice/layout"},"Open nested workspace"))),
        h("section",{className:"panel router-task"},h("div",{className:"lab-intro"},h("span",{className:"lab-number"},"07"),h("div",null,h("h2",null,"Fallback and not-found routes"),h("p",null,"Test a path that does not exist and return safely to a valid page."))),
          h("div",{className:"actions"},h(Link,{className:"button",to:"/this-route-does-not-exist"},"Open invalid route"),h(Link,{className:"button primary",to:"/"},"Return home")),
          h("p",{className:"lab-observation"},"A wildcard route (*) catches unmatched paths and displays the 404 page."))),
      h("section",{className:"panel study-check"},h("p",{className:"eyebrow"},"EXERCISE 03 · ROUTER STUDY GUIDE"),h("h2",null,"Check your understanding"),
        h("p",null,"Answer all four questions about the React Router tools used in this project."),
        studyQuestions.map((item,index)=>h("div",{className:"study-question",key:index},
          h("h3",null,(index+1)+". "+item.q),
          h("div",{className:"study-options"},item.options.map(option=>h("button",{key:option,type:"button",className:"button","aria-pressed":answers[index]===option,onClick:()=>setAnswers(current=>({...current,[index]:option}))},option))),
          answers[index]&&h("p",{className:"lab-observation","role":"status"},answers[index]===item.answer?"Correct. "+item.why:"Not quite. Review the route concept and try again."))),
        h("p",{className:"result-count"},Object.keys(answers).filter(key=>answers[key]===studyQuestions[Number(key)].answer).length+" / 4 correct")));
  }

  window.Week13Extras={CourseCatalog,CourseDetail,RouterStudio};
})();