(() => {
  const root = document.getElementById('modes');
  if (!root) return;
  const pts = [[128,120],[200,120],[272,120],[80,64],[80,176],[320,64],[320,176],[24,32],[24,208],[376,32],[376,208]];
  const edges = [[0,1],[1,2],[0,3],[0,4],[2,5],[2,6],[3,7],[4,8],[5,9],[6,10]];
  // Smallest root of x³ − 6x² + 8x − 1, then the two independent arm modes.
  const a = .139194146888297, b = 1-a, c = (2-a)*b-1, d = (Math.sqrt(5)-1)/2;
  const values = [0,a,1-d,1-d];
  const shapes = [pts.map(()=>1),[c,0,-c,b,b,-b,-b,1,1,-1,-1],
    [0,0,0,d,-d,0,0,1,-1,0,0],[0,0,0,0,0,d,-d,0,0,1,-1]];
  // Check L v = λ v against the drawn edges before starting the demonstration.
  shapes.forEach((v,k) => {
    const r = v.map(x=>-values[k]*x);
    for (const [i,j] of edges) { r[i]+=v[i]-v[j]; r[j]+=v[j]-v[i]; }
    if (r.some(x=>!(Math.abs(x)<1e-12))) throw Error('Tree mode mismatch');
  });
  const names = ['整体平移','两边摇','左边摇','右边摇'];
  const hints = [
    '所有点一起挪了同样远，彼此的位置没变。这个零值也要数，但它不会自己来回振动。',
    '盯住最中间的白点。它停在原地，左边上升时右边下降，像跷跷板一样。',
    '只看左边的两根枝条。一根往上，另一根就往下，右半棵树都不动。',
    '这回换右边的枝条摇。和左边一样快，可是动的是另一组点。'
  ];
  const ink='#193651', paper='#fffdf6', gold='#ffd453', green='#31876a';
  root.innerHTML = `<style>
  #modes{color:${ink};background:${paper};border:2px solid ${ink};border-radius:24px;box-shadow:0 4px 0 ${ink};width:100%;min-width:0;box-sizing:border-box;padding:clamp(12px,2.4vw,26px);margin:24px 0;container-type:inline-size;text-align:left;font:inherit}
  #modes *{box-sizing:border-box}
  #modes .mtop{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:14px;font-size:clamp(18px,3vw,24px);font-weight:850;line-height:1.35}
  #modes .mtop b{font-size:18px;color:${ink};background:${gold};border-radius:12px;padding:3px 12px}
  #modes .mgrid{display:grid;grid-template-columns:1.4fr 1fr;align-items:center;gap:20px}
  #modes .mfield{border-radius:18px;background:radial-gradient(#b5dcca 1px,transparent 1.3px) center / 18px 18px,#eaf7ed;padding:9px 5px}
  #modes svg{display:block;width:100%;max-width:540px;height:auto;margin:auto;overflow:visible}
  #modes .mpicks{display:grid;grid-template-columns:repeat(2,1fr);gap:9px}
  #modes button{display:block;cursor:pointer;width:100%;min-height:44px;font:inherit;font-weight:750;font-size:15px;line-height:1.5;border:2px solid ${ink};border-radius:15px;padding:7px 3px;color:${ink};background:${paper};text-align:center}
  #modes button[aria-pressed=true]{background:${gold};box-shadow:0 3px 0 ${ink}}
  #modes button:focus-visible{outline:3px solid ${green};outline-offset:3px}
  #modes button:hover{box-shadow:0 3px 0 ${ink}}
  #modes button small{display:block;line-height:1.6;font-family:inherit;font-size:13px;font-weight:600;font-variant-numeric:tabular-nums}
  #modes button.mplay{background:${ink};color:${paper}}
  #modes .mhint,#modes .mnote{color:inherit;font:inherit;font-size:15px;line-height:1.7;letter-spacing:normal;margin:14px 0;overflow-wrap:anywhere}
  #modes .mnote{border-top:2px dashed #cbded6;padding-top:12px;margin-bottom:0}
  @container(max-width:610px){#modes .mgrid{grid-template-columns:1fr;gap:12px}#modes .mhint{margin:11px 0}#modes svg{max-width:405px}}
  </style>
  <div class="mtop">小树会怎么摇？<b>μ = 4</b></div>
  <div class="mgrid"><div class="mfield">
  <svg viewBox="0 0 400 240" role="img" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round">
    <path fill="none" stroke-opacity=".32" stroke-width="2" stroke-dasharray="4 5" d="${edges.map(([i,j])=>'M'+pts[i]+'L'+pts[j]).join('')}"/>
    <path class="mbranch" fill="none" stroke-width="4"/>
    ${pts.map((_,i)=>`<g><circle r="${i>=7?13:10}" stroke-width="2.7"/>
    ${i>=7?'<path d="M-5 -3v2 M5 -3v2 M-3 3Q0 6 3 3" fill="none" stroke-width="2.2"/>':'<path d="M-5 -3L-3 -5" stroke="white" stroke-width="2.5"/>'}</g>`).join('')}
  </svg></div>
  <div><div class="mpicks" role="group" aria-label="选择一种姿势">
  ${names.map((s,i)=>`<button type="button">${s}<small>λ ${i?'≈ '+values[i].toFixed(5):'= 0'}</small></button>`).join('')}
  </div><div class="mhint" aria-live="polite"></div><button type="button" class="mplay"></button></div></div>
  <div class="mnote"><b>为什么数出 4 个？</b> μ 数的是从 0 开始、小于 1 的拉普拉斯特征值。左右两种摇法互不依赖，虽然数值相同，也要算两次，这叫重根。下一个值正好是 1，就不算了。换个地方点灯，树的连线没变，这些数也不变。</div>`;
  const svg=root.querySelector('svg'), lines=svg.querySelector('.mbranch'), dots=svg.querySelectorAll('g');
  const picks=root.querySelectorAll('.mpicks button'), play=root.querySelector('.mplay');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let mode=1, phase=0, playing=!motion.matches, shifted=true, visible=true, prev=0, frame;
  function draw() {
    const v=shapes[mode], dy=mode ? 16*Math.cos(phase) : (shifted?16:0);
    const xy=pts.map(([x,y],i)=>[x,y-dy*v[i]]);
    lines.setAttribute('d',edges.map(([i,j])=>'M'+xy[i]+'L'+xy[j]).join(''));
    dots.forEach((dot,i)=>dot.setAttribute('transform','translate('+xy[i]+')'));
  }
  function tick(now) {
    if(prev) phase+=Math.min(now-prev,80)*.005*Math.sqrt(values[mode]);
    prev=now; draw(); frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame); prev=0; draw();
    play.textContent=mode ? (playing?'Ⅱ　暂停':'▶　播放') : (shifted?'看看原位':'一起平移');
    if(mode && visible && playing) frame=requestAnimationFrame(tick);
  }
  function choose(k) {
    mode=k; phase=0; shifted=true;
    picks.forEach((el,i)=>el.setAttribute('aria-pressed',String(k===i)));
    root.querySelector('.mhint').textContent=hints[k];
    svg.setAttribute('aria-label','十一点树，'+names[k]+'。'+hints[k]);
    dots.forEach((dot,i)=>{const x=shapes[k][i]; dot.setAttribute('fill',x===0?paper:x>0?gold:green);});
    sync();
  }
  picks.forEach((el,i)=>el.onclick=()=>choose(i));
  play.onclick=()=>{if(mode) playing=!playing; else shifted=!shifted; sync();};
  motion.addEventListener('change',()=>{if(motion.matches){playing=false;sync();}});
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(root);
  choose(mode);
})();
