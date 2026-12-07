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
    return h(React.Fragment,null,
      h("section",{className:"page-heading"},h("p",{className:"eyebrow"},"TASK 3 · EXERCISES 01–04"),h("h1",null,"Task 3: Study Guide Exercises (1–4)"),h("p",{className:"intro"},"These are hands-on labs, not reading cards. Open an exercise to interact with a real route, form, URL parameter or nested layout.")),
      h("div",{className:"router-studio-grid"},
        h("section",{className:"panel router-task"},h("p",{className:"eyebrow"},"EXERCISE 01"),h("h2",null,"Link vs anchor"),h("p",null,"Change pages two ways and compare whether component state survives."),h("div",{className:"route-result"},h("span",null,"What you will test"),h("strong",null,"State preservation")),h(Router.Link,{className:"button primary",to:"/task3/exercise-1"},"Start exercise 01 →")),
        h("section",{className:"panel router-task"},h("p",{className:"eyebrow"},"EXERCISE 02"),h("h2",null,"Review locator with useParams"),h("p",null,"Choose a product and review, then open /products/:productId/reviews/:reviewId."),h("div",{className:"route-result"},h("span",null,"What you will test"),h("strong",null,"Dynamic route values")),h(Router.Link,{className:"button primary",to:"/task3/exercise-2"},"Start exercise 02 →")),
        h("section",{className:"panel router-task"},h("p",{className:"eyebrow"},"EXERCISE 03"),h("h2",null,"Programmatic navigation: push vs replace"),h("p",null,"Submit a form, choose push or replace, then use Back to compare the browser history."),h("div",{className:"route-result"},h("span",null,"What you will test"),h("strong",null,"History stack")),h(Router.Link,{className:"button primary",to:"/task3/exercise-3"},"Start exercise 03 →")),
        h("section",{className:"panel router-task"},h("p",{className:"eyebrow"},"EXERCISE 04"),h("h2",null,"Nested layouts with Outlet"),h("p",null,"Keep a shared parent layout visible while Overview, Activities and Settings render as child routes."),h("div",{className:"route-result"},h("span",null,"What you will test"),h("strong",null,"Persistent parent layout")),h(Router.Link,{className:"button primary",to:"/task3/exercise-4"},"Start exercise 04 →"))
      )
    );
  }
  window.Week13Extras = {CourseCatalog:CourseCatalog,CourseDetail:CourseDetail,RouterStudio:RouterStudio};
})();