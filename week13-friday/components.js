/* Week 13 Friday — reusable React presentation components */
(function(){
  const React=window.React;
  const Link=window.ReactRouterDOM&&window.ReactRouterDOM.Link;
  if(!React||!Link) return;
  const h=React.createElement;
function PageHeading({eyebrow,title,children}){return h('header',{className:'page-heading'},h('p',{className:'eyebrow'},eyebrow),h('h1',null,title,h('span',null,'.')),children&&h('p',{className:'intro'},children));}
function ProjectCard({project,returnSearch}){const routeState={fromProjects:true,returnSearch};return h('article',{className:'project-card'},h('div',{className:'project-art','data-color':project.color},h('img',{src:'./assets/'+project.id+'.svg',alt:project.name+' project artwork',loading:'lazy'}),h('small',null,project.type)),h('div',{className:'project-body'},h('div',{className:'project-meta'},h('span',{className:'project-status'},project.status),h('span',{className:'project-kind'},project.type)),h('h2',null,h(Link,{to:'/projects/'+project.id,state:routeState},project.name)),h('p',null,project.summary),h('ul',{className:'tags'},project.tech.map(t=>h('li',{key:t},t))),h('div',{className:'project-actions'},project.demo&&h('a',{className:'demo-link',href:project.demo,target:'_blank',rel:'noopener noreferrer'},'Live demo ↗'),h(Link,{className:'text-link',to:'/projects/'+project.id,state:routeState},'Explore project ↗'))));}
function CodeSample({children}){return h('pre',{className:'lab-code'},h('code',null,children));}
function LabIntro({number,title,question}){return h('div',{className:'lab-intro'},h('span',{className:'lab-number'},number),h('div',null,h('h2',null,title),h('p',null,question)));}
function Exercise({number,title,question,children}){return h('section',{className:'panel routing-panel'},h(LabIntro,{number,title,question}),children);}
  window.Week13Components={PageHeading,ProjectCard,CodeSample,LabIntro,Exercise};
})();
