(() => {
  "use strict";
  const h = React.createElement;

  const projects = [
    {
      number: "01", category: "interactive", type: "COLLABORATIVE GAME", year: "2026",
      title: "Memory Match",
      description: "A browser-based matching game with multiple play modes, timed challenges and hints, developed as a team project.",
      technologies: ["JavaScript", "Game UI"],
      link: "https://github.com/abinaah2004-maker/WebClass/tree/main/teamproject",
      linkText: "View source ↗", visual: "visual-memory",
      artwork: h("div", {className:"memory-symbols"}, ["✳","◈","✦","◉"].map((symbol,i)=>h("b",{key:i},symbol))),
      caption: "MATCH / THINK / WIN"
    },
    {
      number: "02", category: "learning", type: "PERSONAL CONCEPT", year: "IN PROGRESS",
      title: "Learn Korean With Me",
      description: "A learning-app concept for practising practical Korean through everyday scenarios, vocabulary and interactive lessons.",
      technologies: ["Learning UI", "React", "JavaScript"],
      link: "demos/korean/", linkText: "Try lesson ↗", visual: "visual-korean",
      artwork: h("div",{className:"hangul-art"},"가",h("span",null,"나다")),
      caption: "LEARN A LITTLE EVERY DAY"
    },
    {
      number: "03", category: "interactive", type: "COURSE PROJECT", year: "2026",
      title: "Study Planner",
      description: "A task-planning experience for organising study goals, tracking progress and keeping tasks in one place.",
      technologies: ["JavaScript", "Local Storage"],
      link: "https://github.com/abinaah2004-maker/WebClass/tree/main/week10/projects/study-planner",
      linkText: "View source ↗", visual: "visual-planner",
      artwork: h("div",{className:"planner-art"},h("span",null,"YOUR NEXT MOVE"),h("strong",null,"Plan."),h("strong",null,"Focus."),h("strong",null,"Grow.")),
      caption: "MAKE TIME COUNT"
    },
    {
      number: "04", category: "interactive", type: "INTERACTIVE CARD GAME HUB", year: "2026",
      title: "Card Table",
      description: "Play Call Break, Teen Patti and Dhumbal against friendly bots, with beginner-friendly rules and animated cards.",
      technologies: ["React", "JavaScript", "Game Logic"],
      link: "card-table/", linkText: "Play all 3 games ↗", visual: "visual-cards",
      artwork: h("div",{className:"cards-art"},h("i"),h("i"),h("i"),h("b",null,"♠ ♥ ♦")),
      caption: "THREE GAMES · ONE TABLE"
    }
  ];

  function ProjectCard({project}) {
    return h("article",{className:"project-card"},
      h("div",{className:"project-visual "+project.visual},
        h("span",{className:"visual-index"},project.number),
        project.artwork,
        h("span",{className:"visual-caption"},project.caption)
      ),
      h("div",{className:"project-info"},
        h("div",{className:"project-meta"},h("span",null,project.type),h("span",null,project.year)),
        h("h3",null,project.title),
        h("p",null,project.description),
        h("div",{className:"project-bottom"},
          h("div",{className:"tech-list"},project.technologies.map(tech=>h("span",{key:tech},tech))),
          h("a",{href:project.link,target:"_blank",rel:"noreferrer"},project.linkText)
        )
      )
    );
  }

  function ProjectsApp() {
    const [filter,setFilter] = React.useState("all");
    const visibleProjects = React.useMemo(
      ()=>projects.filter(project=>filter==="all"||project.category===filter),
      [filter]
    );
    const filters = [
      {id:"all",label:"All work",count:"04"},
      {id:"interactive",label:"Interactive"},
      {id:"learning",label:"In progress"}
    ];
    return h(React.Fragment,null,
      h("div",{className:"project-toolbar reveal visible"},
        h("div",{className:"filter-group",role:"group","aria-label":"Filter projects"},
          filters.map(item=>h("button",{
            key:item.id,type:"button",
            className:"filter-button"+(filter===item.id?" active":""),
            "aria-pressed":String(filter===item.id),
            onClick:()=>setFilter(item.id)
          },item.label,item.count?h("span",null,item.count):null))
        ),
        h("span",{className:"project-count","aria-live":"polite"},
          "Showing "+visibleProjects.length+(visibleProjects.length===1?" project":" projects")
        )
      ),
      h("div",{className:"projects-grid"},
        visibleProjects.map(project=>h(ProjectCard,{key:project.number,project}))
      )
    );
  }

  const root=document.getElementById("reactProjectsRoot");
  if(root) ReactDOM.createRoot(root).render(h(ProjectsApp));
})();