"""Run python3 -B tools/build.py from the repository. No external dependencies."""
import json
from pathlib import Path
from html import escape as esc
ROOT=Path(__file__).resolve().parent.parent
URL="https://yiyuxi123.github.io/"
ORCID="https://orcid.org/0009-0001-5120-2046"
SCHOLAR="https://scholar.google.com/citations?user=SY38ZBUAAAAJ&hl=zh-CN"
PERSON={"@type":"Person","name":"Yufeng Wang","alternateName":"汪雨锋","url":URL,"sameAs":[ORCID,SCHOLAR,"https://github.com/yiyuxi123"]}
# Keep these numbers stable. Existing inbound links use paper-01 and paper-02.
papers=[
dict(id="2608.19455",v=4,first="2026-08-19",last="2026-12-30",pages=31,
title="Extremal gaps for identifying vertex covers and weighted Turán stability",
cn="识别顶点覆盖的极值缺口与加权 Turán 稳定性",tab="路口相机",tag="识别顶点覆盖",
q="关掉两台相机，<br>还分得清<em>每条路</em>吗？",
intro="小车只走一条路。路两头的相机开着，就会报出自己的号码。只看报来的号码，你能猜出小车走的是哪条路吗？",
task="点两个路口关掉相机，看看哪条路出了问题。",demo="演示一次",
result="8 个路口，最少 7 台相机",
plain="一共有 28 种关掉两台的办法。11 种会关掉相邻的两台，它们中间那条路就没人拍。剩下的 17 种呢？关掉的两个路口一定有一个共同的邻居。通往这个邻居的两条路，都会只报出邻居的号码。",
bridge="只关一台就没问题。每条路要么报出两个端点，要么报出它与关机路口相连的那个端点，都能认出来。旧猜想算出的上限比 7 还小一点，偏偏这张图就要 7 台。这一个例子足以推翻原来的猜想。",
summary="8 个顶点的反例比原猜想的上界多出 1/17。新版还研究了图变大时，最接近极值的图有什么共同结构。",
en="On an eight-vertex graph, seven cameras are necessary to distinguish all eleven edges by their active endpoints. The paper determines the minimum order of counterexamples at each maximum degree and studies the gap and the structure of near maximizers.",
math="τᴰ = 7　>　118/17",
mathtext="识别顶点覆盖要求每条边与所选顶点集的交集非空，并且这些交集两两不同。补集中的点两两相距至少 3，所以 τᴰ = n − ρ，其中 ρ 是最大填充数。图 H₂,₂ 的直径是 2，故 ρ = 1。代入 n = 8、m = 11、最大度 Δ = 4，得到 Henning–Yeo 猜想的上界 118/17。",
more="对每个 Δ ≥ 4，最小反例有 Δ + 4 个顶点。连通图每个顶点的最大缺口具有二阶展开 1/Δ − 2√2/Δ³ᐟ² + O(Δ⁻⁷⁹ᐟ⁴⁰)。在 n ∼ xΔ³ᐟ² 的尺度上，论文刻画了近极值图的分组结构，并研究了使无团图成为多部图所需删除的顶点权重。",
progress="v4 更改题名，加强了固定贪心划分的删除界。由邻接表恢复近极值图分组的算法用时 O(n²/r)，其中 r 为填充数。"),
dict(id="2608.27602",v=1,first="2026-08-27",last="2026-08-27",pages=54,
title="Sharp Order Laws and Finite-Defect Stability for Domination versus Small Laplacian Eigenvalues in Trees",
cn="树上的支配数与小拉普拉斯特征值",tab="山村点灯",tag="树与图的谱",
q="山里的小村庄，<br>最少要点<em>几盏灯</em>？",
intro="一盏灯能照亮自己的村子，还能照亮沿一条路直接到达的村子。再远一点，光就照不到了。",
task="点村子放灯，再点一次取走。试试只用 5 盏。",demo="看一种点法",
result="5 盏灯，4 种慢动作",
plain="看看最外面的四个村子。它们离得很远，没法共用同一盏灯。照亮它们的四盏灯，又都够不到正中间的村子。所以还要第 5 盏。你找到的摆法，可能和演示的不一样。",
bridge="想象把村子换成小球，把路换成弹簧。整张网有几种振动得很慢的方式？按论文的标准，这张图有 4 种，连整张网一起平移也算一种。换个地方点灯，这个数字不会变。我们想知道，这两种数法能差多远。",
summary="对每一种大小的树，论文给出两个计数之间的精确极值。至少有 29 个顶点时，比值才有可能超过 9/7。",
en="How far apart can a tree’s domination number and its count of small Laplacian eigenvalues be? An exact law for every order identifies the first possible strict crossing of 9/7. For subcubic trees the paper also describes structures with fixed defect.",
math="max (7γ − 9μ) = ⌊(n − 20)/9⌋",
mathtext="最大值取遍所有 n 个顶点的树，n ≥ 2。γ 是最小支配集的大小，μ 按重数统计拉普拉斯矩阵在 [0, 1) 内的特征值。图中的 11 点树 W(K₂) 有 γ = 5、μ = 4，故 7γ − 9μ = −1，恰好达到上界。",
more="当 n 从 28 增至 29 时，上式右边第一次从 0 变成 1。因此 29 是 γ/μ 能超过 9/7 的最小阶。对最大度至多 3 的树，论文刻画了等号结构，并证明固定缺陷下，去掉可重复拼块后，剩余核心的大小有界。",
progress="v1 给出至缺陷参数 Φ = 42 的显式分类。一般性结论依赖符号证明，计算用于有限清单与核验。"),
dict(id="2612.23464",v=1,first="2026-12-14",last="2026-12-14",pages=15,
title="The density Turán problem for complete bipartite graphs and a counterexample to uniform star decomposition",
cn="完全二部图的密度 Turán 问题与统一星分解反例",tab="找搭档",tag="密度 Turán 问题",
q="都有朋友，<br>就有<em>共同朋友</em>吗？",
intro="小兔和小熊要选一位都认识的搭档。小狐狸认识小兔，小猫认识小熊。两边都认识一半的候选人，却选不出一个搭档。",
task="点虚线，让两只小动物交朋友。谁能当搭档了？",demo="试着加一条线",
result="从一半到多一条线",
plain="小兔和小熊可以各认识一半，刚好错开。如果小兔多认识一位，就一定有人同时认识它们。小熊多认识一位也一样。它们俩自己不需要相互认识。",
bridge="哪怕中间有 100 位候选人，道理也一样。两边各认识 50 位，可以一个都不重复。要是分别认识 51 位和 50 位，合起来有 101 次认识，挤进 100 个名额，就一定有重复。论文把这个问题推广到左右两边有许多组的情形。",
summary="求出完全二部图的准确临界密度。所有组对都达到门槛后，只要一对严格超过门槛，就一定能选出合适的代表。",
en="For complete bipartite graphs the exact density threshold is 1 − 1/(m + n − 1). At the threshold, a strict gain on a single edge forces a transversal. A separate construction disproves the uniform star decomposition conjecture.",
math="d₍crit₎(Kₘ,ₙ) = 1 − 1/(m + n − 1)",
mathtext="把完全二部图的每个顶点换成一组候选人，每组按给定概率独立选一人。每条边的密度是两端代表相容的概率。要选到一组代表，让原图要求的所有边同时相容。实验对应 K₁,₂，中间一组的两位候选人等可能，另外两组各有一人。",
more="一般情形通过非负向量的选择定理证明。另一项结果考虑共用一个顶点的若干个环，在其余顶点接上叶子。计算临界密度后，可构造围长任意大的二部反例，否定统一星分解猜想。",
progress="v1 证明了完全二部图的临界密度公式，给出另一项猜想的反例。找搭档只演示第一个结论的最小非平凡例子。"),
dict(id="2612.42754",v=1,first="2026-12-26",last="2026-12-26",pages=39,
title="The critical density of transversal cliques and stability of Nagy's construction",
cn="横截团的临界密度与 Nagy 构造的稳定性",tab="朋友三角",tag="横截团与稳定性",
q="每班选一个，<br>能凑成<em>朋友三角</em>吗？",
intro="三个班一起去野餐，每班选一位。三位小伙伴得两两认识，少一条线都不行。熊猫是甲班唯一的代表。",
task="在乙班和丙班各点一位，再试试补上缺的线。",demo="看三角怎么合上",
result="三条线都要在，才围得成三角",
plain="熊猫只认识乙班的小兔和丙班的小熊。可小兔和小熊偏偏不认识！即使别的朋友之间连了很多线，也组不成队。把它俩介绍给对方，三角形就合上了。",
bridge="再想象抽签选人，小兔和小熊在各自的班里都更容易被抽中。调整抽签机会，能让每两个班抽到朋友的机会都超过一半，仍然选不出三位互相认识的朋友。班级越来越多时，这样的机会最多能有多大？",
summary="给出班级数增大时临界密度的两项渐近式，并证明接近极值时的稳定性。Nagy 的构造是否对每个阶数都最优，本文没有给出肯定结论。",
en="The paper gives the first two terms of the critical density asymptotics and proves stability near Nagy’s ordered construction. It reduces exact optimality for every order to the vanishing of a limiting reciprocal gap.",
math="qᵣ = 1/(2r) + log(r)/(8r²) + O(1/r²)",
mathtext="每组独立抽一人，组对的密度是两人相邻的概率。在没有横截团的图中，最稀组对的密度最大能达到 1 − qᵣ。实验起始图是 Nagy 的三组构造。令小兔和小熊各自被抽中的概率为 t = (√5 − 1)/2。三对密度分别是 t、t、1 − t²，恰好相等，约为 61.8%。",
more="以 pᵣ 表示 Nagy 构造的缺边概率。论文证明 1/qᵣ − 1/pᵣ 单调不减且趋于有限常数 Γ。所有阶数都取等，当且仅当 Γ = 0。对缺边概率至多 pᵣ + B/r² 的无横截团系统，还可以在同一选择顺序的多个停止点与 Nagy 构造比较。",
progress="v1 得到渐近式和稳定性定理。补一条线只说明图中这个例子会怎样，不能据此推断任意班级数下的最优性。")
]
def write(rel,body):
    dst=ROOT/rel
    dst.parent.mkdir(parents=True,exist_ok=True)
    raw=(body.strip()+'\n').encode()
    if dst.is_file() and dst.read_bytes()==raw: return
    tmp=dst.with_suffix(dst.suffix+".tmp")
    tmp.write_bytes(raw)
    assert tmp.read_bytes()==raw
    tmp.replace(dst)

