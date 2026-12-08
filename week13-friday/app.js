/* Week 13 Friday — React Router portfolio and practice studio */
(function () {
  const root = document.getElementById('root');
  const React = window.React;
  const ReactDOM = window.ReactDOM;
  const Router = window.ReactRouterDOM;
  if (!root || !React || !ReactDOM || !Router || !window.Week13Data || !window.Week13Components || !window.Week13Extras || !window.Week13Task4 || !window.Week13Tasks) {
    if (root) root.innerHTML = '<main class="boot-error"><p class="eyebrow">Application startup</p><h1>The React app could not start.</h1><p>A required React library or page module did not load. Refresh after the page finishes deploying.</p></main>';
    return;
  }
  const {useState,useEffect,useRef} = React;
  const {HashRouter,Routes,Route,Link,NavLink,Outlet,useLocation,useNavigate,useParams,useSearchParams,useOutletContext,useNavigationType} = Router;
  const h = React.createElement;
  const displayUrl = (path, search='') => 'abinaah2004-maker.github.io/WebClass/week13-friday/#' + path + search;

  const {projects,technologies,products}=window.Week13Data;
  const {PageHeading,ProjectCard,CodeSample,LabIntro,Exercise}=window.Week13Components;
  const {CourseCatalog,CourseDetail,RouterStudio}=window.Week13Extras;
  const {Task4RouterLab}=window.Week13Task4;
  const {Task1PortfolioLab,Task2CatalogLab}=window.Week13Tasks;
  const reviewPath=(productId,reviewId)=>'/products/'+productId+'/reviews/'+reviewId;
  function Shell(){
    const location=useLocation();
    const previousSection=useRef((location.pathname.split('/').filter(Boolean)[0]||'home'));
    useEffect(()=>{
      // Keep the reader at the current exercise when a route changes inside
      // the same section. Only reset scroll when moving to another main section.
      const currentSection=location.pathname.split('/').filter(Boolean)[0]||'home';
      if(previousSection.current!==currentSection){
        window.scrollTo({top:0,behavior:'smooth'});
        const main=document.getElementById('page-content');
        if(main)main.focus({preventScroll:true});
      }
      previousSection.current=currentSection;
    },[location.pathname]);
    return h(React.Fragment,null,
      h('a',{className:'skip',href:'#page-content'},'Skip to content'),
      h('header',{className:'topbar'},h('div',{className:'shell topbar-inner'},
        h(Link,{className:'wordmark',to:'/'},'ABINASH',h('span',null,'.')),
        h('nav',{'aria-label':'Main navigation'},[['/','Home'],['/about','About'],['/projects','Projects'],['/courses','Courses'],['/task1','Task 1'],['/task2','Task 2'],['/task3','Task 3'],['/task4','Task 4'],['/contact','Contact'],['/practice','Practice']].map(([to,label])=>h(NavLink,{key:to,to,end:to==='/'},label))))),
      h('main',{className:'shell main',id:'page-content',tabIndex:-1},
        location.pathname.startsWith('/task3/exercise-')&&h('div',{className:'actions task3-return'},h(Link,{className:'button',to:'/task3'},'← Back to Task 3 exercises')),
        h(Outlet)),
      h('footer',{className:'shell footer'},h('span',null,'ABINASH LAMICHHANE · COMPUTER ENGINEERING'),h(Link,{to:'/task3'},'Task 3 · React Router exercises ↗')));
  }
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
      h('section',{className:'practice-banner'},h('div',null,h('p',{className:'eyebrow'},'WEEK 13 · FRIDAY'),h('h2',null,'Routes, state and real interactions.'),h('p',null,'Explore the React Router practice area and try each experiment yourself.')),h(Link,{className:'button primary',to:'/task3'},'Open Task 3 exercises ↗')));
  }
  function About(){return h('section',{className:'about-layout'},h('div',null,h(PageHeading,{eyebrow:'ABOUT ABINASH',title:'Learning by making'},'I’m from Nepal and currently study Computer Engineering at Gachon University in South Korea. I’m building my skills in web development by creating projects that combine practical problems with interactive experiences.')),
    h('section',{className:'panel about-panel'},h('p',{className:'eyebrow'},'EDUCATION & INTERESTS'),h('h2',null,'What I’m exploring'),h('ul',{className:'timeline'},['Computer Engineering · Gachon University','Frontend development · HTML, CSS and JavaScript','React · Components, state and routing','Interactive projects · Games and learning tools'].map((x,i)=>h('li',{key:i},x))),h('h2',null,'Tools and technologies'),h('ul',{className:'tags'},['HTML','CSS','JavaScript','React','Git','C++','Python'].map(x=>h('li',{key:x},x)))));
  }
  function Projects(){
    const [params,setParams]=useSearchParams();const {search:routeSearch}=useLocation();
    const filter=technologies.includes(params.get('tech'))?params.get('tech'):'';
    const query=(params.get('q')||'').trim();
    const visible=projects.filter(p=>(!filter||p.tech.includes(filter))&&(p.name+' '+p.summary+' '+p.type+' '+p.status).toLowerCase().includes(query.toLowerCase()));
    function updateParam(key,value){const next=new URLSearchParams(params);if(value)next.set(key,value);else next.delete(key);setParams(next,{replace:true});}
    function clearFilters(){setParams({}, {replace:true});}
    return h(React.Fragment,null,h(PageHeading,{eyebrow:'SELECTED WORK · PROJECT INDEX',title:'Behind the build'},'Explore games, learning tools and experiments. Filter by technology or search by name; your choices are shareable in the URL.'),
      h('div',{className:'project-toolbar'},h('div',{className:'filters','role':'group','aria-label':'Filter projects by technology'},['',...technologies].map(t=>h('button',{key:t,type:'button','aria-pressed':filter===t,onClick:()=>updateParam('tech',t)},t||'All work'))),
        h('label',{className:'search-wrap'},h('span',{className:'visually-hidden'},'Search projects'),h('input',{className:'search-input',type:'search',placeholder:'Search projects…',value:query,onChange:e=>updateParam('q',e.target.value),'aria-label':'Search projects'}))),
      h('div',{className:'results-row'},h('p',{className:'result-count','role':'status'},visible.length+' '+(visible.length===1?'project':'projects')+' found'),(filter||query)&&h('button',{type:'button',className:'clear-filters',onClick:clearFilters},'Clear filters ×')),
      visible.length?h('div',{className:'project-grid'},visible.map(p=>h(ProjectCard,{key:p.id,project:p,returnSearch:routeSearch}))):h('div',{className:'empty-state'},'No projects match those filters. Try another keyword or clear your filters.'));
  }
  function ProjectDetail(){
    const {id}=useParams();const location=useLocation();const navigate=useNavigate();const p=projects.find(x=>x.id===id);
    if(!p)return h(NotFound,{project:true});
    return h('article',{className:'case-study'},h(Link,{className:'button',to:'/projects'+(location.state&&location.state.returnSearch||'')},'← Back to project results'),
      h(PageHeading,{eyebrow:p.type,title:p.name},p.summary),
      h('div',{className:'detail-status'},h('span',{className:'project-status'},p.status),h('span',null,p.demo?'Public demo available':'No public demo linked yet')),h('div',{className:'case-grid'},h('section',{className:'panel'},h('p',{className:'eyebrow'},'MY ROLE'),h('h2',null,'What I worked on'),h('p',null,p.role)),h('section',{className:'panel'},h('p',{className:'eyebrow'},'TAKEAWAY'),h('h2',null,'What I learned'),h('p',null,p.lesson))),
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
  function NavigationExperiment(){
    const [count,setCount]=useState(0),[note,setNote]=useState('');
    const location=useLocation();
    const base='/task3/exercise-1';
    return h(Exercise,{number:'01',title:'Link vs <a href>',question:'Compare client-side navigation with a full document reload.'},
      h('div',{className:'task3-browser'},
        h('div',{className:'task3-browser-bar'},h('span',null,'●'),h('span',null,'●'),h('span',null,'●'),h('code',null,displayUrl(location.pathname,location.search))),
        h('div',{className:'task3-browser-body'},
          h('div',{className:'task3-counter'},h('span',null,'Shared React state'),h('strong',null,String(count)),h('button',{type:'button',onClick:()=>setCount(v=>v+1)},'+1')),
          h('label',{className:'task3-field'},'A note to keep while navigating',h('input',{value:note,onChange:e=>setNote(e.target.value),placeholder:'Type something here…'})),
          h('nav',{className:'task3-demo-nav','aria-label':'Demo pages'},
            h(Link,{to:base},'Home · Link'),
            h(Link,{to:base+'/about'},'About · Link'),
            h('a',{href:'./index.html#'+base+'/about'},'About · anchor reload ↗')),
          h('div',{className:'task3-demo-content'},h(Outlet)))),
      h('p',{className:'lab-observation'},'Increase the counter and type a note. Link keeps both values; the anchor reloads the app and resets them.'),
      h(CodeSample,null,'<Link to="/about">About</Link>\\n<a href="/about">About</a>'));
  }
  function NavigationCockpit(){
    const [count,setCount]=useState(0),[note,setNote]=useState('');
    const location=useLocation();
    const base='/practice/navigation';
    return h(Exercise,{number:'01',title:'Navigation cockpit',question:'Use React Router navigation to move between nested pages while keeping the parent state mounted.'},
      h('div',{className:'task3-browser'},
        h('div',{className:'task3-browser-bar'},h('span',null,'●'),h('span',null,'●'),h('span',null,'●'),h('code',null,displayUrl(location.pathname,location.search))),
        h('div',{className:'task3-browser-body'},
          h('div',{className:'task3-counter'},h('span',null,'Parent component state'),h('strong',null,String(count)),h('button',{type:'button',onClick:()=>setCount(v=>v+1)},'+1')),
          h('label',{className:'task3-field'},'Shared navigation note',h('input',{value:note,onChange:e=>setNote(e.target.value),placeholder:'Write a note before switching tabs…'})),
          h('nav',{className:'task3-demo-nav','aria-label':'Navigation cockpit tabs'},
            h(NavLink,{to:base,end:true},'Overview'),
            h(NavLink,{to:base+'/about'},'About')),
          h('div',{className:'task3-demo-content'},h(Outlet)))),
      h('p',{className:'lab-observation'},'Change the counter and note, then switch between Overview and About. Both values should remain because only the child route changes.'),
      h(CodeSample,null,'<NavLink to="about">About</NavLink>\\n<Outlet />'));
  }
  function NavigationHome(){return h('div',null,h('h3',null,'Home page'),h('p',null,'This page is rendered inside the shared navigation shell.'));}
  function NavigationAbout(){return h('div',null,h('h3',null,'About page'),h('p',null,'Use Home · Link to return and check that the counter is still there.'));}
  const postAuthors={1:'Amir',2:'Dilnoza'};
  const samplePosts={10:{title:'My first React app',body:'A short introduction to reusable React interfaces.'},11:{title:'Why I like Router',body:'Routes connect a URL to the screen that should appear.'},20:{title:'CSS Grid tips',body:'Grid organizes content into clear rows and columns.'}};
  function ParameterExperiment(){
    const [userId,setUserId]=useState('1'),[postId,setPostId]=useState('10');
    const post=samplePosts[postId];
    return h(Exercise,{number:'02',title:'Nested params with useParams',question:'Read both userId and postId from /users/:userId/posts/:postId.'},
      h('div',{className:'lab-console'},
        h('label',{htmlFor:'route-user'},'Choose a user'),
        h('select',{id:'route-user',value:userId,onChange:e=>setUserId(e.target.value)},h('option',{value:'1'},'Amir · user 1'),h('option',{value:'2'},'Dilnoza · user 2')),
        h('label',{htmlFor:'route-post'},'Choose a post'),
        h('select',{id:'route-post',value:postId,onChange:e=>setPostId(e.target.value)},h('option',{value:'10'},'Post 10 · My first React app'),h('option',{value:'11'},'Post 11 · Why I like Router'),h('option',{value:'20'},'Post 20 · CSS Grid tips')),
        h('div',{className:'route-segments'},h('span',null,'/users/'),h('strong',null,userId),h('span',null,'/posts/'),h('strong',null,postId)),
        h('div',{className:'sample-post-preview'},h('strong',null,post.title),h('p',null,'by '+postAuthors[userId]))),
      h('div',{className:'actions'},h(Link,{className:'button primary',to:'/users/'+userId+'/posts/'+postId},'Open selected post ↗'),h(Link,{className:'button',to:'/users/1/posts/11'},'Try another URL')),
      h('p',{className:'lab-observation'},'Change either URL segment and open the post to see both useParams() values.'),
      h(CodeSample,null,'<Route path="/users/:userId/posts/:postId" element={<PostPage />} />\\n\\nconst { userId, postId } = useParams();'));
  }
  function PostDetail(){
    const {userId,postId}=useParams(),post=samplePosts[postId];
    return h(React.Fragment,null,
      h(PageHeading,{eyebrow:'EXERCISE 02 · USEPARAMS',title:post?'Post details':'Post not found'},'Both values are read directly from the URL.'),
      h('section',{className:'panel task3-detail'},
        h('div',{className:'route-segments'},h('span',null,'/users/'),h('strong',null,userId),h('span',null,'/posts/'),h('strong',null,postId)),
        h('dl',{className:'lab-metrics'},h('div',null,h('dt',null,'userId'),h('dd',null,userId)),h('div',null,h('dt',null,'postId'),h('dd',null,postId))),
        post?h(React.Fragment,null,h('h2',null,post.title),h('p',null,post.body),h('p',null,'Author: '+(postAuthors[userId]||'Unknown user'))):h('p',null,'No post exists for this ID.'),
        h('div',{className:'actions'},h(Link,{className:'button',to:'/task3/exercise-2'},'← Back to Exercise 2'),h(Link,{className:'button',to:'/users/2/posts/20'},'Open another post'))));
  }
  function Task3ReviewLocator(){
    const [productId,setProductId]=useState(products[0].id);
    const product=products.find(item=>item.id===productId)||products[0];
    const [reviewId,setReviewId]=useState(product.reviews[0].id);
    const selectedReview=product.reviews.find(item=>item.id===reviewId)||product.reviews[0];
    const reviewPath='/task3/exercise-2/products/'+product.id+'/reviews/'+selectedReview.id;
    function changeProduct(event){
      const next=products.find(item=>item.id===event.target.value)||products[0];
      setProductId(next.id);
      setReviewId(next.reviews[0].id);
    }
    return h(Exercise,{number:'02',title:'Review locator',question:'One route, two variable URL segments. Choose a sample product and review.'},
      h('div',{className:'lab-console'},
        h('label',{htmlFor:'task3-product'},'Product'),
        h('select',{id:'task3-product',value:product.id,onChange:changeProduct},
          products.map(item=>h('option',{key:item.id,value:item.id},item.name+' · #'+item.id))),
        h('label',{htmlFor:'task3-review'},'Review'),
        h('select',{id:'task3-review',value:selectedReview.id,onChange:event=>setReviewId(event.target.value)},
          product.reviews.map(item=>h('option',{key:item.id,value:item.id},'#'+item.id+' · '+item.title))),
        h('div',{className:'route-segments','aria-label':'Generated URL'},
          h('span',null,'/products/'),h('strong',null,product.id),h('span',null,'/reviews/'),h('strong',null,selectedReview.id))),
      h('div',{className:'actions'},
        h(Link,{className:'button primary',to:reviewPath},'Open selected review ↗'),
        h(Link,{className:'button',to:'/task3/exercise-2/products/'+product.id+'/reviews/999'},'Test a missing review')),
      h('p',{className:'lab-observation'},'Both route values are read as strings from the URL. Change the product or review and open the generated route.'),
      h(CodeSample,null,'const { productId, reviewId } = useParams();'),
      h(Outlet));
  }
  function Task3ReviewDetail(){
    const {productId,reviewId}=useParams();
    const product=products.find(item=>item.id===productId);
    const review=product&&product.reviews.find(item=>item.id===reviewId);
    return h('section',{className:'panel task3-detail'},
      h('p',{className:'eyebrow'},'DYNAMIC ROUTE RESULT'),
      h('div',{className:'route-segments'},
        h('span',null,'/products/'),h('strong',null,productId),h('span',null,'/reviews/'),h('strong',null,reviewId)),
      h('dl',{className:'lab-metrics'},
        h('div',null,h('dt',null,'productId'),h('dd',null,productId)),
        h('div',null,h('dt',null,'reviewId'),h('dd',null,reviewId))),
      review?h(React.Fragment,null,
        h('p',{className:'eyebrow'},product.label+' · '+product.name),
        h('h2',null,review.title),
        h('p',{className:'sample-rating','aria-label':review.rating+' out of 5 sample stars'},'★'.repeat(review.rating)+'☆'.repeat(5-review.rating)),
        h('p',null,review.body),
        h('div',{className:'actions'},product.reviews.filter(item=>item.id!==reviewId).map(item=>
          h(Link,{className:'button',key:item.id,to:'/task3/exercise-2/products/'+productId+'/reviews/'+item.id},'Open review '+item.id))))
      :h(React.Fragment,null,h('h2',null,'No matching review'),h('p',null,product?'This product has no review with that ID.':'There is no sample product with that ID.')),
      h('div',{className:'actions'},h(Link,{className:'button primary',to:'/task3/exercise-2'},'← Back to review locator')));
  }
  function Task3HistoryShell(){return h(Outlet);}
  function Task3HistoryForm(){
    const navigate=useNavigate();
    const {search}=useLocation();
    const [mode,setMode]=useState(()=>new URLSearchParams(search).get('mode')==='push'?'push':'replace');
    const [topic,setTopic]=useState('React Router practice');
    function submit(event){
      event.preventDefault();
      if(topic.trim())navigate('/task3/exercise-3/success',{
        replace:mode==='replace',
        state:{fromTask3History:true,mode,topic:topic.trim()}
      });
    }
    return h(React.Fragment,null,
      h(PageHeading,{eyebrow:'TASK 3 · EXERCISE 03',title:'History test bench'},'Submit the form, then use Back to compare push and replace.'),
      h('form',{className:'panel form history-form',onSubmit:submit},
        h('label',{htmlFor:'task3-history-topic'},'Practice request'),
        h('input',{id:'task3-history-topic',value:topic,maxLength:80,onChange:event=>setTopic(event.target.value),required:true}),
        h('fieldset',{className:'history-modes'},
          h('legend',null,'After submission'),
          h('label',null,h('input',{type:'radio',name:'task3-history-mode',checked:mode==='replace',onChange:()=>setMode('replace')}),' Replace this form entry'),
          h('label',null,h('input',{type:'radio',name:'task3-history-mode',checked:mode==='push',onChange:()=>setMode('push')}),' Push a new history entry')),
        h('div',{className:'history-track'},
          h('span',null,'Previous page'),h('b',{'aria-hidden':true},'→'),
          mode==='push'&&h(React.Fragment,null,h('span',null,'Form'),h('b',{'aria-hidden':true},'→')),
          h('span',{className:'history-current'},'Success')),
        h('button',{className:'button primary',type:'submit',disabled:!topic.trim()},'Submit practice request →')),
      h('div',{className:'actions'},h(Link,{to:'/task3'},'← Back to Task 3')));
  }
  function Task3HistorySuccess(){
    const navigate=useNavigate();
    const {state}=useLocation();
    const valid=state&&state.fromTask3History;
    const pushed=state&&state.mode==='push';
    return h(React.Fragment,null,
      h(PageHeading,{eyebrow:'TASK 3 · EXERCISE 03',title:'Practice form complete'},valid?'Your practice request was submitted to this local demonstration.':'Open Exercise 3 and submit the form to compare push with replace.'),
      valid?h('section',{className:'panel success-panel'},
        h('p',null,'Request: ',h('strong',null,state.topic)),
        h('div',{className:'history-track'},
          h('span',null,'Previous page'),h('b',{'aria-hidden':true},'→'),
          pushed&&h(React.Fragment,null,h('span',null,'Form'),h('b',{'aria-hidden':true},'→')),
          h('span',{className:'history-current'},'Success')),
        h('p',null,pushed?'Push kept the form entry in history. Press Back to return to it.':'Replace removed the form entry from this visit’s history. Press Back to go to the previous page.'),
        h('div',{className:'actions'},
          h('button',{className:'button primary',type:'button',onClick:()=>navigate(-1)},'← Test browser Back'),
          h(Link,{className:'button',to:'/task3'},'Return to Task 3')))
      :h(Link,{className:'button primary',to:'/task3/exercise-3'},'Start Exercise 3'));
  }
  function HistoryExperiment(){
    const location=useLocation(),action=useNavigationType();
    const [replace,setReplace]=useState(true),[stack,setStack]=useState({entries:[],index:0});
    useEffect(()=>{
      const entry={key:location.key,path:location.pathname.replace('/task3/exercise-3','')||'/'};
      setStack(prev=>{
        if(!prev.entries.length)return {entries:[entry],index:0};
        const found=prev.entries.findIndex(item=>item.key===entry.key);
        if(action==='POP')return found<0?prev:{...prev,index:found};
        if(action==='REPLACE'){const entries=[...prev.entries];entries[prev.index]=entry;return {entries,index:prev.index};}
        const entries=[...prev.entries.slice(0,prev.index+1),entry];return {entries,index:entries.length-1};
      });
    },[location.key,location.pathname,action]);
    return h(Exercise,{number:'03',title:"navigate('/success', { replace: true })",question:'Compare replacing the current history entry with pushing a new one.'},
      h('div',{className:'task3-history-layout'},
        h('div',{className:'task3-shop'},
          h('nav',{className:'task3-demo-nav','aria-label':'Checkout demo'},h(Link,{to:'/task3/exercise-3'},'Home'),h(Link,{to:'/task3/exercise-3/cart'},'Cart'),h(Link,{to:'/task3/exercise-3/checkout'},'Checkout')),
          h('div',{className:'task3-demo-content'},h(Outlet,{context:{replace}}))),
        h('aside',{className:'task3-stack'},
          h('p',{className:'eyebrow'},'BROWSER HISTORY'),
          h('label',{className:'toggle-line'},h('input',{type:'checkbox',checked:replace,onChange:e=>setReplace(e.target.checked)}),'Use { replace: true }'),
          h('ol',{className:'history-stack'},stack.entries.map((entry,i)=>h('li',{key:entry.key,className:i===stack.index?'current':''},entry.path+(i===stack.index?' · current':'')))),
          h('p',{className:'lab-observation'},replace?'Replace overwrites the current history entry. Back skips Checkout.':'Push adds a new entry. Back returns to Checkout.'))),
      h(CodeSample,null,"navigate('/success', { replace: true });"));
  }
  function HistoryHome(){return h('div',null,h('h3',null,'Mini shop'),h('p',null,'Visit Cart and Checkout to build a short history.'),h(Link,{className:'button',to:'/task3/exercise-3/cart'},'Open cart →'));}
  function HistoryCart(){return h('div',null,h('h3',null,'Your cart'),h('p',null,'Two sample items are ready.'),h(Link,{className:'button',to:'/task3/exercise-3/checkout'},'Continue to checkout →'));}
  function HistoryCheckout(){
    const navigate=useNavigate(),context=useOutletContext();
    return h('div',null,h('h3',null,'Checkout'),h('p',null,'This is a local demo. No payment is made.'),h('button',{type:'button',className:'button primary',onClick:()=>navigate('/task3/exercise-3/success',{replace:context.replace,state:{usedReplace:context.replace}})},'Complete checkout →'));
  }
  function HistorySuccess(){
    const navigate=useNavigate(),{state}=useLocation();
    return h('div',null,h('h3',null,'Order complete ✓'),h('p',null,'Press Back to see which page remains in browser history.'),h('p',{className:'lab-observation'},state&&state.usedReplace?'Checkout was replaced.':'Success was pushed as a new entry.'),h('div',{className:'actions'},h('button',{type:'button',onClick:()=>navigate(-1)},'← Browser Back'),h(Link,{className:'button',to:'/task3/exercise-3'},'Restart demo')));
  }
  function OutletExperiment(){return h(Exercise,{number:'04',title:'Workspace shell',question:'Keep a parent layout mounted while switching between child routes.'},
    h('div',{className:'lab-console'},h('div',{className:'outlet-model'},h('span',null,'Shared workspace header'),h('span',{className:'outlet-slot'},'Matched child · <Outlet />'),h('span',null,'Shared footer')),
      h('p',null,'Rename the workspace and increase the parent state probe. Visit Overview, Activities and Settings. The title, focus mode and probe value should persist because the parent layout stays mounted.')),
    h('div',{className:'actions'},h(Link,{className:'button primary',to:'/task3/exercise-4'},'Open workspace ↗'),h(Link,{className:'button',to:'/task3/exercise-4/settings'},'Open Settings directly')),
    h(CodeSample,null,'<WorkspaceLayout>\n  <WorkspaceNav />\n  <Outlet />\n</WorkspaceLayout>'));}
  function Practice(){
    const [completed,setCompleted]=useState([]);
    const labs=[
      {id:'01',title:'Navigation cockpit',tag:'LINK · NAVLINK · STATE',desc:'Compare client-side navigation, nested pages and component state retention.',to:'/practice/navigation',action:'Launch navigation lab'},
      {id:'02',title:'Dynamic route parameters',tag:'USEPARAMS · URL DATA',desc:'Build a user/post URL, open its detail page and inspect both route parameters.',to:'/practice/parameters',action:'Explore dynamic routes'},
      {id:'03',title:'History test bench',tag:'PUSH · REPLACE · BACK',desc:'Submit a controlled form, choose a history strategy and test browser Back/Forward.',to:'/practice/history',action:'Open history test bench'},
      {id:'04',title:'Workspace shell',tag:'NESTED ROUTES · OUTLET',desc:'Keep parent state alive while switching between Overview, Activities and Settings.',to:'/practice/layout',action:'Enter workspace'}
    ];
    function toggle(id){setCompleted(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);}
    return h(React.Fragment,null,
      h('section',{className:'practice-hub-heading'},
        h('div',null,h('p',{className:'eyebrow'},'WEEK 13 · PRACTICE SESSION'),h('h1',null,'React Router workshop.'),h('p',{className:'intro'},'A hands-on session for building confidence with routes, URL state, browser history and nested layouts. Open each lab, experiment with the controls and track your progress here.')),
        h('div',{className:'practice-progress-card'},h('span',null,'SESSION PROGRESS'),h('strong',null,completed.length+'/4'),h('div',{className:'practice-progress-track'},h('span',{style:{width:(completed.length/4*100)+'%'}})),h('small',null,completed.length===4?'All labs completed':(4-completed.length)+' labs remaining'))),
      h('div',{className:'practice-session-meta'},h('span',null,'01 / EXPLORE'),h('span',null,'02 / EXPERIMENT'),h('span',null,'03 / REFLECT'),h('span',null,'04 / COMPLETE')),
      h('div',{className:'practice-lab-grid'},labs.map(item=>h('article',{className:'practice-lab-card',key:item.id},
        h('div',{className:'practice-lab-top'},h('span',null,'LAB '+item.id),h('button',{type:'button','aria-pressed':completed.includes(item.id),className:completed.includes(item.id)?'practice-done is-done':'practice-done',onClick:()=>toggle(item.id)},completed.includes(item.id)?'✓ Completed':'Mark complete')),
        h('p',{className:'practice-lab-tag'},item.tag),h('h2',null,item.title),h('p',null,item.desc),
        h(Link,{className:'button primary',to:item.to},item.action+' →')))),
      h('section',{className:'practice-next-step'},h('div',null,h('p',{className:'eyebrow'},'NEXT CHALLENGE'),h('h2',null,'Ready for the seven-part Task 4 lab?'),h('p',null,'Move beyond the basics with protected routes, search parameters, dynamic URLs and nested layouts.' )),h(Link,{className:'button',to:'/task4'},'Open Task 4 · Advanced Router lab →')));
  }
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
      h(Link,{className:'button primary',to:'/task3/exercise-3'},'Start history experiment'));}
  function WorkspaceLayout(){
    const location=useLocation();const base=location.pathname.startsWith('/task3/')?'/task3/exercise-4':'/practice/layout';
    const [title,setTitle]=useState('My coding session');const [focus,setFocus]=useState(false);const [checklist,setChecklist]=useState(['Review route definitions']);const [parentProbe,setParentProbe]=useState(0);
    const toggleTask=task=>setChecklist(prev=>prev.includes(task)?prev.filter(x=>x!==task):[...prev,task]);const context={title,focus,checklist,toggleTask};
    return h(React.Fragment,null,h(PageHeading,{eyebrow:'EXPERIMENT 04 · NESTED ROUTES',title:'Workspace'},'This small app has a parent layout and three child routes. Change the parent controls, then move between tabs.'),
      h('section',{className:'workspace-demo','data-focus':focus},h('header',{className:'workspace-demo-header'},h('div',null,h('p',{className:'eyebrow'},'PARENT LAYOUT'),h('h2',null,title||'Untitled session'),h('p',{className:'parent-probe','role':'status'},'Parent state probe: '+parentProbe+' · switch tabs; this value should stay the same.')),
        h('div',{className:'workspace-controls'},h('label',{htmlFor:'workspace-title'},'Rename workspace'),h('input',{id:'workspace-title',value:title,maxLength:48,onChange:e=>setTitle(e.target.value)}),h('button',{type:'button',onClick:()=>setParentProbe(v=>v+1)},'Test parent state · +1'),h('button',{type:'button','aria-pressed':focus,onClick:()=>setFocus(v=>!v)},focus?'Exit focus mode':'Focus mode'))),
        h('nav',{className:'workspace-tabs','aria-label':'Workspace navigation'},h(NavLink,{to:base,end:true},'Overview'),h(NavLink,{to:base+'/activities'},'Activities'),h(NavLink,{to:base+'/settings'},'Settings')),
        h('div',{className:'workspace-child'},h('p',{className:'eyebrow'},'CHILD ROUTE · OUTLET'),h(Outlet,{context})),
        h('footer',{className:'workspace-demo-footer'},h('span',null,checklist.length+'/3 tasks completed · shared parent state'),h(Link,{to:'/practice'},'← Back to lab'))));
  }
  function PracticeWorkspaceLayout(){
    const location=useLocation();const base='/practice/layout';
    const [title,setTitle]=useState('My coding session');const [focus,setFocus]=useState(false);const [checklist,setChecklist]=useState(['Review route definitions']);const [parentProbe,setParentProbe]=useState(0);
    const toggleTask=task=>setChecklist(prev=>prev.includes(task)?prev.filter(x=>x!==task):[...prev,task]);const context={title,focus,checklist,toggleTask};
    return h(React.Fragment,null,h(PageHeading,{eyebrow:'EXPERIMENT 04 · NESTED ROUTES',title:'Workspace shell'},'This small app has a parent layout and three child routes. Change the parent controls, then move between tabs.'),
      h('section',{className:'workspace-demo','data-focus':focus},h('header',{className:'workspace-demo-header'},h('div',null,h('p',{className:'eyebrow'},'PARENT LAYOUT'),h('h2',null,title||'Untitled session'),h('p',{className:'parent-probe','role':'status'},'Parent state probe: '+parentProbe+' · switch tabs; this value should stay the same.')),
        h('div',{className:'workspace-controls'},h('label',{htmlFor:'workspace-title'},'Rename workspace'),h('input',{id:'workspace-title',value:title,maxLength:48,onChange:e=>setTitle(e.target.value)}),h('button',{type:'button',onClick:()=>setParentProbe(v=>v+1)},'Test parent state · +1'),h('button',{type:'button','aria-pressed':focus,onClick:()=>setFocus(v=>!v)},focus?'Exit focus mode':'Focus mode'))),
        h('nav',{className:'workspace-tabs','aria-label':'Workspace navigation'},h(NavLink,{to:base,end:true},'Overview'),h(NavLink,{to:base+'/activities'},'Activities'),h(NavLink,{to:base+'/settings'},'Settings')),
        h('div',{className:'workspace-child'},h('p',{className:'eyebrow'},'CHILD ROUTE · OUTLET'),h(Outlet,{context})),
        h('footer',{className:'workspace-demo-footer'},h('span',null,checklist.length+'/3 tasks completed · shared parent state'),h(Link,{to:'/practice'},'← Back to lab'))));
  }
  function WorkspaceOverview(){const {title,checklist}=useOutletContext();return h(React.Fragment,null,h('h3',null,'Overview'),h('p',null,'Working in ',title||'Untitled session','. The parent state is shared with this child.'),h('progress',{max:3,value:checklist.length,'aria-label':'Workspace tasks completed'}),h('p',null,checklist.length+' of 3 activities completed.'));}
  function WorkspaceActivities(){const {checklist,toggleTask}=useOutletContext();return h(React.Fragment,null,h('h3',null,'Activities'),h('p',null,'Mark a task, then switch to Overview. Your progress is shared.'),h('div',{className:'workspace-checklist'},['Review route definitions','Test the navigation','Check dynamic URLs'].map(task=>h('label',{key:task},h('input',{type:'checkbox',checked:checklist.includes(task),onChange:()=>toggleTask(task)}),task))));}
  function WorkspaceSettings(){const {focus}=useOutletContext();return h(React.Fragment,null,h('h3',null,'Settings'),h('p',null,'Current workspace appearance: ',h('strong',null,focus?'Focus mode':'Default mode'),'.'),h('p',null,'Change the appearance in the parent header, then return here. The shared state is still available.'));}
  function NotFound({project=false}){return h(React.Fragment,null,h(PageHeading,{eyebrow:'404 · ROUTE NOT FOUND',title:project?'Project not found':'Page not found'},'The address does not match a page in this project. Head back to the project index or home.'),h(Link,{className:'button primary',to:project?'/projects':'/'},project?'Browse projects':'Return home'));}
  function App(){return h(HashRouter,null,h(Routes,null,h(Route,{element:h(Shell)},h(Route,{index:true,element:h(Home)}),h(Route,{path:'about',element:h(About)}),h(Route,{path:'projects',element:h(Projects)}),h(Route,{path:'projects/:id',element:h(ProjectDetail)}),h(Route,{path:'contact',element:h(Contact)}),h(Route,{path:'courses',element:h(CourseCatalog)}),h(Route,{path:'courses/:courseId',element:h(CourseDetail)}),h(Route,{path:'router-studio',element:h(RouterStudio)}),h(Route,{path:'task1/*',element:h(Task1PortfolioLab)}),h(Route,{path:'task2/*',element:h(Task2CatalogLab)}),h(Route,{path:'task3',element:h(RouterStudio)}),h(Route,{path:'task4/*',element:h(Task4RouterLab)}),h(Route,{path:'task3/exercise-1',element:h(NavigationExperiment)},h(Route,{index:true,element:h(NavigationHome)}),h(Route,{path:'about',element:h(NavigationAbout)})),h(Route,{path:'task3/exercise-2',element:h(Task3ReviewLocator)},h(Route,{path:'products/:productId/reviews/:reviewId',element:h(Task3ReviewDetail)})),h(Route,{path:'task3/exercise-3',element:h(Task3HistoryShell)},h(Route,{index:true,element:h(Task3HistoryForm)}),h(Route,{path:'success',element:h(Task3HistorySuccess)})),h(Route,{path:'task3/exercise-4',element:h(WorkspaceLayout)},h(Route,{index:true,element:h(WorkspaceOverview)}),h(Route,{path:'activities',element:h(WorkspaceActivities)}),h(Route,{path:'settings',element:h(WorkspaceSettings)})),h(Route,{path:'practice',element:h(Practice)}),h(Route,{path:'practice/navigation',element:h(NavigationCockpit)},h(Route,{index:true,element:h(NavigationHome)}),h(Route,{path:'about',element:h(NavigationAbout)})),h(Route,{path:'practice/parameters',element:h(ParameterExperiment)}),h(Route,{path:'practice/history',element:h(HistoryForm)}),h(Route,{path:'practice/layout',element:h(PracticeWorkspaceLayout)},h(Route,{index:true,element:h(WorkspaceOverview)}),h(Route,{path:'activities',element:h(WorkspaceActivities)}),h(Route,{path:'settings',element:h(WorkspaceSettings)})),h(Route,{path:'products/:productId/reviews/:reviewId',element:h(ReviewDetail)}),h(Route,{path:'users/:userId/posts/:postId',element:h(PostDetail)}),h(Route,{path:'success',element:h(Success)}),h(Route,{path:'*',element:h(NotFound)}))));}
  ReactDOM.createRoot(root).render(h(App));
})();