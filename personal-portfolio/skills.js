(() => {
  "use strict";
  const h = React.createElement;
  const groups = [
    {number:"01",icon:"⌘",title:"Front-end",description:"Building responsive, accessible interfaces with a focus on structure and detail.",tags:["HTML","CSS","Responsive UI"]},
    {number:"02",icon:"⌁",title:"Programming",description:"Adding behaviour, handling data and creating useful interactions.",tags:["JavaScript","React","REST APIs"]},
    {number:"03",icon:"⎇",title:"Developer workflow",description:"Organising code, tracking changes and checking the quality of my work.",tags:["Git","GitHub","Browser DevTools"]}
  ];
  function SkillCard({item}) {
    return h("article",{className:"skill-card"},
      h("span",{className:"skill-number"},item.number),
      h("div",{className:"skill-icon","aria-hidden":"true"},item.icon),
      h("h3",null,item.title),
      h("p",null,item.description),
      h("div",{className:"skill-tags"},item.tags.map(tag=>h("span",{key:tag},tag)))
    );
  }
  function SkillsApp() {
    return h("div",{className:"skills-grid"},
      groups.map(item=>h(SkillCard,{key:item.number,item}))
    );
  }
  const root=document.getElementById("reactSkillsRoot");
  if(root) ReactDOM.createRoot(root).render(h(SkillsApp));
})();