def bib(p):
    return """@misc{Wang%s,
  author        = {Wang, Yufeng},
  title         = {{%s}},
  year          = {2026},
  eprint        = {%s},
  archivePrefix = {arXiv},
  primaryClass  = {math.CO},
  doi           = {10.48550/arXiv.%s},
  url           = {https://arxiv.org/abs/%s}
}"""%(p['id'].replace('.',''),p['title'],p['id'],p['id'],p['id'])

def link(url,name,cls=''):
    return f'<a href="{esc(url)}" class="{cls}">{name}</a>'
def paperurl(i):return f"paper-{i+1:02}/"
def absurl(p):return "https://arxiv.org/abs/"+p['id']
def pdf(p):return "https://arxiv.org/pdf/"+p['id']
def version(p):return f'{p["id"]}v{p["v"]}'
def schema(p,i):
    return {"@type":"ScholarlyArticle","headline":p['title'],"author":PERSON,"url":URL+'research/'+paperurl(i),"sameAs":absurl(p),"datePublished":p['first'],"dateModified":p['last'],"version":str(p['v']),"identifier":"https://doi.org/10.48550/arXiv."+p['id'],"inLanguage":"en","abstract":p['en'],"creativeWorkStatus":"Preprint"}
def head(i=None):
    home=i==None
    prefix='' if home else '../'
    url=URL+'research/'+('' if home else paperurl(i))
    title='汪雨锋 Yufeng Wang · 图论实验室' if home else papers[i]['title']+' · Yufeng Wang'
    desc='四篇图论预印本，四个可以动手试的小实验。关相机、点亮村庄、找搭档，看看数学家怎样研究点和线。' if home else papers[i]['summary']
    meta=''
    if home:
        data={"@type":"ProfilePage","mainEntity":PERSON,"hasPart":[schema(p,j) for j,p in enumerate(papers)]}
    else:
        p=papers[i];data=schema(p,i)
        fields=dict(title=p['title'],author='Wang, Yufeng',publication_date=p['first'].replace('-','/'),online_date=p['last'].replace('-','/'),arxiv_id=p['id'],pdf_url=pdf(p),language='en',doi='10.48550/arXiv.'+p['id'],abstract_html_url=absurl(p))
        meta='\n'.join(f'<meta name="citation_{k}" content="{esc(v)}">' for k,v in fields.items())
    data['@context']='https://schema.org'
    scripts=''.join(f'<script defer src="{prefix}{name}.js"></script>' for name in (['animals','lab']+(['modes'] if i==1 else [])))
    return f"""<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<meta name="author" content="Yufeng Wang">
<meta name="theme-color" content="#fbf9ef">
<link rel="canonical" href="{url}">
<link rel="icon" href="{prefix}mark.svg" type="image/svg+xml">
<link rel="me" href="{ORCID}"><link rel="me" href="{esc(SCHOLAR)}">
<meta property="og:title" content="{esc(title)}"><meta property="og:url" content="{url}">
<meta property="og:type" content="{'website' if home else 'article'}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:image" content="{URL}research/cover.png">
<meta name="twitter:card" content="summary_large_image">
{meta}
<script type="application/ld+json">{json.dumps(data,ensure_ascii=False)}</script>
<link rel="stylesheet" href="{prefix}research.css">{scripts}
</head><body>
<a href="#main" class="skip">跳到正文</a>
<header><div class="wrap bar">
<a class="brand" href="{prefix or './'}"><img src="{prefix}mark.svg" width="43" height="43" alt=""><span>汪雨锋 <small lang="en">Yufeng Wang</small></span></a>
<nav aria-label="研究导航"><a href="{prefix}#lab">玩实验</a><a href="{prefix}#papers">读论文</a><a href="#about">关于我</a></nav>
<a class="home" href="{prefix}../">个人主页 ↗</a><button id="theme" aria-label="切换明暗主题" title="切换明暗主题">◐</button>
</div></header>"""
def end():
    return f"""<footer id="about"><div class="wrap"><div><small>关于我　/　ABOUT</small><h2>汪雨锋 <span lang="en">Yufeng Wang</span></h2>
<p>我在佛山教数学，也独立研究图论。把路口画成点，把道路画成线，就能在一张纸上研究整个城市。我关心的是，哪些规律经得起所有画法，哪些会被一张小图推翻。</p>
<p lang="en">Independent researcher and mathematics educator in Foshan, China. I study extremal and spectral graph theory, with an interest in stability and reproducible computation.</p></div>
<div class="profiles">{link(SCHOLAR,'Google Scholar ↗')}{link(ORCID,'ORCID ↗')}{link('https://github.com/yiyuxi123','GitHub ↗')}{link('mailto:yufeng.wang.research@gmail.com','yufeng.wang.research@gmail.com')}</div></div></footer>
</body></html>"""

