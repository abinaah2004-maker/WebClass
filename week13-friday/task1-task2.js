/* Week 13 Friday — Task 1 portfolio router and Task 2 course catalogue.
   Both are real nested React Router applications mounted inside the Week 13 shell. */
(function () {
  const React = window.React;
  const Router = window.ReactRouterDOM;
  if (!React || !Router) { window.Week13Tasks = {}; return; }
  const h = React.createElement;
  const displayUrl = (location) => 'abinaah2004-maker.github.io/WebClass/week13-friday/#' + location.pathname + location.search;
  const { useState } = React;
  const { Routes, Route, Link, NavLink, Outlet, useParams, useNavigate, useSearchParams, useLocation } = Router;
  const projects = (window.Week13Data && window.Week13Data.projects) || [];

  /* TASK 1 — Portfolio mini-app */
  function T1Layout() {
    const location = useLocation();
    return h("div", { className: "t12-app t12-portfolio" },
      h("header", { className: "t12-app-head" },
        h(Link, { className: "t12-brand", to: "." }, "AL", h("span", null, ".")),
        h("nav", { className: "t12-nav", "aria-label": "Task 1 portfolio navigation" },
          [[".", "Home", true], ["about", "About"], ["projects", "Projects"], ["contact", "Contact"]].map(([to, label, end]) =>
            h(NavLink, { key: label, to, end: !!end }, label)))),
      h("div", { className: "t12-address" }, h("span", null, "LIVE ROUTE"), h("code", null, displayUrl(location))),
      h("main", { className: "t12-app-body" }, h(Outlet)),
      h("footer", { className: "t12-app-foot" }, "ABINASH LAMICHHANE · TASK 1 ROUTER DEMO"));
  }
  function T1Home() {
    return h("section", { className: "t12-page" },
      h("p", { className: "t12-kicker" }, "COMPUTER ENGINEERING · GACHON UNIVERSITY"),
      h("h2", null, "Hello, I’m Abinash."),
      h("p", null, "I build interactive web projects, practical learning tools and small games while developing my frontend skills."),
      h("div", { className: "t12-actions" }, h(Link, { className: "t12-primary", to: "projects" }, "Explore projects"), h(Link, { className: "t12-quiet", to: "contact" }, "Contact")),
      h("div", { className: "t12-stat-row" }, [["05", "Featured projects"], ["04", "Core technologies"], ["01", "Learning journey"]].map(([n, label]) => h("div", { key: label }, h("strong", null, n), h("span", null, label)))));
  }
  function T1About() {
    return h("section", { className: "t12-page" },
      h("p", { className: "t12-kicker" }, "ABOUT"),
      h("h2", null, "Learning through building."),
      h("p", null, "I’m a Computer Engineering student at Gachon University. My current focus is creating clear interfaces and understanding how React components, state and routes work together."),
      h("div", { className: "t12-skill-list" }, ["HTML", "CSS", "JavaScript", "React", "React Router", "Git"].map(x => h("span", { key: x }, x))));
  }
  function T1Projects() {
    const [params,setParams] = useSearchParams();
    const query = (params.get("q") || "").trim().toLowerCase();
    const tag = params.get("tag") || "All";
    const sort = params.get("sort") || "featured";
    const tags = ["All","React","JavaScript","API","CSS"];
    const visible = projects.filter(p => (tag === "All" || p.tech.includes(tag)) && (p.name+" "+p.summary+" "+p.type+" "+p.status).toLowerCase().includes(query))
      .sort((a,b) => sort === "name" ? a.name.localeCompare(b.name) : sort === "status" ? a.status.localeCompare(b.status) : projects.indexOf(a)-projects.indexOf(b));
    function update(key,value) { const next = new URLSearchParams(params); if(value && !(key==="tag" && value==="All")) next.set(key,value); else next.delete(key); setParams(next,{replace:true}); }
    return h("section",{className:"t12-page t12-projects-advanced"},
      h("p",{className:"t12-kicker"},"PROJECT INDEX · ROUTE-AWARE FILTERS"),
      h("div",{className:"t12-directory-heading"},h("div",null,h("h2",null,"Selected work."),h("p",null,"Search, filter and sort the project collection. Every choice is reflected in the URL, so this view can be shared or restored.")),h("span",{className:"t12-directory-total"},String(visible.length).padStart(2,"0"),h("small",null,"MATCHES"))),
      h("label",{className:"t12-search"},"Search projects",h("input",{type:"search",value:params.get("q")||"",placeholder:"Search games, React, APIs…",onChange:e=>update("q",e.target.value)})),
      h("div",{className:"t12-filter-row"},h("div",{className:"t12-chips",role:"group","aria-label":"Filter projects by technology"},tags.map(t=>h("button",{key:t,type:"button","aria-pressed":tag===t,onClick:()=>update("tag",t)},t))),
        h("label",{className:"t12-sort"},"SORT BY",h("select",{value:sort,onChange:e=>update("sort",e.target.value)},h("option",{value:"featured"},"Featured"),h("option",{value:"name"},"Name A–Z"),h("option",{value:"status"},"Project status")))),
      h("p",{className:"t12-count","role":"status"},visible.length+" of "+projects.length+" projects · "+(tag==="All"?"all technologies":tag)),
      visible.length?h("div",{className:"t12-project-grid"},visible.map((p,i)=>h("article",{className:"t12-project t12-project-enhanced",key:p.id},
        h("div",{className:"t12-project-topline"},h("span",{className:"t12-project-type"},p.type),h("span",{className:"t12-project-number"},"0"+(i+1))),
        h("h3",null,p.name),h("p",null,p.summary),
        h("div",{className:"t12-skill-list"},p.tech.map(t=>h("span",{key:t},t))),
        h("div",{className:"t12-project-bottom"},h("span",{className:"t12-project-status"},p.status),h(Link,{to:p.id},"Explore project ↗"))))):
        h("p",{className:"t12-empty"},"No projects match these filters. Clear the search or choose All."),
      h("button",{type:"button",className:"t12-quiet t12-reset",onClick:()=>setParams({})},"Reset all filters ↺"));
  }
  function T1ProjectDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const project = projects.find(p => p.id === id);
    const index = projects.findIndex(p => p.id === id);
    if (!project) return h("section", { className: "t12-page" }, h("p", { className: "t12-kicker" }, "PROJECT LOOKUP"), h("h2", null, "Project not found"), h("p", null, "There is no project with ID “" + id + "”."), h(Link, { to: "../projects" }, "Back to projects"));
    const next = projects[(index + 1) % projects.length];
    return h("section", { className: "t12-page" },
      h("button", { type: "button", className: "t12-quiet t12-back", onClick: () => navigate(-1) }, "← Back"),
      h("p", { className: "t12-kicker" }, project.type + " · " + project.status),
      h("h2", null, project.name),
      h("p", null, project.summary),
      h("div", { className: "t12-detail-panel" }, h("strong", null, "What I worked on"), h("p", null, project.role), h("strong", null, "What I learned"), h("p", null, project.lesson)),
      h("div", { className: "t12-skill-list" }, project.tech.map(t => h("span", { key: t }, t))),
      h("p", { className: "t12-param" }, "Dynamic route parameter: ", h("code", null, "id = " + id)),
      h("div", { className: "t12-actions" }, project.demo && h("a", { className: "t12-primary", href: project.demo, target: "_blank", rel: "noopener noreferrer" }, "Open live demo ↗"), next && h(Link, { className: "t12-quiet", to: "../projects/" + next.id }, "Next project →")));
  }
  function T1Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState("");
    function change(e) { setForm(v => Object.assign({}, v, { [e.target.name]: e.target.value })); }
    function submit(e) {
      e.preventDefault();
      const next = {};
      if (!form.name.trim()) next.name = "Enter your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
      if (form.message.trim().length < 10) next.message = "Write at least 10 characters.";
      setErrors(next);
      if (Object.keys(next).length) return;
      setSent(form.name.trim());
      setForm({ name: "", email: "", message: "" });
    }
    return h("section", { className: "t12-page" },
      h("p", { className: "t12-kicker" }, "CONTROLLED FORM"),
      h("h2", null, "Let’s connect."),
      sent && h("p", { className: "t12-success", role: "status" }, "Thanks, " + sent + "! This demo stores no data and sends no email."),
      h("form", { className: "t12-form", onSubmit: submit, noValidate: true },
        [["name", "Name", "text"], ["email", "Email", "email"]].map(([name, label, type]) => h("label", { key: name }, label,
          h("input", { name, type, value: form[name], onChange: change, "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? "t12-error-" + name : undefined }),
          errors[name] && h("small", { id: "t12-error-" + name }, errors[name]))),
        h("label", null, "Message", h("textarea", { name: "message", rows: 4, value: form.message, onChange: change, "aria-invalid": !!errors.message, "aria-describedby": errors.message ? "t12-error-message" : undefined })),
        errors.message && h("small", { id: "t12-error-message" }, errors.message),
        h("button", { className: "t12-primary", type: "submit" }, "Validate and submit")));
  }
  function T1NotFound() {
    return h("section", { className: "t12-page" }, h("p", { className: "t12-kicker" }, "404 · TASK 1"), h("h2", null, "This page doesn’t exist."), h("p", null, "The portfolio router could not match this address."), h(Link, { className: "t12-primary", to: "/task1" }, "Return home"));
  }
  function Task1PortfolioLab() {
    return h("section", { className: "t12-task" },
      h("header", { className: "t12-task-heading" }, h("p", { className: "eyebrow" }, "WEEK 13.2 · TASK 1"), h("h1", null, "Portfolio router"), h("p", null, "A working mini portfolio with a shared layout, URL filters, dynamic project details, a validated form and a 404 route.")),
      h("div", { className: "t12-task-toolbar" }, h("span", null, "TRY A ROUTE"), [[".", "Home"], ["about", "About"], ["projects", "Projects"], ["projects/call-break", "Project detail"], ["contact", "Contact"], ["missing-page", "404"]].map(([to, label]) => h(Link, { key: label, to, className: "t12-route-chip" }, label))),
      h(Routes, null,
        h(Route, { element: h(T1Layout) },
          h(Route, { index: true, element: h(T1Home) }),
          h(Route, { path: "about", element: h(T1About) }),
          h(Route, { path: "projects", element: h(T1Projects) }),
          h(Route, { path: "projects/:id", element: h(T1ProjectDetail) }),
          h(Route, { path: "contact", element: h(T1Contact) }),
          h(Route, { path: "*", element: h(T1NotFound) }))));
  }

  /* TASK 2 — Five-course catalogue mini-app */
  const courses = [
    { id: "react-foundations", code: "FE · 101", title: "React Foundations", level: "Beginner", duration: "3 weeks", topics: ["Components", "Props", "State"], summary: "Build interfaces from small, reusable components and manage changing data." },
    { id: "router-navigation", code: "FE · 204", title: "Routing and Navigation", level: "Intermediate", duration: "2 weeks", topics: ["Routes", "Link", "NavLink", "useParams"], summary: "Connect URL paths to pages and create navigation that responds to the current route." },
    { id: "api-development", code: "WEB · 215", title: "Working with APIs", level: "Intermediate", duration: "3 weeks", topics: ["fetch", "useEffect", "JSON"], summary: "Request remote data and represent loading, success, empty and error states." },
    { id: "accessible-interfaces", code: "UX · 120", title: "Accessible Interfaces", level: "Beginner", duration: "2 weeks", topics: ["Semantic HTML", "Labels", "Keyboard"], summary: "Design interfaces that can be understood and operated with different input methods." },
    { id: "state-patterns", code: "FE · 230", title: "State and UI Patterns", level: "Advanced", duration: "4 weeks", topics: ["Context", "Derived state", "Forms"], summary: "Organize shared state and build predictable interactive workflows." }
  ];
  function T2Layout() {
    const location = useLocation();
    return h("div", { className: "t12-app t12-catalog" },
      h("header", { className: "t12-app-head" },
        h(Link, { className: "t12-brand", to: "." }, "C", h("span", null, "·")),
        h("nav", { className: "t12-nav", "aria-label": "Course catalogue navigation" },
          [[".", "Home", true], ["courses", "Courses"], ["about", "About"]].map(([to, label, end]) => h(NavLink, { key: label, to, end: !!end }, label)))),
      h("div", { className: "t12-address" }, h("span", null, "CATALOGUE ROUTE"), h("code", null, displayUrl(location))),
      h("main", { className: "t12-app-body" }, h(Outlet)),
      h("footer", { className: "t12-app-foot" }, "COURSE CATALOGUE · ROUTE DEMONSTRATION"));
  }
  function T2Home() {
    return h("section", { className: "t12-page t12-catalog-home" },
      h("p", { className: "t12-kicker" }, "LEARN · BUILD · REPEAT"),
      h("h2", null, "A clearer path to your next skill."),
      h("p", null, "Browse five short courses covering React, routing, APIs, accessibility and UI state."),
      h("div", { className: "t12-actions" }, h(Link, { className: "t12-primary", to: "courses" }, "Browse all courses"), h(Link, { className: "t12-quiet", to: "about" }, "About this catalogue")),
      h("div", { className: "t12-stat-row" }, [["05", "Courses"], ["03", "Levels"], ["16", "Learning topics"]].map(([n, label]) => h("div", { key: label }, h("strong", null, n), h("span", null, label)))));
  }
  function T2Courses() {
    const [params,setParams] = useSearchParams();
    const level = params.get("level") || "All";
    const query = (params.get("q") || "").trim().toLowerCase();
    const sort = params.get("sort") || "title";
    const shown = courses.filter(c => (level==="All" || c.level===level) && (c.title+" "+c.topics.join(" ")+" "+c.summary).toLowerCase().includes(query))
      .sort((a,b)=>sort==="duration"?parseInt(a.duration)-parseInt(b.duration):sort==="level"?["Beginner","Intermediate","Advanced"].indexOf(a.level)-["Beginner","Intermediate","Advanced"].indexOf(b.level):a.title.localeCompare(b.title));
    function update(key,value){const next=new URLSearchParams(params);if(value && !(key==="level"&&value==="All"))next.set(key,value);else next.delete(key);setParams(next,{replace:true});}
    return h("section",{className:"t12-page t12-courses-advanced"},
      h("p",{className:"t12-kicker"},"COURSE DIRECTORY · LIVE QUERY STATE"),
      h("div",{className:"t12-directory-heading"},h("div",null,h("h2",null,"Find your next course."),h("p",null,"Combine keyword search, difficulty and sorting. The URL stores the current catalogue view.")),h("span",{className:"t12-directory-total"},String(shown.length).padStart(2,"0"),h("small",null,"RESULTS"))),
      h("div",{className:"t12-course-filters"},
        h("label",null,"Search title or topic",h("input",{type:"search",value:params.get("q")||"",onChange:e=>update("q",e.target.value),placeholder:"Try “state”, “React” or “JSON”"})),
        h("label",null,"Difficulty",h("select",{value:level,onChange:e=>update("level",e.target.value)},["All","Beginner","Intermediate","Advanced"].map(x=>h("option",{key:x},x)))),
        h("label",null,"Sort results",h("select",{value:sort,onChange:e=>update("sort",e.target.value)},h("option",{value:"title"},"Title A–Z"),h("option",{value:"level"},"Difficulty"),h("option",{value:"duration"},"Shortest first")))),
      h("p",{className:"t12-count","role":"status"},shown.length+" of "+courses.length+" courses · filters saved in URL"),
      shown.length?h("div",{className:"t12-course-grid"},shown.map((c,i)=>h("article",{className:"t12-course t12-course-enhanced",key:c.id},
        h("div",{className:"t12-course-top"},h("span",null,c.code),h("span",null,c.level)),
        h("span",{className:"t12-course-index"},"COURSE 0"+(i+1)),
        h("h3",null,c.title),h("p",null,c.summary),
        h("div",{className:"t12-skill-list"},c.topics.map(t=>h("span",{key:t},t))),
        h("div",{className:"t12-course-meta"},h("span",null,"◷ "+c.duration),h(Link,{className:"t12-course-link",to:c.id},"Open syllabus ↗"))))):
        h("p",{className:"t12-empty"},"No courses match this combination. Try another search or difficulty."),
      h("button",{type:"button",className:"t12-quiet t12-reset",onClick:()=>setParams({})},"Reset catalogue ↺"));
  }
  function T2CourseDetail() {
    const { id } = useParams();
    const course = courses.find(c => c.id === id);
    if (!course) return h("section", { className: "t12-page" }, h("p", { className: "t12-kicker" }, "COURSE LOOKUP"), h("h2", null, "Course not found"), h(Link, { to: "../courses" }, "Back to courses"));
    return h("section", { className: "t12-page t12-course-detail" },
      h(Link, { className: "t12-quiet", to: "../courses" }, "← All courses"),
      h("p", { className: "t12-kicker" }, course.code + " · " + course.level),
      h("h2", null, course.title),
      h("p", null, course.summary),
      h("div", { className: "t12-detail-panel" }, h("strong", null, "Course outline"), h("ul", null, course.topics.map(t => h("li", { key: t }, t))), h("p", null, "Estimated duration: " + course.duration)),
      h("p", { className: "t12-param" }, "Dynamic route parameter: ", h("code", null, "id = " + id)));
  }
  function T2About() {
    return h("section", { className: "t12-page" }, h("p", { className: "t12-kicker" }, "ABOUT THE CATALOGUE"), h("h2", null, "Small steps, useful skills."), h("p", null, "This mini application demonstrates a multi-page catalogue with nested routes, active navigation, dynamic course IDs and a not-found page. Use the route shortcuts above to explore each screen."));
  }
  function T2NotFound() {
    return h("section", { className: "t12-page" }, h("p", { className: "t12-kicker" }, "404 · TASK 2"), h("h2", null, "That catalogue page is missing."), h(Link, { className: "t12-primary", to: "/task2" }, "Return to catalogue home"));
  }
  function Task2CatalogLab() {
    return h("section", { className: "t12-task" },
      h("header", { className: "t12-task-heading" }, h("p", { className: "eyebrow" }, "WEEK 13.2 · TASK 2"), h("h1", null, "Course catalogue"), h("p", null, "A five-course mini application with Home, Courses, Course Details, About and a working 404 route.")),
      h("div", { className: "t12-task-toolbar" }, h("span", null, "QUICK ROUTES"), [[".", "Home"], ["courses", "Courses"], ["courses/react-foundations", "Course detail"], ["about", "About"], ["not-a-route", "404"]].map(([to, label]) => h(Link, { key: label, to, className: "t12-route-chip" }, label))),
      h(Routes, null,
        h(Route, { element: h(T2Layout) },
          h(Route, { index: true, element: h(T2Home) }),
          h(Route, { path: "courses", element: h(T2Courses) }),
          h(Route, { path: "courses/:id", element: h(T2CourseDetail) }),
          h(Route, { path: "about", element: h(T2About) }),
          h(Route, { path: "*", element: h(T2NotFound) }))));
  }

  window.Week13Tasks = { Task1PortfolioLab, Task2CatalogLab };
})();