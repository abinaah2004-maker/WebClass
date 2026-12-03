/* Week 13 Friday — React Router portfolio and practice studio */
(function () {
  const root = document.getElementById('root');
  const React = window.React;
  const ReactDOM = window.ReactDOM;
  const Router = window.ReactRouterDOM;
  if (!root || !React || !ReactDOM || !Router) {
    if (root) root.innerHTML = '<main class="boot-error"><p class="eyebrow">Application startup</p><h1>The React app could not start.</h1><p>One of the React or React Router libraries did not load. Refresh after the page finishes deploying.</p></main>';
    return;
  }
  const {useState,useEffect} = React;
  const {HashRouter,Routes,Route,Link,NavLink,Outlet,useLocation,useNavigate,useParams,useSearchParams,useOutletContext} = Router;
  const h = React.createElement;

  const projects = [
    {id:'memory-match',name:'Memory Match',type:'Team game',mark:'MM',color:'coral',tech:['JavaScript','CSS'],summary:'A timed matching game built around card state, combo scoring and a two-player duel.',role:'Worked on the game experience, interface flow and the way a round starts, progresses and resets.',lesson:'A restart must clear both the deck and any pending reveal. Handling that edge case keeps one round from leaking into the next.',demo:'https://abinaah2004-maker.github.io/WebClass/teamproject/',source:'https://github.com/abinaah2004-maker/WebClass/tree/main/teamproject'},
    {id:'learn-korean',name:'Learn Korean With Me',type:'Learning experience',mark:'KR',color:'blue',tech:['React','JavaScript','CSS'],summary:'A scenario-based learning space for useful Korean at work, school, shops and everyday situations.',role:'Designed the chapter flow around short conversations, sentence building, vocabulary and practical speaking prompts.',lesson:'A useful learning interface needs clear progression and examples that learners can reuse outside the app.'},
    {id:'call-break',name:'Call Break',type:'Card game',mark:'CB',color:'gold',tech:['JavaScript','CSS'],summary:'A trick-taking card game concept with bidding, player hands and sequential turns.',role:'Planned the table layout, visible hand, bidding phase and turn-by-turn bot play.',lesson:'Players should understand whose turn it is and why a move is valid without having to guess.'},
    {id:'bookfinder',name:'BookFinder',type:'API exploration',mark:'BK',color:'blue',tech:['React','API'],summary:'A catalogue search interface for discovering books and browsing available details.',role:'Explored search states and a clean result layout for records returned by an external API.',lesson:'Network-driven screens need loading, empty and error states as well as successful results.'},
    {id:'studyhub',name:'StudyHub',type:'Productivity concept',mark:'SH',color:'coral',tech:['React','CSS'],summary:'A compact student workspace for organizing tasks, notes and study sessions.',role:'Grouped related tools into a consistent workspace with reusable interface patterns.',lesson:'A clear information hierarchy makes a small tool easier to use as features grow.'}
  ];
  const technologies = ['API','CSS','JavaScript','React'];
  const products = [
    {id:'42',name:'Monitor III headphones',label:'Audio',reviews:[{id:'7',rating:5,title:'Sound for the commute',body:'A sample review about noise cancellation, comfort and everyday listening.'},{id:'12',rating:4,title:'Long editing sessions',body:'A sample review about comfort during long video and coding sessions.'}]},
    {id:'108',name:'Studio keyboard',label:'Desk gear',reviews:[{id:'3',rating:4,title:'A quieter desk',body:'A sample review about key feel and a quieter workspace.'},{id:'8',rating:5,title:'Shortcut workflow',body:'A sample review about shortcuts while editing and writing code.'}]},
    {id:'256',name:'Portable SSD',label:'Storage',reviews:[{id:'5',rating:5,title:'Taking projects along',body:'A sample review about keeping project files organized on portable storage.'},{id:'9',rating:4,title:'Backups on the go',body:'A sample review about keeping a second copy of important files.'}]}
  ];
  const reviewPath=(productId,reviewId)=>'/products/'+productId+'/reviews/'+reviewId;
  function Shell(){
    const location=useLocation();
    useEffect(()=>{window.scrollTo({top:0,behavior:'smooth'});const main=document.getElementById('page-content');if(main)main.focus({preventScroll:true});},[location.pathname]);
    return h(React.Fragment,null,
      h('a',{className:'skip',href:'#page-content'},'Skip to content'),
      h('header',{className:'topbar'},h('div',{className:'shell topbar-inner'},
        h(Link,{className:'wordmark',to:'/'},'ABINASH',h('span',null,'.')),
        h('nav',{'aria-label':'Main navigation'},[['/','Home'],['/about','About'],['/projects','Projects'],['/contact','Contact'],['/practice','Practice']].map(([to,label])=>h(NavLink,{key:to,to,end:to==='/'},label))))),
      h('main',{className:'shell main',id:'page-content',tabIndex:-1},h(Outlet)),
      h('footer',{className:'shell footer'},h('span',null,'ABINASH LAMICHHANE · COMPUTER ENGINEERING'),h(Link,{to:'/practice'},'Week 13 · React Router lab ↗')));
  }
  function PageHeading({eyebrow,title,children}){return h('header',{className:'page-heading'},h('p',{className:'eyebrow'},eyebrow),h('h1',null,title,h('span',null,'.')),children&&h('p',{className:'intro'},children));}
  function Home(){
    return h(React.Fragment,null,
      h('section',{className:'hero'},
        h('div',{className:'hero-copy'},h('p',{className:'eyebrow'},'COMPUTER ENGINEERING · WEB DEVELOPMENT'),
          h('h1',null,'BUILD.',h('br'), 'LEARN.',h('br'),h('em',null,'REPEAT.')),
          h('p',{className:'intro'},'I’m Abinash Lamichhane, a Computer Engineering student at Gachon University. I enjoy turning ideas into interactive web experiences, useful tools and games.'),
          h('div',{className:'actions'},h(Link,{className:'button primary',to:'/projects'},'Explore my projects ↗'),h(Link,{className:'button',to:'/about'},'A little about me'))),
        h('div',{className:'hero-art','aria-label':'Abstract graphic representing routes and connected ideas'},h('div',{className:'hero-art-grid'}),
          h('div',{className:'art-card art-card-one'},h('span',null,'01 / IDEAS'),h('strong',null,'Think'),h('i',null,'↗')),
          h('div',{className:'art-card art-card-two'},h('span',null,'02 / BUILD'),h('strong',null,'Make'),h('i',null,'＋')),
          h('div',{className:'art-orbit'},h('b',null,'{ }')))),
      h('dl',{className:'stats'},[['05','Selected projects'],['04','Routing experiments'],['01','Curious mind']].map(([n,t])=>h('div',{key:t},h('dd',null,n),h('dt',null,t)))),
      h('section',{className:'home-projects'},h('div',{className:'section-heading'},h('div',null,h('p',{className:'eyebrow'},'A FEW THINGS IN PROGRESS'),h('h2',null,'Selected work'))),h(Link,{className:'text-link',to:'/projects'},'View all projects ↗')),
      h('div',{className:'project-grid home-grid'},projects.slice(0,3).map(p=>h(ProjectCard,{key:p.id,project:p}))),
      h('section',{className:'practice-banner'},h('div',null,h('p',{className:'eyebrow'},'WEEK 13 · FRIDAY'),h('h2',null,'Routes, state and real interactions.'),h('p',null,'Explore the React Router practice area and try each experiment yourself.')),h(Link,{className:'button primary',to:'/practice'},'Open routing lab ↗')));
  }
  function About(){return h('section',{className:'about-layout'},h('div',null,h(PageHeading,{eyebrow:'ABOUT ABINASH',title:'Learning by making'},'I’m from Nepal and currently study Computer Engineering at Gachon University in South Korea. I’m building my skills in web development by creating projects that combine practical problems with interactive experiences.')),
    h('section',{className:'panel about-panel'},h('p',{className:'eyebrow'},'EDUCATION & INTERESTS'),h('h2',null,'What I’m exploring'),h('ul',{className:'timeline'},['Computer Engineering · Gachon University','Frontend development · HTML, CSS and JavaScript','React · Components, state and routing','Interactive projects · Games and learning tools'].map((x,i)=>h('li',{key:i},x))),h('h2',null,'Tools and technologies'),h('ul',{className:'tags'},['HTML','CSS','JavaScript','React','Git','C++','Python'].map(x=>h('li',{key:x},x)))));
  }
  function ProjectCard({project,returnSearch}){const routeState={fromProjects:true,returnSearch};return h('article',{className:'project-card'},h('div',{className:'project-art','data-color':project.color},h('span',null,project.mark),h('small',null,project.type)),h('div',{className:'project-body'},h('h2',null,h(Link,{to:'/projects/'+project.id,state:routeState},project.name)),h('p',null,project.summary),h('ul',{className:'tags'},project.tech.map(t=>h('li',{key:t},t))),h(Link,{className:'text-link',to:'/projects/'+project.id,state:routeState},'Open project details ↗')));}
  function Projects(){
    const [params,setParams]=useSearchParams();const {search:routeSearch}=useLocation();const filter=technologies.includes(params.get('tech'))?params.get('tech'):'';const [query,setQuery]=useState('');
    const visible=projects.filter(p=>(!filter||p.tech.includes(filter))&&(p.name+' '+p.summary+' '+p.type).toLowerCase().includes(query.toLowerCase()));
    function change(t){setParams(t?{tech:t}:{},{replace:true});}
    return h(React.Fragment,null,h(PageHeading,{eyebrow:'SELECTED WORK · PROJECT INDEX',title:'Behind the build'},'Explore a collection of experiments, games and learning tools. Filter by technology or search by name; the selected technology is reflected in the URL.'),
      h('div',{className:'project-toolbar'},h('div',{className:'filters','role':'group','aria-label':'Filter projects by technology'},['',...technologies].map(t=>h('button',{key:t,type:'button','aria-pressed':filter===t,onClick:()=>change(t)},t||'All work'))),
        h('input',{className:'search-input',type:'search',placeholder:'Search projects…',value:query,onChange:e=>setQuery(e.target.value),'aria-label':'Search projects'})),
      h('p',{className:'result-count','role':'status'},visible.length+' '+(visible.length===1?'project':'projects')),
      visible.length?h('div',{className:'project-grid'},visible.map(p=>h(ProjectCard,{key:p.id,project:p,returnSearch:routeSearch}))):h('div',{className:'empty-state'},'No projects match that search. Try another keyword or technology.'));
  }
  function ProjectDetail(){
    const {id}=useParams();const location=useLocation();const navigate=useNavigate();const p=projects.find(x=>x.id===id);
    if(!p)return h(NotFound,{project:true});
    return h('article',{className:'case-study'},location.state&&location.state.fromProjects?h('button',{type:'button',className:'button',onClick:()=>navigate(-1)},'← Back to projects'):h(Link,{className:'button',to:'/projects'},'← Back to projects'),
      h(PageHeading,{eyebrow:p.type,title:p.name},p.summary),
      h('div',{className:'case-grid'},h('section',{className:'panel'},h('p',{className:'eyebrow'},'MY ROLE'),h('h2',null,'What I worked on'),h('p',null,p.role)),h('section',{className:'panel'},h('p',{className:'eyebrow'},'TAKEAWAY'),h('h2',null,'What I learned'),h('p',null,p.lesson))),
      h('ul',{className:'tags'},p.tech.map(t=>h('li',{key:t},t))),
      h('div',{className:'actions'},p.demo&&h('a',{className:'button primary',href:p.demo,target:'_blank',rel:'noopener noreferrer'},'Open live project ↗'),p.source&&h('a',{className:'button',href:p.source,target:'_blank',rel:'noopener noreferrer'},'View source ↗')),!p.demo&&!p.source&&h('p',{className:'project-availability'},'This project is currently presented as an in-progress concept. A public demo or source link has not been added yet.'));
  }
  function Contact(){
    const [fields,setFields]=useState({name:'',email:'',message:''});const [sent,setSent]=useState(false);
    function change(e){setFields(v=>({...v,[e.target.name]:e.target.value}));setSent(false);}
    function submit(e){e.preventDefault();setFields({name:'',email:'',message:''});setSent(true);}
    return h('section',{className:'contact-layout'},h('div',null,h(PageHeading,{eyebrow:'CONTACT · FORM PRACTICE',title:'Let’s connect'},h('span',null,'Use this small form to explore controlled React inputs and validation. It is a local coursework demonstration and does not send an email. For project code, visit ',h('a',{href:'https://github.com/abinaah2004-maker',target:'_blank',rel:'noopener noreferrer'},'my GitHub profile'),'.')),
      h('div',{className:'contact-note'},h('span',null,'01'),h('p',null,'Complete the fields, submit, and see the confirmation state update.'))),
      h('form',{className:'panel form',onSubmit:submit},h('h2',null,'Send a message'),h('label',{htmlFor:'contact-name'},'Your name'),h('input',{id:'contact-name',name:'name',value:fields.name,onChange:change,required:true,maxLength:80,autoComplete:'name'}),
        h('label',{htmlFor:'contact-email'},'Email address'),h('input',{id:'contact-email',name:'email',type:'email',value:fields.email,onChange:change,required:true,autoComplete:'email'}),
        h('label',{htmlFor:'contact-message'},'Message'),h('textarea',{id:'contact-message',name:'message',value:fields.message,onChange:change,required:true,minLength:8,maxLength:500,rows:5}),
        h('button',{className:'button primary',type:'submit',disabled:!fields.name.trim()||!fields.message.trim()},'Submit message ↗'),
        h('p',{className:'form-status','role':'status'},sent?'Your practice message was submitted in this browser.':'')));
  }
  function CodeSample({children}){return h('pre',{className:'lab-code'},h('code',null,children));}
  function LabIntro({number,title,question}){return h('div',{className:'lab-intro'},h('span',{className:'lab-number'},number),h('div',null,h('h2',null,title),h('p',null,question)));}
  function Exercise({number,title,question,children}){return h('section',{className:'panel routing-panel'},h(LabIntro,{number,title,question}),children);}
  function NavigationExperiment(){
    const [count,setCount]=useState(0);const [draft,setDraft]=useState('');const {search}=useLocation();const via=new URLSearchParams(search).get('via');const stamp=Math.round(performance.timeOrigin).toString();
    return h(Exercise,{number:'01',title:'Navigation cockpit',question:'Link or anchor? Compare what happens to the same component.'},
      h('p',null,'Add a point and write a short note, then try each navigation method.'),
      h('div',{className:'lab-console'},h('dl',{className:'lab-metrics'},h('div',null,h('dt',null,'State counter'),h('dd',null,count)),h('div',null,h('dt',null,'Document start (ms)'),h('dd',{className:'metric-small'},stamp))),
        h('label',{htmlFor:'route-note'},'Practice note'),h('input',{id:'route-note',value:draft,onChange:e=>setDraft(e.target.value),placeholder:'Something to remember…',maxLength:100}),
        h('button',{type:'button',onClick:()=>setCount(x=>x+1)},'Count: '+count+' · +1')),
      h('div',{className:'actions'},h(Link,{className:'button primary',to:'/practice?via=link'},'Use Link'),h('a',{className:'button',href:'./index.html#/practice?via=anchor'},'Use anchor ↗')),
      h('p',{className:'lab-observation','role':'status'},via==='link'?'Link changed the route inside the app. The counter and note stay available.':via==='anchor'?'The anchor loaded a fresh document, so this component initialized its state again.':'Try Link first, then compare the result with Anchor.'),
      h(CodeSample,null,'<Link to="?via=link">…</Link>\n<a href="?via=anchor">…</a>'));
  }
  function ParameterExperiment(){
    const [productId,setProductId]=useState(products[0].id);const [reviewId,setReviewId]=useState(products[0].reviews[0].id);const product=products.find(p=>p.id===productId);
    function changeProduct(e){const next=products.find(p=>p.id===e.target.value);setProductId(next.id);setReviewId(next.reviews[0].id);}
    return h(Exercise,{number:'02',title:'Review locator',question:'One route, two variable segments. Choose a sample product and review.'},
      h('div',{className:'lab-console'},h('label',{htmlFor:'route-product'},'Product'),h('select',{id:'route-product',value:productId,onChange:changeProduct},products.map(p=>h('option',{key:p.id,value:p.id},p.name+' · #'+p.id))),
        h('label',{htmlFor:'route-review'},'Review'),h('select',{id:'route-review',value:reviewId,onChange:e=>setReviewId(e.target.value)},product.reviews.map(r=>h('option',{key:r.id,value:r.id},'#'+r.id+' · '+r.title))),
        h('div',{className:'route-segments'},h('span',null,'/products/'),h('strong',null,productId),h('span',null,'/reviews/'),h('strong',null,reviewId))),
      h('div',{className:'actions'},h(Link,{className:'button primary',to:reviewPath(productId,reviewId)},'Open selected review ↗'),h(Link,{className:'button',to:reviewPath(productId,'999')},'Test missing review')),
      h('p',{className:'lab-observation'},'Both route values are read from the URL as strings and used to find the matching record.'),
      h(CodeSample,null,'const { productId, reviewId } = useParams();'));
  }
  function HistoryExperiment(){return h(Exercise,{number:'03',title:'History test bench',question:'Submit a small request, then compare push with replace.'},
    h('div',{className:'lab-console'},h('div',{className:'history-track'},h('span',null,'Practice'),h('b',null,'→'),h('span',null,'Form'),h('b',null,'→'),h('span',{className:'history-current'},'Success')),
      h('p',null,'Push adds a new Success entry. Replace takes the Form entry’s place in the browser history.')),
    h('div',{className:'actions'},h(Link,{className:'button primary',to:'/practice/history?mode=replace'},'Try Replace'),h(Link,{className:'button',to:'/practice/history?mode=push'},'Try Push')),
    h('p',{className:'lab-observation'},'Submit the form, then use the Back control on the success page to compare the two modes.'),
    h(CodeSample,null,"navigate('/success', { replace: true })"));}
  function OutletExperiment(){return h(Exercise,{number:'04',title:'Workspace shell',question:'Keep a parent layout mounted while switching between child routes.'},
    h('div',{className:'lab-console'},h('div',{className:'outlet-model'},h('span',null,'Shared workspace header'),h('span',{className:'outlet-slot'},'Matched child · <Outlet />'),h('span',null,'Shared footer')),
      h('p',null,'Change the workspace title, then move between its three subpages. Parent state remains available.')),
    h('div',{className:'actions'},h(Link,{className:'button primary',to:'/practice/layout'},'Open workspace ↗'),h(Link,{className:'button',to:'/practice/layout/settings'},'Open Settings directly')),
    h(CodeSample,null,'<WorkspaceLayout>\n  <WorkspaceNav />\n  <Outlet />\n</WorkspaceLayout>'));}
  function Practice(){return h(React.Fragment,null,h(PageHeading,{eyebrow:'WEEK 13 FRIDAY · REACT ROUTER',title:'Routing lab'},'Four practical experiments: compare navigation methods, decode URL parameters, test browser history and explore a shared nested layout.'),
    h('div',{className:'routing-grid'},h(NavigationExperiment),h(ParameterExperiment),h(HistoryExperiment),h(OutletExperiment)));}
  function ReviewDetail(){
    const {productId,reviewId}=useParams();const product=products.find(p=>p.id===productId);const review=product&&product.reviews.find(r=>r.id===reviewId);
    return h(React.Fragment,null,h(PageHeading,{eyebrow:'EXPERIMENT 02 · URL PARAMETERS',title:review?'Review found':'Review not found'},'This sample catalogue demonstrates two dynamic route parameters.'),
      h('div',{className:'case-grid'},h('section',{className:'panel'},h('p',{className:'eyebrow'},'DECODED ROUTE'),h('h2',null,'Route values'),h('dl',{className:'lab-metrics'},h('div',null,h('dt',null,'productId'),h('dd',null,productId),h('dt',null,'reviewId'),h('dd',null,reviewId)),h(CodeSample,null,JSON.stringify({productId,reviewId},null,2))),
        h(Link,{className:'button',to:'/practice'},'← Back to lab')),
        h('section',{className:'panel'},review?h(React.Fragment,null,h('p',{className:'eyebrow'},product.label+' · '+product.name),h('h2',null,review.title),h('p',{className:'sample-rating'},'★'.repeat(review.rating)+'☆'.repeat(5-review.rating)),h('p',null,review.body),h('div',{className:'actions'},product.reviews.filter(r=>r.id!==reviewId).map(r=>h(Link,{className:'button',key:r.id,to:reviewPath(productId,r.id)},'Open review '+r.id)))):h(React.Fragment,null,h('h2',null,'No matching record'),h('p',null,product?'This product has no review with that ID.':'There is no sample product with that ID.'),h(Link,{className:'button primary',to:reviewPath('42','7')},'Try a valid URL')))));
  }
  function HistoryForm(){
    const navigate=useNavigate();const {search}=useLocation();const [mode,setMode]=useState(()=>new URLSearchParams(search).get('mode')==='push'?'push':'replace');const [topic,setTopic]=useState('React Router practice');
    function submit(e){e.preventDefault();if(topic.trim())navigate('/success',{replace:mode==='replace',state:{fromHistoryLab:true,mode,topic:topic.trim()}});}
    return h(React.Fragment,null,h(PageHeading,{eyebrow:'EXPERIMENT 03 · BROWSER HISTORY',title:'Practice submission'},'Choose how React Router should update the browser history after the form is submitted.'),
      h('form',{className:'panel form history-form',onSubmit:submit},h('label',{htmlFor:'history-topic'},'Practice request'),h('input',{id:'history-topic',value:topic,maxLength:80,onChange:e=>setTopic(e.target.value),required:true}),
        h('fieldset',{className:'history-modes'},h('legend',null,'On successful submission'),h('label',null,h('input',{type:'radio',name:'mode',checked:mode==='replace',onChange:()=>setMode('replace')}),' Replace this form entry'),h('label',null,h('input',{type:'radio',name:'mode',checked:mode==='push',onChange:()=>setMode('push')}),' Push a new history entry')),
        h('div',{className:'history-track'},h('span',null,'Previous page'),h('b',null,'→'),mode==='push'&&h(React.Fragment,null,h('span',null,'Form'),h('b',null,'→')),h('span',{className:'history-current'},'Success')),
        h('button',{className:'button primary',type:'submit',disabled:!topic.trim()},'Submit practice request →')),
      h('div',{className:'actions back-lab'},h(Link,{to:'/practice'},'← Back to lab')));
  }
  function Success(){
    const navigate=useNavigate();const {state}=useLocation();const valid=state&&state.fromHistoryLab;const pushed=state&&state.mode==='push';
    return h(React.Fragment,null,h(PageHeading,{eyebrow:'EXPERIMENT 03 · HISTORY RESULT',title:'Practice form complete'},valid?'Your practice request was submitted to this local demonstration.':'Start the history experiment to compare push with replace.'),
      valid?h('section',{className:'panel success-panel'},h('p',null,'Request: ',h('strong',null,state.topic)),h('div',{className:'history-track'},h('span',null,'Previous page'),h('b',null,'→'),pushed&&h(React.Fragment,null,h('span',null,'Form'),h('b',null,'→')),h('span',{className:'history-current'},'Success')),
        h('p',null,pushed?'Push kept the form entry in history. Press Back to return to it.':'Replace removed the form entry from this visit’s history. Press Back to go to the previous page.'),
        h('div',{className:'actions'},h('button',{className:'button primary',onClick:()=>navigate(-1)},'← Test browser Back'),h(Link,{className:'button',to:'/practice'},'Return to lab'))):
      h(Link,{className:'button primary',to:'/practice/history'},'Start history experiment'));}
  function WorkspaceLayout(){
    const [title,setTitle]=useState('My coding session');const [focus,setFocus]=useState(false);const [checklist,setChecklist]=useState(['Review route definitions']);
    const toggleTask=task=>setChecklist(prev=>prev.includes(task)?prev.filter(x=>x!==task):[...prev,task]);const context={title,focus,checklist,toggleTask};
    return h(React.Fragment,null,h(PageHeading,{eyebrow:'EXPERIMENT 04 · NESTED ROUTES',title:'Workspace'},'This small app has a parent layout and three child routes. Change the parent controls, then move between tabs.'),
      h('section',{className:'workspace-demo','data-focus':focus},h('header',{className:'workspace-demo-header'},h('div',null,h('p',{className:'eyebrow'},'PARENT LAYOUT'),h('h2',null,title||'Untitled session')),
        h('div',{className:'workspace-controls'},h('label',{htmlFor:'workspace-title'},'Rename workspace'),h('input',{id:'workspace-title',value:title,maxLength:48,onChange:e=>setTitle(e.target.value)}),h('button',{type:'button','aria-pressed':focus,onClick:()=>setFocus(v=>!v)},focus?'Exit focus mode':'Focus mode'))),
        h('nav',{className:'workspace-tabs','aria-label':'Workspace navigation'},h(NavLink,{to:'/practice/layout',end:true},'Overview'),h(NavLink,{to:'/practice/layout/activities'},'Activities'),h(NavLink,{to:'/practice/layout/settings'},'Settings')),
        h('div',{className:'workspace-child'},h('p',{className:'eyebrow'},'CHILD ROUTE · OUTLET'),h(Outlet,{context})),
        h('footer',{className:'workspace-demo-footer'},h('span',null,checklist.length+'/3 tasks completed · shared parent state'),h(Link,{to:'/practice'},'← Back to lab'))));
  }
  function WorkspaceOverview(){const {title,checklist}=useOutletContext();return h(React.Fragment,null,h('h3',null,'Overview'),h('p',null,'Working in ',title||'Untitled session','. The parent state is shared with this child.'),h('progress',{max:3,value:checklist.length,'aria-label':'Workspace tasks completed'}),h('p',null,checklist.length+' of 3 activities completed.'));}
  function WorkspaceActivities(){const {checklist,toggleTask}=useOutletContext();return h(React.Fragment,null,h('h3',null,'Activities'),h('p',null,'Mark a task, then switch to Overview. Your progress is shared.'),h('div',{className:'workspace-checklist'},['Review route definitions','Test the navigation','Check dynamic URLs'].map(task=>h('label',{key:task},h('input',{type:'checkbox',checked:checklist.includes(task),onChange:()=>toggleTask(task)}),task))));}
  function WorkspaceSettings(){const {focus}=useOutletContext();return h(React.Fragment,null,h('h3',null,'Settings'),h('p',null,'Current workspace appearance: ',h('strong',null,focus?'Focus mode':'Default mode'),'.'),h('p',null,'Change the appearance in the parent header, then return here. The shared state is still available.'));}
  function NotFound({project=false}){return h(React.Fragment,null,h(PageHeading,{eyebrow:'404 · ROUTE NOT FOUND',title:project?'Project not found':'Page not found'},'The address does not match a page in this project. Head back to the project index or home.'),h(Link,{className:'button primary',to:project?'/projects':'/'},project?'Browse projects':'Return home'));}
  function App(){return h(HashRouter,null,h(Routes,null,h(Route,{element:h(Shell)},h(Route,{index:true,element:h(Home)}),h(Route,{path:'about',element:h(About)}),h(Route,{path:'projects',element:h(Projects)}),h(Route,{path:'projects/:id',element:h(ProjectDetail)}),h(Route,{path:'contact',element:h(Contact)}),h(Route,{path:'practice',element:h(Practice)}),h(Route,{path:'practice/history',element:h(HistoryForm)}),h(Route,{path:'practice/layout',element:h(WorkspaceLayout)},h(Route,{index:true,element:h(WorkspaceOverview)}),h(Route,{path:'activities',element:h(WorkspaceActivities)}),h(Route,{path:'settings',element:h(WorkspaceSettings)})),h(Route,{path:'products/:productId/reviews/:reviewId',element:h(ReviewDetail)}),h(Route,{path:'success',element:h(Success)}),h(Route,{path:'*',element:h(NotFound)}))));}
  ReactDOM.createRoot(root).render(h(App));
})();