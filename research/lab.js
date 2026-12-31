// These models use small, exact instances. Each view is rebuilt from its state.
(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const dark = document.documentElement, theme = $('#theme');
  function palette(value) {
    dark.dataset.theme=value;
    theme.textContent=value==='dark'?'☀':'◐';
    theme.setAttribute('aria-label',value==='dark'?'切换为浅色':'切换为深色');
  }
  let pref;
  try { pref=localStorage.getItem('coatrain-theme'); } catch {}
  palette(pref || (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
  theme.onclick=()=>{
    palette(dark.dataset.theme==='dark'?'light':'dark');
    try { localStorage.setItem('coatrain-theme',dark.dataset.theme); } catch {}
  };
  const copy=$('[data-copy]');
  if(copy) copy.onclick=async()=>{
    const element=$('pre');
    try { await navigator.clipboard.writeText(element.textContent); $('#copied').textContent='已复制'; }
    catch { const range=document.createRange(); range.selectNodeContents(element);
      window.getSelection().removeAllRanges(); window.getSelection().addRange(range);
      $('#copied').textContent='已选中，请手动复制'; }
  };
  const ink='#193651', sun='#ffd453', coral='#e65735', grass='#389876', paper='#fffdf6';
  const labels=['兔','熊','狐狸','猫','青蛙','熊猫'];
  const g=(x,y,body,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;
  const line=(a,b,color,size,more='')=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${color}" stroke-width="${size}" ${more}/>`;
  const round=(r,fill,sw=0)=>`<circle r="${r}" fill="${fill}" stroke="${ink}" stroke-width="${sw}"/>`;
  const path=(d,f,w=2,c=ink)=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
  const text=(x,y,string,size=17,col=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${col}" font-weight="800" font-size="${size}">${string}</text>`;
  const key=(n,x,y,title,selected,body,r=36)=>g(x,y,`<g role="button" tabindex="0" data-key="${n}" aria-label="${title}" aria-pressed="${selected}" class="key"><circle r="${r}" fill="transparent" class="hit"/><g class="icon">${body}</g></g>`);
  const rect=(x,y,w,h,r,f,b=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${ink}" stroke-width="${b}"/>`;
  const badge=(x,y,s,bg=paper,w=66)=>g(x,y,rect(-w/2,-14,w,28,10,bg,1.8)+text(0,6,s,16));
  function tree(x,y,n=1) {
    return g(x,y,`<ellipse cy="18" rx="18" ry="5" fill="#c3dcb5"/>`+
      path('M0 16V-6','none',4,'#557663')+path('M0 -31 Q-8 -28 -14 -9 Q-22 5 -4 7 Q17 11 14 -6 Q9 -29 0 -31Z','#71b988',1.8,'#437b69')+
      path('M-5 -14 Q-4 -19 0 -22','none',3,'#b8de92'),n);
  }
  function cottage(x,y,scale=1) {
    return g(x,y,`<ellipse cy="19" rx="26" ry="6" fill="#c6d7ad"/>`+rect(-18,-6,36,25,3,'#fff7d5',2)+
      path('M-24 -4L0 -25 24 -4Z','#f48f55',2)+rect(-10,4,9,15,2,'#88bcd6',1.7)+rect(5,3,8,8,1,sun,1.6),scale);
  }
  const sprig='<path d="M-6 -3L-3 1M1 0L3 -6M6 1L9 -1" fill="none" stroke="#81b791" stroke-width="2.3"/>';
  function meadow() {
    let leaves=[[121,48],[220,72],[406,51],[476,102],[44,259],[312,275],[405,300],[128,281],[247,151],[62,112]];
    return `<path fill="#d6ebc5" d="M0 0H122Q114 64 70 63T0 109ZM524 240Q461 222 436 270T359 348H524ZM0 274Q68 246 97 306T174 348H0Z"/>
    <path d="M408 -12Q415 44 486 36T542 99" fill="none" stroke="#a2daeb" stroke-width="29"/>
    <path d="M421 9q8 12 22 11M479 40q20 -4 36 8" stroke="#fff" fill="none" stroke-width="3"/> `+
    tree(25,44,.88)+tree(54,32,.77)+cottage(70,63,.75)+tree(22,316)+tree(88,315,.7)+
    cottage(55,301,1.04)+tree(466,291,1.2)+tree(495,304,.8)+cottage(468,72,.75)+tree(437,56,.7)+
    leaves.map(([x,y])=>g(x,y,sprig)).join('');
  }
  const camera=(num,on)=>`<ellipse cy="25" rx="29" ry="9" fill="#254052" opacity=".16"/>`+
    round(27,on?sun:'#e1e5df',2.6)+path('M-14 -12H-8L-5 -17H5L8 -12H14Q17 -12 17 -9V3Q17 7 13 7H-13Q-17 7 -17 3V-9Q-17 -12 -14 -12Z',on?paper:'#abb4bb',2.3)+
    g(0,-3,round(7,ink)+round(4.5,on?'#7ad2e9':'#eee')+g(1.5,-1.6,round(1.6,'white')))+
    (on?g(11,-8,round(2,coral)):path('M-17 10L16 -17','none',4,coral))+
    g(0,21,round(12,ink)+text(0,6,num,17,paper));
  const roads=[[0,2],[1,2],[0,3],[1,3],[0,4],[4,5],[5,1],[0,6],[6,7],[7,1],[5,7]];
  const roadPos=[[51,171],[473,171],[262,43],[262,296],[174,115],[350,115],[174,226],[350,226]];
  function cameras(off) {
    const bends=[[86,30],[438,30],[86,313],[438,313]];
    let car='';
    const tags=roads.map(e=>e.filter(i=>!off.has(i)).map(i=>i+1).sort().join(' · '));
    const bad=tags.map(s=>!s||tags.indexOf(s)!==tags.lastIndexOf(s));
    const n=bad.indexOf(true), empty=tags.indexOf('');
    let picture=meadow(),plates='';
    roads.forEach(([i,j],k)=>{
      const a=roadPos[i],b=roadPos[j],alert=bad[k];
      const c=bends[k]||[(a[0]+b[0])/2,(a[1]+b[1])/2];
      const d='M'+a.join(' ')+' Q'+c.join(' ')+' '+b.join(' ');
      const stroke=(color,width,extra='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" ${extra}/>`;
      picture+=stroke(alert?'#a83227':'#728c92',17)+stroke(alert?'#fc7351':'#fbfbef',13)+stroke(alert?'white':'#819597',2.4,'stroke-dasharray="6 7"');
      if(alert || (off.size && tags[k].length===1))
        plates+=badge((a[0]+2*c[0]+b[0])/4,(a[1]+2*c[1]+b[1])/4,tags[k]||'？',alert?'#ffaf92':paper,34);
      if(k===0 && !off.size){
        const body=rect(-15,-8,30,16,6,'#ff8053',2)+rect(-8,-6,15,12,3,'#bee5ee',1.5)+
          path('M4 -6V6M-12 -9H-6M-12 9H-6M6 -9H11M6 9H11','none',2.7)+g(12,4,round(1.5,'#fff'))+g(12,-4,round(1.5,'#fff'));
        car=reduced.matches ? g(121,68,'<g transform="rotate(-33)">'+body+'</g>') :
          `<g>${body}<animateMotion path="${d}" dur="3s" keyPoints="0.18;0.54" keyTimes="0;1" calcMode="linear" rotate="auto" fill="freeze"/></g>`;
      }
    });
    const route=k=>roads[k].map(i=>i+1).join('—');
    const title=`开着 ${8-off.size} 台 · `+(empty!==-1?'有路没人拍':n!==-1?'有路撞号了！':'11 条路都认得出');
    const note=empty!==-1?`${route(empty)} 这条路两头都关了，连一个号码也收不到。试着开回一台。`:
      n!==-1?`${route(n)} 和 ${route(tags.lastIndexOf(tags[n]))} 都只报「${tags[n]}」。只看号码，你知道小车走了哪一条吗？`:
      off.size?'还认得出来！小白牌是只剩一台相机拍到的路。再关一台呢？':'比如小车走左上方的路，就会报出 1 和 3。先点 3 号试试。';
    return [picture+plates+car+roadPos.map(([x,y],i)=>key(i,x,y,`${i+1} 号相机`,!off.has(i),camera(i+1,!off.has(i)),40)).join(''),title,note,n>=0];
  }

  const branches=[[0,1],[1,2],[0,3],[0,4],[2,5],[2,6],[3,7],[4,8],[5,9],[6,10]];
  const villages=[[161,171],[262,171],[363,171],[98,105],[98,237],[426,105],[426,237],[37,40],[37,302],[487,40],[487,302]];
  function lamps(on) {
    const lit=new Set(on);let s='';
    for(const [i,j] of branches){
      const litRoad=on.has(i)||on.has(j);
      if(litRoad) {lit.add(i);lit.add(j);}
      s+=line(villages[i],villages[j],litRoad?sun:'#7c99b0',10,litRoad?'class="rays"':'')+line(villages[i],villages[j],litRoad?'#ffffd1':'#c9dceb',2,'stroke-dasharray="4 7"');
    }
    const star=path('M0 -7L2 -2 7 0 2 2 0 7 -2 2 -7 0 -2 -2Z',sun,0);
    s+=g(258,52,round(23,'#fff3c8')+g(11,-8,round(22,'#203f5c')))+[[126,30],[380,54],[302,102],[185,278],[288,238],[238,319],[337,296],[435,142],[56,189]].map(([x,y])=>g(x,y,star,.7)).join('');
    s+=villages.map(([x,y],i)=>key(i,x,y,`${i+1} 号村，${lit.has(i)?'已照亮':'还没亮'}`,on.has(i),
      (lit.has(i)?round(34,'#ffd95340')+round(28,'#ffe7777a'):'')+
      rect(-18,-5,36,25,4,lit.has(i)?'#fff5ce':'#91aec2',2.5)+
      path('M-24 -4L0 -24 24 -4Z',on.has(i)?'#ff8156':'#5f89a2',2.5)+
      rect(-7,1,14,14,2,lit.has(i)?sun:'#2e4e68',1.8)+
      (on.has(i)?g(0,-17,round(10,sun,2)+path('M-4 -1L0 3 5 -4','none',2.6)):'')+
      text(0,37,i+1,14,paper),38)).join('');
    let note='点亮一个村子，看看灯光能沿着路走多远。屋顶打勾的地方装了灯。';
    if(on.size) note=lit.size===11?(on.size===5?'刚好 5 盏！四个角各需要一盏，剩下一盏得照到正中间。':'全亮了！再试试拿走一盏，或把灯挪到岔路口。'):`还差 ${11-lit.size} 个村子。试试照顾四个角，再看看中间的 2 号村。`;
    return [s,`${on.size} 盏灯 · 亮了 ${lit.size} / 11 个村子`,note,false];
  }
  const face=(x,y,i,chosen=false)=>g(x,y,round(36,chosen?sun:paper,2.6)+animal(i));
  const trail=(a,b,yes=true)=>line(a,b,yes?grass:'#7b8999',yes?7:4,yes?'':'stroke-dasharray="7 10"');
  const join=(i,x,y,s,on)=>key(i,x,y,s,on,round(23,on?grass:paper,2.4)+path('M-10 0H10'+(on?'':'M0 -10V10'),'none',4,on?paper:ink),38);
  function partners(on) {
    const L=[67,169],R=[457,169],T=[262,68],B=[262,270];
    const a=on.has(0),b=on.has(1);
    let s=trail(L,T)+trail(B,R)+trail(T,R,a)+trail(B,L,b);
    s+=face(...L,0)+face(...R,1)+face(...T,2,a)+face(...B,3,b);
    s+=badge(67,231,'小兔')+badge(457,231,'小熊')+badge(262,127,'狐狸')+badge(262,327,'小猫');
    s+=join(0,360,118,'狐狸和小熊交朋友',a)+join(1,164,219,'小猫和小兔交朋友',b);
    const list=[a?'狐狸':'',b?'小猫':''].filter(Boolean);
    return [s,`小兔认识 ${1+Number(b)}/2　·　小熊认识 ${1+Number(a)}/2`,
       on.size?`${list.join('、')}${on.size===2?'都':''}能当搭档了！两边各认识一半时，只需一边多认识一位就够了。`:'实线表示认识。点虚线上的「+」，让一对新朋友握手。',false];
  }
  // Nagy's three-class example. The class weights are explained in paper 04.
  function picnic(on) {
    const P=[[262,48],[176,178],[348,178],[65,277],[459,277]],fixed=[[0,1],[0,2],[1,4],[2,3],[3,4]];
    const x=on.has(3)?3:on.has(1)?1:0,y=on.has(4)?4:on.has(2)?2:0,linked=on.has(5);
    const win=x===1&&y===2&&linked;
    if(linked)fixed.push([1,2]);
    let s=win?'<g class="filled">'+path('M262 48L176 178H348Z','#ffdc66',0)+'</g>':'';
    s+=path('M176 178L65 277','none',80,'#f7d8b7');
    s+=line(P[2],P[4],'#bddcec',80);
    s+=trail(P[1],P[2],linked);
    for(const [i,j] of fixed){
      if(i===2&&j===3)s+=line(P[i],P[j],'#fff9ed',13);
      s+=line(P[i],P[j],win&&j<=2?'#bd4f22':((!i||on.has(i))&&on.has(j)?grass:'#8397a4'),6);
    }
    s+=face(...P[0],5,true)+badge(343,50,'甲班',paper);
    s+=badge(79,174,'乙班','#fdd19b')+badge(445,174,'丙班','#bfe1ff');
    for(const i of [1,2,3,4])s+=key(i,...P[i],(i%2?'乙班':'丙班')+labels[i-1],on.has(i),face(0,0,i-1,on.has(i))+(on.has(i)?g(24,-27,round(12,ink)+text(0,6,'✓',16,paper)):''),41);
    s+=join(5,262,178,'小兔和小熊交朋友',linked);
    const missing=!x||!y?'熊猫已经选好了。再从橙色和蓝色的班级里各选一位。':
       x===3||y===4?`熊猫不认识${x===3?'狐狸':'小猫'}。换一位和熊猫有连线的同学吧。`:'小兔和小熊还不认识。点它们中间的「+」，再看一次。';
    return [s,win?'三条线合上了！':`选好了 ${1+Number(!!x)+Number(!!y)} / 3 位代表`,
      win?'熊猫、小兔、小熊两两认识。点「−」拆掉这条线，还能找到另一队吗？':missing,false];
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const experiments=[...document.querySelectorAll('[data-lab]')];
  const picks=[...document.querySelectorAll('.pick')];
  const groups=[];
  for(const section of experiments){
    const i=+section.dataset.lab, draw=$('.drawing',section), report=$('.report',section);
    const state=new Set(),view=[cameras,lamps,partners,picnic][i];
    const seq=[[2,3],[3,4,5,6,1],[0],[1,2,5]][i];
    let timer, active;
    function refresh(focus=-1){
      const [content,headline,body,alert]=view(state);
      draw.innerHTML=`<svg viewBox="0 0 524 348" role="group" aria-label="${['八个路口和十一条路','十一个村子和十条山路','小兔和小熊的朋友','甲乙丙三班的朋友'][i]}" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
      if(focus>=0){
        const target=$(('[data-key="'+focus+'"]'),draw);
        target.focus({preventScroll:true});
        target.classList.add('changed');
      }
      $('b',report).textContent=headline; $('span',report).textContent=body;
      report.classList.toggle('warn',alert);
    }
    function stop(){clearTimeout(timer);active=false;section.removeAttribute('data-playing');}
    function move(k,manual){
      if(manual)stop();
      if(i===3&&k<5)state.delete(k>2?k-2:k+2);
      if(state.has(k))state.delete(k);else state.add(k);
      refresh(manual?k:-1);
    }
    function input(e){
      const key=e.target.closest('[data-key]');
      if(!key || (e.type==='keydown'&&e.key!=='Enter'&&e.key!==' '))return;
      e.preventDefault();move(+key.dataset.key,true);
    }
    draw.addEventListener('click',input);draw.addEventListener('keydown',input);
    $('[data-reset]',section).onclick=()=>{stop();state.clear();refresh();};
    $('[data-demo]',section).onclick=()=>{
      stop();state.clear();refresh();active=true;section.setAttribute('data-playing','');
      let step=0;
      function run(){
        if(!active)return;
        move(seq[step++],false);
        const el=$('[data-key="'+seq[step-1]+'"]',draw);
        el.classList.add('changed');
        if(step<seq.length)timer=setTimeout(run,reduced.matches?0:i===1?550:1020);
        else stop();
      }
      run();
    };
    groups.push({section,stop,refresh});refresh();
  }
  function choose(index) {
    for(const [i,el] of picks.entries()){
      groups[i].stop();
      el.setAttribute('aria-current',i===index?'true':'false');
      groups[i].section.hidden=i!==index;
    }
  }
  if(picks.length){
    function indexFromHash(){return Math.max(0,picks.findIndex(a=>a.hash===location.hash));}
    choose(indexFromHash());
    const show=(index,scroll)=>{
      choose(index);
      if(scroll)$('#lab').scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
    };
    document.querySelectorAll('a[href^="#lab-"]').forEach(a=>a.onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      if(location.hash!==a.hash)history.pushState(null,'',a.hash);
      show(indexFromHash(),!a.matches('.pick'));
    });
    window.addEventListener('popstate',()=>{if(location.hash.startsWith('#lab-')||location.hash==='')show(indexFromHash(),true);});
    if(location.hash.startsWith('#lab-'))window.addEventListener('load',()=>$('#lab').scrollIntoView({behavior:'instant'}));
  }
})();
