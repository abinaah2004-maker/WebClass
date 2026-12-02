(() => {
  "use strict";
  const h = React.createElement;
  const scriptUrl = document.currentScript ? document.currentScript.src : location.href;
  const portfolioBase = new URL("./", scriptUrl);
  const gameLink = new URL("card-table/", portfolioBase).href;
  const koreanLink = new URL("demos/korean/", portfolioBase).href;

  const projects = [
    {
      number: "01", category: "games", type: "TRICK-TAKING CARD GAME", year: "2026",
      title: "Call Break",
      description: "A four-player card game against bots. Check your hand, place a bid, then play tricks in turn and try to meet your target.",
      technologies: ["React", "Game Logic", "Card AI"],
      link: gameLink, linkText: "Play Call Break ↗", visual: "visual-cards",
      artwork: h("div",{className:"cards-art call-break-art"},h("i"),h("i"),h("i"),h("b",null,"♠")),
      caption: "BID / PLAY / WIN"
    },
    {
      number: "02", category: "games", type: "BLUFFING CARD GAME", year: "2026",
      title: "Teen Patti",
      description: "Play a classic three-card showdown with bot opponents. Choose when to play, stay in or fold, then compare hands.",
      technologies: ["React", "Game Logic", "Animations"],
      link: gameLink, linkText: "Play Teen Patti ↗", visual: "visual-korean",
      artwork: h("div",{className:"hangul-art teen-patti-art"},"A",h("span",null,"♠")),
      caption: "READ / RISK / REVEAL"
    },
    {
      number: "03", category: "games", type: "NEPALI CARD GAME", year: "2026",
      title: "Dhumbal",
      description: "A turn-based card game where you draw, throw valid sets and runs, and aim to finish with a hand total of five or less.",
      technologies: ["React", "Game Rules", "Bot Turns"],
      link: gameLink, linkText: "Play Dhumbal ↗", visual: "visual-planner",
      artwork: h("div",{className:"planner-art dhumbal-art"},h("span",null,"LOWEST HAND WINS"),h("strong",null,"Draw."),h("strong",null,"Throw."),h("strong",null,"Finish.")),
      caption: "THINK / DISCARD / FINISH"
    },
    {
      number: "04", category: "learning", type: "PERSONAL LEARNING APP", year: "IN PROGRESS",
      title: "Learn Korean With Me",
      description: "A practical Korean-learning app concept with everyday scenarios, useful expressions and interactive lessons.",
      technologies: ["React", "JavaScript", "Learning UI"],
      link: koreanLink, linkText: "Try a lesson ↗", visual: "visual-memory",
      artwork: h("div",{className:"memory-symbols korean-symbols"},["가","나","다"].map((symbol,i)=>h("b",{key:i},symbol))),
      caption: "LEARN A LITTLE EVERY DAY"
    }
  ];

  const allTechnologies = [...new Set(projects.flatMap(project => project.technologies))].sort();
  const params = new URLSearchParams(location.search);
  const requestedTech = params.get("tech");
  const initialTech = requestedTech && allTechnologies.includes(requestedTech) ? requestedTech : "all";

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
          h("a",{href:project.link},project.linkText)
        )
      )
    );
  }

  function ProjectsApp() {
    const [filter,setFilter] = React.useState("all");
    const [tech,setTech] = React.useState(initialTech);

    React.useEffect(() => {
      const syncFromUrl = () => {
        const value = new URLSearchParams(location.search).get("tech");
        setTech(value && allTechnologies.includes(value) ? value : "all");
      };
      window.addEventListener("popstate", syncFromUrl);
      return () => window.removeEventListener("popstate", syncFromUrl);
    }, []);

    const visibleProjects = React.useMemo(
      () => projects.filter(project =>
        (filter === "all" || project.category === filter) &&
        (tech === "all" || project.technologies.includes(tech))
      ),
      [filter,tech]
    );

    function chooseTech(value) {
      setTech(value);
      const url = new URL(location.href);
      if (value === "all") url.searchParams.delete("tech");
      else url.searchParams.set("tech", value);
      history.pushState({}, "", url);
    }

    const categoryFilters = [
      {id:"all",label:"All projects"},
      {id:"games",label:"Games"},
      {id:"learning",label:"Learning"}
    ];

    return h(React.Fragment,null,
      h("div",{className:"project-toolbar reveal visible"},
        h("div",{className:"filter-group",role:"group","aria-label":"Filter by project type"},
          categoryFilters.map(item=>h("button",{
            key:item.id,type:"button",
            className:"filter-button"+(filter===item.id?" active":""),
            "aria-pressed":String(filter===item.id),
            onClick:()=>setFilter(item.id)
          },item.label))
        ),
        h("span",{className:"project-count","aria-live":"polite"},
          "Showing "+visibleProjects.length+(visibleProjects.length===1?" project":" projects")
        )
      ),
      h("div",{className:"technology-filter"},
        h("div",{className:"technology-filter-heading"},
          h("span",null,"FILTER BY TECHNOLOGY"),
          h("span",null,"Choose a tool to narrow the list")
        ),
        h("div",{className:"filter-group",role:"group","aria-label":"Filter by technology"},
          [ "all", ...allTechnologies ].map(value=>h("button",{
            key:value,type:"button",
            className:"filter-button tech-filter-button"+(tech===value?" active":""),
            "aria-pressed":String(tech===value),
            onClick:()=>chooseTech(value)
          },value==="all"?"All technologies":value))
        )
      ),
      h("div",{className:"projects-grid"},
        visibleProjects.length
          ? visibleProjects.map(project=>h(ProjectCard,{key:project.number,project}))
          : h("p",{className:"empty-projects",role:"status"},"No projects match both filters. Try another technology or project type.")
      )
    );
  }

  const root=document.getElementById("reactProjectsRoot");
  if(root) ReactDOM.createRoot(root).render(h(ProjectsApp));
})();