def scene(i,home):
    p=papers[i]
    solution = (f'<details><summary>揭开谜底<span>＋</span></summary><h3>{p["result"]}</h3><p>{p["plain"]}</p><p>{p["bridge"]}</p></details>'
                if home else link('#explain','揭开谜底 ↓'))
    return f"""<article id="lab-{i+1}" data-lab="{i}" class="experiment">
<div class="story"><div class="label">实验 0{i+1}　/　{p['tag']}</div>
<h2>{p['q']}</h2><p class="intro">{p['intro']}</p>
<p class="task"><span aria-hidden="true">☞</span>{p['task']}</p>
<div class="controls"><button class="run" data-demo><span aria-hidden="true">▶</span> {p['demo']}</button><button data-reset>↺　重新来</button></div></div>
<div class="board"><div class="drawing"></div>
<div class="report" role="status" aria-live="polite" aria-atomic="true"><b>{p['result']}</b><span>{p['plain']}</span></div></div>
<div class="unfold">{solution}
{link(paperurl(i) if home else '#main-results','读这篇论文 ↗' if home else '看数学结论 ↓','toPaper')}</div>
</article>"""
def paperrow(i):
    p=papers[i];u=paperurl(i)
    return f"""<article class="paper"><div class="stamp"><small>0{i+1}　/　{p['tag']}</small><time datetime="{p['last']}">{p['last'].replace('-','.')} · v{p['v']}</time></div>
<div><h3>{link(u,p['cn']+' ↗')}</h3><p class="et" lang="en">{link(u,esc(p['title']))}</p>
<p>{p['summary']}</p>
<div class="links">{link(absurl(p),'arXiv:'+p['id']+' ↗')}{link(pdf(p),'PDF ↗')}{link(u+'#citation','BibTeX')}{link('#lab-'+str(i+1),'玩实验 ↖','again')}</div></div></article>"""
def home():
    # Default example and all permanent preprint links work with plain HTML.
    tabs=''.join(f'<a class="pick" href="#lab-{i+1}"><span>0{i+1}</span>{p["tab"]}</a>' for i,p in enumerate(papers))
    return head()+f"""<main class="wrap" id="main">
<section id="lab"><div class="mast"><h1>图论实验室</h1><span>Graph Theory Lab</span></div>
<div class="picks" aria-label="选择一个实验">{tabs}</div>
<noscript>打开 JavaScript 就能动手玩。也可以直接展开谜底，阅读下方论文。</noscript>
{''.join(scene(i,True) for i in range(4))}</section>
<section id="papers">
<div class="heading"><div><p class="label">研究进展　/　PREPRINTS</p><h2>四篇图论预印本</h2></div>{link('papers.bib','下载全部 BibTeX ↓','allbib')}</div>
<p class="byline">Yufeng Wang　·　arXiv [math.CO]　·　按最近修订日期排列</p>
{''.join(paperrow(i) for i in sorted(range(4),key=lambda j:papers[j]['last'],reverse=True))}
<aside class="project"><h3>进行中的研究　·　Green 第 12 题</h3><p>把点换成一组数，规定相连的两个数相加后必须落在指定的集合里。满足全部条件的填法至少有多少种？这个项目整理了部分结果和核验程序，一般情形仍待解决。</p>{link('https://github.com/yiyuxi123/Green12','查看研究记录与代码 ↗')}</aside>
</section></main>"""+end()
def extras(i):
    if i==0:
        material=[("plain-language-guide-cn.pdf","中文入门导读"),("coursebook-cn-volume-1.pdf","第一册 · 基础与反例"),("coursebook-cn-volume-2.pdf","第二册 · 固定最大度"),("coursebook-cn-volume-3.pdf","第三册 · 最小性与渐近"),("manuscript-strengthened-v1.0.pdf","v2 作者稿"),("supplement-v0.3-reproducible.zip","旧版核验包 ZIP"),("README.txt","文件说明"),("SHA256SUMS.txt","SHA-256 校验值")]
        return """<section id="reader-materials"><h2>核验程序与中文读物</h2>
<p>v4 随稿附有八个 Python 程序。先看说明文件，按需要核对有限枚举、构造或数值计算。</p>
<div class="links"><a href="https://arxiv.org/src/2608.19455v4/anc">v4 附件目录 ↗</a><a href="https://arxiv.org/src/2608.19455v4/anc/README.md">程序说明 ↗</a></div>
<h3>早期版本资料</h3><p>下列读物和程序配合 8 月的 v2 使用。引用新结果请以 v4 英文稿为准。</p><div class="files">"""+''.join(link('files/'+f,t+' ↓') for f,t in material)+'</div></section>'
    if i==1:return """<section id="reproducibility"><h2>复现材料</h2><p>Zenodo 的两个版本属于同一套辅助材料。论文链接的是 v1.0.0，后续归档为 v1.1.0。复核时请记录所用的版本。</p><div class="links"><a href="https://doi.org/10.5281/zenodo.22131333">Zenodo v1.1.0 ↗</a><a href="https://doi.org/10.5281/zenodo.22119899">Zenodo v1.0.0 ↗</a></div></section>"""
    return ''
