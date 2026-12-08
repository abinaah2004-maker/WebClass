/* Week 13.2 — Task 4: seven interactive React Router labs */
(function () {
  const React = window.React, Router = window.ReactRouterDOM;
  if (!React || !Router) { window.Week13Task4 = {}; return; }
  const h = React.createElement;
  const displayUrl = (location) => 'abinaah2004-maker.github.io/WebClass/week13-friday/#' + location.pathname + location.search;
  const {useState,useEffect} = React;
  const {Link,NavLink,Routes,Route,Outlet,useLocation,useNavigate,useParams,useSearchParams,Navigate} = Router;

  const products = [
    {id:'1',name:'Keyboard',price:59,detail:'A compact mechanical keyboard.'},
    {id:'2',name:'Mouse',price:25,detail:'A lightweight wireless mouse.'},
    {id:'3',name:'Monitor',price:189,detail:'A 27-inch display for a desk setup.'}
  ];
  const books = [
    {title:'Eloquent JavaScript',topic:'JavaScript',year:2018},
    {title:'You Don’t Know JS',topic:'JavaScript',year:2020},
    {title:'Learning React',topic:'React',year:2020},
    {title:'Road to React',topic:'React',year:2024},
    {title:'CSS in Depth',topic:'CSS',year:2024}
  ];

  function DemoSetup() {
    const location=useLocation(),{pathname}=location;
    return h('div',{className:'t4-browser'},
      h('div',{className:'t4-browserbar'},h('span',null,'●'),h('span',null,'●'),h('span',null,'●'),h('code',null,displayUrl(location))),
      h('nav',{className:'t4-nav'},h(Link,{to:'/task4/setup'},'Home'),h(Link,{to:'/task4/setup/about'},'About'),h(Link,{to:'/task4/setup/missing'},'Broken link')),
      h('div',{className:'t4-demo-screen'},h(Routes,null,
        h(Route,{path:'setup',element:h(React.Fragment,null,h('h3',null,'Home'),h('p',null,'This page matched the home route. Try the broken link to test the catch-all route.'))}),
        h(Route,{path:'setup/about',element:h(React.Fragment,null,h('h3',null,'About'),h('p',null,'This page matched /about.'))}),
        h(Route,{path:'*',element:h(React.Fragment,null,h('span',{className:'t4-error-code'},'404'),h('h3',null,'No route matches this path'),h('p',null,'The wildcard path="*" route catches unknown URLs.'))}))));
  }

  function DemoLinks() {
    const location=useLocation();
    const pages=['home','blog','shop'];
    return h('div',{className:'t4-demo-screen'},
      h('div',{className:'t4-link-compare'},
        h('section',null,h('p',{className:'t4-mini-label'},'LINK'),h('nav',{className:'t4-nav'},pages.map(p=>h(Link,{key:p,to:'/task4/nav/'+p},p[0].toUpperCase()+p.slice(1)))),
          h('small',null,'Client-side navigation without a full reload.')),
        h('section',null,h('p',{className:'t4-mini-label'},'NAVLINK'),h('nav',{className:'t4-nav'},pages.map(p=>h(NavLink,{key:p,to:'/task4/nav/'+p,className:({isActive})=>isActive?'t4-active':''},p[0].toUpperCase()+p.slice(1)))),
          h('small',null,'Adds active styling and aria-current automatically.'))),
      h('div',{className:'t4-route-readout'},'Current URL: ',h('strong',null,displayUrl(location))));
  }

  function ProductRoute() {
    const {productId}=useParams();
    const item=products.find(p=>p.id===productId);
    return h('div',{className:'t4-result-card'},
      h('span',{className:'t4-mini-label'},'useParams()'),
      h('code',null,'{ productId: "'+productId+'" }'),
      item?h(React.Fragment,null,h('h3',null,item.name+' · $'+item.price),h('p',null,item.detail)):h('p',null,'No product exists with ID '+productId+'.'));
  }
  function DemoParams() {
    return h('div',{className:'t4-demo-screen'},
      h('nav',{className:'t4-nav'},products.map(p=>h(NavLink,{key:p.id,to:'/task4/products/'+p.id},p.name)),h(NavLink,{to:'/task4/products/99'},'Unknown ID')),
      h(Routes,null,h(Route,{path:'products/:productId',element:h(ProductRoute)}),h(Route,{path:'*',element:h('p',{className:'t4-hint'},'Choose a product above to read its dynamic route parameter.')})));
  }

  function DemoNavigate() {
    const navigate=useNavigate(),location=useLocation();
    // Keep this teaching demo's history inside Task 4. Using navigate(-1)
    // would leave the lab and could land on Task 1 or another unrelated page.
    const [entries,setEntries]=useState([location.pathname]);
    const [index,setIndex]=useState(0);
    const [message,setMessage]=useState('Use the buttons to add or replace history entries.');
    function go(path,replace){
      if(replace){
        setEntries(previous=>{const next=previous.slice(0,index+1);next[index]=path;return next;});
        setMessage('The current Task 4 history entry was replaced.');
      }else{
        setEntries(previous=>[...previous.slice(0,index+1),path]);
        setIndex(previous=>previous+1);
        setMessage('A new Task 4 history entry was pushed.');
      }
      navigate(path,{replace:!!replace});
    }
    function back(){
      if(index<=0){setMessage('You are already at the first step in this Task 4 history demo.');return;}
      const nextIndex=index-1;setIndex(nextIndex);navigate(entries[nextIndex]);
      setMessage('Moved back one step inside the Task 4 demo.');
    }
    function forward(){
      if(index>=entries.length-1){setMessage('There is no next step in this Task 4 history demo.');return;}
      const nextIndex=index+1;setIndex(nextIndex);navigate(entries[nextIndex]);
      setMessage('Moved forward one step inside the Task 4 demo.');
    }
    return h('div',{className:'t4-demo-screen'},
      h('p',null,'Current path: ',h('code',null,displayUrl(location))),
      h('div',{className:'t4-button-row'},
        h('button',{type:'button',onClick:()=>go('/task4/history/step-2')},'Push step 2'),
        h('button',{type:'button',onClick:()=>go('/task4/history/step-3')},'Push step 3'),
        h('button',{type:'button',onClick:()=>go('/task4/history/done',true)},'Replace with done'),
        h('button',{type:'button',className:'t4-secondary',onClick:back},'Back (−1)'),
        h('button',{type:'button',className:'t4-secondary',onClick:forward},'Forward (+1)')),
      h('p',{className:'t4-status','role':'status'},message),
      h('p',{className:'t4-hint'},'Tip: push step 2, push step 3, then press Back. Compare that with Replace.'),
      h('p',{className:'t4-hint'},'Demo history: ',entries.map((entry,i)=>(i?' → ':'')+(i===index?'['+entry.split('/').pop()+']':entry.split('/').pop())).join(''))));
  }

  function SettingsLayout() {
    return h('div',{className:'t4-settings'},
      h('aside',null,h('strong',null,'Settings'),h(NavLink,{to:'/task4/settings',end:true},'General'),h(NavLink,{to:'/task4/settings/profile'},'Profile'),h(NavLink,{to:'/task4/settings/security'},'Security')),
      h('section',null,h('p',{className:'t4-mini-label'},'CHILD ROUTE RENDERED IN OUTLET'),h(Outlet)));
  }
  function DemoNested() {
    return h('div',{className:'t4-demo-screen'},
      h(Routes,null,
        h(Route,{path:'settings',element:h(SettingsLayout)},
          h(Route,{index:true,element:h(React.Fragment,null,h('h3',null,'General settings'),h('p',null,'This is the index child route for /settings.'))}),
          h(Route,{path:'profile',element:h(React.Fragment,null,h('h3',null,'Profile'),h('p',null,'Your profile settings live inside the same parent layout.'))}),
          h(Route,{path:'security',element:h(React.Fragment,null,h('h3',null,'Security'),h('p',null,'Security settings also render inside the shared parent.'))})),
        h(Route,{path:'*',element:h('div',null,h('p',null,'Choose a nested settings page:'),h('nav',{className:'t4-nav'},h(NavLink,{to:'/task4/settings',end:true},'General'),h(NavLink,{to:'/task4/settings/profile'},'Profile'),h(NavLink,{to:'/task4/settings/security'},'Security')))})));
  }

  function DemoSearch() {
    const [params,setParams]=useSearchParams();
    const query=params.get('q')||'', sort=params.get('sort')||'title';
    const visible=books.filter(b=>b.title.toLowerCase().includes(query.toLowerCase())||b.topic.toLowerCase().includes(query.toLowerCase()))
      .sort((a,b)=>sort==='year'?b.year-a.year:a.title.localeCompare(b.title));
    function update(key,value){const next=new URLSearchParams(params);if(value)next.set(key,value);else next.delete(key);setParams(next,{replace:key==='q'});}
    return h('div',{className:'t4-demo-screen'},
      h('div',{className:'t4-fields'},
        h('label',null,'Search title or topic',h('input',{value:query,onChange:e=>update('q',e.target.value),placeholder:'Try “React”'})),
        h('label',null,'Sort results',h('select',{value:sort,onChange:e=>update('sort',e.target.value)},h('option',{value:'title'},'Title A–Z'),h('option',{value:'year'},'Newest first')))),
      h('p',{className:'t4-url-state'},'URL query: ',h('code',null,params.toString()||'(none)')),
      h('ul',{className:'t4-book-list'},visible.map(b=>h('li',{key:b.title},h('strong',null,b.title),h('span',null,b.topic+' · '+b.year)))),
      visible.length===0&&h('p',{className:'t4-hint'},'No matching books. Try another search.'));
  }

  function ProtectedPage({user}) {
    const location=useLocation();
    if(!user)return h(Navigate,{to:'/task4/private/login',replace:true,state:{from:location.pathname}});
    return h('div',{className:'t4-result-card'},h('span',{className:'t4-mini-label'},'PROTECTED CONTENT'),h('h3',null,'Welcome, '+user),h('p',null,'You can see this page because the demo user is signed in.'));
  }
  function LoginPage({user,setUser}) {
    const navigate=useNavigate(),location=useLocation();
    const from=location.state&&location.state.from||'/task4/private/dashboard';
    return h('div',{className:'t4-result-card'},h('span',{className:'t4-mini-label'},'LOGIN PAGE'),h('h3',null,user?'Already signed in':'Access required'),h('p',null,location.state&&location.state.from?'Sign in to continue to '+location.state.from+'.':'Sign in to open the protected pages.'),
      h('button',{type:'button',onClick:()=>{setUser('Abinash');navigate(from,{replace:true});}},'Log in as demo user'));
  }
  function PrivateRoutes({user,setUser}) {
    return h(Routes,null,
      h(Route,{path:'private/login',element:h(LoginPage,{user,setUser})}),
      h(Route,{path:'private/dashboard',element:h(ProtectedPage,{user})}),
      h(Route,{path:'private/grades',element:h(ProtectedPage,{user})}),
      h(Route,{path:'*',element:h('p',{className:'t4-hint'},'Choose Dashboard or Grades. Protected pages redirect to login when signed out.')}));
  }
  function DemoProtected({user,setUser}) {
    return h('div',{className:'t4-demo-screen'},
      h('div',{className:'t4-authbar'},h('span',null,user?'Signed in as '+user:'Signed out'),user&&h('button',{type:'button',className:'t4-secondary',onClick:()=>setUser(null)},'Log out')),
      h('nav',{className:'t4-nav'},h(NavLink,{to:'/task4/private/dashboard'},'Dashboard 🔒'),h(NavLink,{to:'/task4/private/grades'},'Grades 🔒')),
      h(PrivateRoutes,{user,setUser}));
  }

  const labs=[
    {id:'01',title:'Setup & 404',short:'Routes and fallback',desc:'Match a URL to a page and catch unknown paths with a wildcard route.',code:'<Routes>\\n  <Route path=\"/\" element={<Home />} />\\n  <Route path=\"/about\" element={<About />} />\\n  <Route path=\"*\" element={<NotFound />} />\\n</Routes>',start:'/task4/setup',base:'/task4/setup'},
    {id:'02',title:'Link vs NavLink',short:'Active navigation',desc:'Both navigate without reloading. NavLink also exposes whether its destination is active.',code:'<Link to=\"/blog\">Blog</Link>\\n<NavLink to=\"/blog\">Blog</NavLink>\\n\\n// NavLink adds aria-current=\"page\"\\n// and can apply an active class.',start:'/task4/nav/home',base:'/task4/nav'},
    {id:'03',title:'Dynamic useParams',short:'URL segments',desc:'Read a variable segment such as :productId and use it to find matching data.',code:'<Route path=\"products/:productId\"\\n  element={<ProductPage />} />\\n\\nfunction ProductPage() {\\n  const { productId } = useParams();\\n}',start:'/task4/products/1',base:'/task4/products'},
    {id:'04',title:'useNavigate',short:'History control',desc:'Navigate from code: push a new entry, replace the current entry, or move through history.',code:'const navigate = useNavigate();\\nnavigate(\"/step-2\");\\nnavigate(\"/done\", { replace: true });\\nnavigate(-1); // Back\\nnavigate(1);  // Forward',start:'/task4/history/step-1',base:'/task4/history'},
    {id:'05',title:'Nested routes & Outlet',short:'Shared page layouts',desc:'Keep a parent layout visible while the matching child route renders inside Outlet.',code:'<Route path=\"settings\" element={<SettingsLayout />}>\\n  <Route index element={<General />} />\\n  <Route path=\"profile\" element={<Profile />} />\\n</Route>\\n\\nfunction SettingsLayout() {\\n  return <><Sidebar /><Outlet /></>;\\n}',start:'/task4/settings',base:'/task4/settings'},
    {id:'06',title:'useSearchParams',short:'URL query state',desc:'Search and sort a collection while keeping the current filters in a shareable URL.',code:'const [params, setParams] = useSearchParams();\\nconst q = params.get(\"q\") ?? \"\";\\n\\nconst next = new URLSearchParams(params);\\nnext.set(\"q\", \"react\");\\nsetParams(next);',start:'/task4/search',base:'/task4/search'},
    {id:'07',title:'ProtectedRoute',short:'Login and redirects',desc:'Redirect signed-out visitors to login, remember their destination, then return after sign-in.',code:'function ProtectedRoute({ children }) {\\n  const { user } = useAuth();\\n  const location = useLocation();\\n  if (!user) return <Navigate to=\"/login\"\\n    replace state={{ from: location.pathname }} />;\\n  return children;\\n}',start:'/task4/private/dashboard',base:'/task4/private'}
  ];

  function Task4RouterLab() {
    const navigate=useNavigate(),location=useLocation();
    const routeLab=labs.find(item=>location.pathname===item.base||location.pathname.startsWith(item.base+"/"))||labs[0];
    const [user,setUser]=useState(null);
    const active=routeLab.id;
    const lab=routeLab;
    const demos={
      '01':h(DemoSetup),
      '02':h(DemoLinks),
      '03':h(DemoParams),
      '04':h(DemoNavigate),
      '05':h(DemoNested),
      '06':h(DemoSearch),
      '07':h(DemoProtected,{user,setUser})
    };
    function openLab(item){navigate(item.start);}
    const currentIndex=labs.findIndex(item=>item.id===active);
    const previous=labs[currentIndex-1],next=labs[currentIndex+1];
    return h('section',{className:'t4-lab'},
      h('header',{className:'t4-heading'},h('p',{className:'eyebrow'},'WEEK 13.2 · TASK 4 · INTERACTIVE LAB'),h('h1',null,'React Router, in action.'),h('p',{className:'intro'},'Seven hands-on experiments. Each activity stays inside this practice studio while its URL demonstrates the route being tested.')),
      h('div',{className:'t4-lab-layout'},
        h('aside',{className:'t4-index','aria-label':'Task 4 exercises'},h('p',{className:'t4-mini-label'},'EXERCISE INDEX'),labs.map(item=>h('button',{key:item.id,type:'button',className:active===item.id?'t4-index-active':'','aria-current':active===item.id?'step':undefined,onClick:()=>openLab(item)},h('span',null,item.id),h('span',null,item.title),h('small',null,item.short)))),
        h('div',{className:'t4-main-panel'},
          h('div',{className:'t4-lab-title'},h('div',null,h('p',{className:'t4-mini-label'},'EXERCISE '+lab.id),h('h2',null,lab.title),h('p',null,lab.desc)),h('span',{className:'t4-count'},lab.id+' / 07')),
          h('div',{className:'t4-workspace'},
            h('section',{className:'t4-live'},h('div',{className:'t4-panel-head'},h('span',null,'LIVE DEMO'),h('code',null,displayUrl(location))),demos[active]),
            h('section',{className:'t4-source'},h('div',{className:'t4-panel-head'},h('span',null,'KEY PATTERN')),h('pre',null,h('code',null,lab.code)))),
          h('nav',{className:'t4-step-nav','aria-label':'Move between Task 4 exercises'},
            previous?h('button',{type:'button',className:'t4-step-button',onClick:()=>openLab(previous)},'← '+previous.title):h('span',null,'START OF LAB'),
            next?h('button',{type:'button',className:'t4-step-button t4-step-next',onClick:()=>openLab(next)},next.title+' →'):h('span',null,'END OF LAB')))),
      h('div',{className:'t4-bottom-nav'},h('span',null,'Task 4 · '+String(currentIndex+1)+' of 7 activities'),h(Link,{to:'/task3'},'← Back to Task 3')));
  }

  window.Week13Task4={Task4RouterLab};
})();