def detail(i):
    p=papers[i];ax=p['id'];v=version(p)
    history=''
    if i==0:
        history='<p>8 月 19 日初稿给出反例。8 月 21 日的 v2 推进到每个固定最大度 Δ ≥ 4。12 月 23 日的 v3 加入加权稳定性与辅助程序。12 月 30 日的 v4 使用了现在的题名。</p>'
    return head(i)+f"""<main class="wrap detail" id="main">
<div class="crumb">{link('../#papers','← 全部论文')}　 /　 PAPER 0{i+1}　 /　 <b>arXiv:{v}</b></div>
<div id="overview"><h1>{p['cn']}</h1><p class="original" lang="en">{esc(p['title'])}</p>
<p class="credits">Yufeng Wang　·　预印本　·　{p['pages']} 页　·　{p['last']}　·　v{p['v']}</p>
<div class="links">{link(absurl(p),'arXiv ↗')}{link('https://arxiv.org/pdf/'+v,'PDF ↗')}{link('https://arxiv.org/html/'+v,'HTML ↗')}{link('#citation','引用')}{link('#main-results','主要结果 ↓')}</div></div>
<section id="lab">{scene(i,False)}</section>
<div class="reading">
<section id="explain"><p class="label">图里的发现</p><h2>{p['result']}</h2><p>{p['plain']}</p><p>{p['bridge']}</p>
{'<div id="modes"></div>' if i==1 else ''}</section>
<section id="main-results"><p class="label">论文里的数学　/　MAIN RESULTS</p><h2>{p['tag']}</h2>
<p lang="en">{esc(p['en'])}</p><div class="formula">{p['math']}</div><p>{p['mathtext']}</p><p id="proof-map">{p['more']}</p></section>
<section id="timeline"><h2>版本与进展</h2><p>{p['progress']}</p>{history}
<p>首次提交 {p['first']}　·　当前版本 {v}</p><div id="release-package" class="links">{link(absurl(p),'版本记录 ↗')}{link('https://arxiv.org/src/'+v,'TeX 源码 ↗')}{link('https://doi.org/10.48550/arXiv.'+ax,'DOI ↗')}</div></section>
{extras(i)}<section id="citation"><h2>引用这篇预印本</h2>
<p lang="en">Wang, Y. (2026). <i>{esc(p['title'])}</i>. arXiv:{v} [math.CO].</p><div class="links"><button data-copy>复制 BibTeX</button>{link('citation.bib','下载 .bib ↓')}<span role="status" id="copied"></span></div>
<pre>{esc(bib(p))}</pre></section>
<div class="next">{link('../#papers','← 全部论文')}{link('../'+paperurl((i+1)%4),'接着玩 · '+papers[(i+1)%4]['tab']+' →')}</div></div></main>"""+end()

if __name__=='__main__':
    write('research/index.html',home())
    write('research/papers.bib','\n\n'.join(bib(p) for p in papers))
    for i,p in enumerate(papers):
        write('research/'+paperurl(i)+'index.html',detail(i))
        write('research/'+paperurl(i)+'citation.bib',bib(p))
    routes=['','research/']+['research/'+paperurl(i) for i in range(4)]
    write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{URL}{r}</loc><lastmod>2026-12-31</lastmod></url>\n' for r in routes)+'</urlset>')
