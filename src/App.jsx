import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Activity, ArrowRight, BookOpen, Bookmark, Box, Check, CheckCircle2, ChevronDown, ChevronRight, Cloud, Code2, Copy, GitBranch, Home, Layers, Menu, Moon, Search, Server, ShieldCheck, Sun, Terminal, Users, X, DollarSign, PanelLeftClose, ExternalLink } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import 'highlight.js/styles/github-dark.css'
import { highlightOptions } from './syntax.js'
import { topics, questions } from './catalog'
import { progress, searchQuestions } from './content'
import { legacyTopicIds, migrateSavedIds } from './legacy-ids.js'

const icons = { terraform: Code2, azure: Cloud, 'azure-devops': Server, docker: Box, kubernetes: Layers, git: GitBranch, monitoring: Activity, linux: Terminal, python: Code2, devsecops: ShieldCheck, projects: BookOpen, behavioral: Users, finops: DollarSign }
const keys = { theme:'dkc.theme.v1', viewed:'dkc.viewed.v1', bookmarks:'dkc.bookmarks.v1' }
function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key))
      if (Array.isArray(initial)) return Array.isArray(saved) ? migrateSavedIds(saved.filter(x => typeof x === 'string')) : initial
      return saved === 'light' || saved === 'dark' ? saved : initial
    } catch { return initial }
  })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)) } catch {} }, [key,value])
  return [value, setValue]
}
function readRoute() {
  try {
    const [page, ...path] = decodeURIComponent(location.hash.slice(1)).split('/')
    return { page: page === 'bookmarks' || page === 'home' || topics.some(t=>t.id===page) ? page : 'home', target: path.length ? (legacyTopicIds[path.join('/')] || path.join('/')) : '' }
  } catch { return { page:'home',target:'' } }
}
function CodeBlock({ children }) {
  const ref = useRef(null)
  const [status,setStatus] = useState('')
  const timeout = useRef(null)
  useEffect(() => () => clearTimeout(timeout.current), [])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ref.current?.innerText || '')
      setStatus('Copied')
    } catch { setStatus('Select text to copy') }
    clearTimeout(timeout.current)
    timeout.current = setTimeout(()=>setStatus(''), 2200)
  }
  return <div className="code-wrap"><div className="code-bar"><span>{children?.props?.className?.match(/language-([^ ]+)/)?.[1]?.toUpperCase() || 'CODE'}</span><button type="button" onClick={copy} className="copy-button">{status==='Copied'?<Check size={14}/>:<Copy size={14}/>} {status || 'Copy'}</button></div><pre ref={ref}>{children}</pre></div>
}
function Markdown({body}) {
  return <div className="markdown"><ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[[rehypeHighlight, highlightOptions]]} components={{pre:CodeBlock}}>{body}</ReactMarkdown></div>
}
function Stats({qs, viewed, bookmarks}) {
  const s = progress(qs, viewed, bookmarks)
  return <div className="stats-grid">
    <div className="stat"><span className="stat-icon purple"><BookOpen size={19}/></span><div><div className="stat-number">{s.total}</div><div className="muted text-sm">Total topics</div></div></div>
    <div className="stat"><span className="stat-icon green"><CheckCircle2 size={19}/></span><div className="flex-1"><div className="stat-number">{s.seen}<span> / {s.total}</span></div><div className="muted text-sm">Viewed · {s.percent}%</div><div className="track"><div className="fill viewed" style={{width:s.percent+'%'}}/></div></div></div>
    <div className="stat"><span className="stat-icon blue"><Bookmark size={19}/></span><div className="flex-1"><div className="stat-number">{s.saved}</div><div className="muted text-sm">Bookmarked · {s.savedPercent}%</div><div className="track"><div className="fill saved" style={{width:s.savedPercent+'%'}}/></div></div></div>
  </div>
}
function Question({q, expanded, toggle, viewed, bookmarked, onBookmark, onViewed, context}) {
  return <article id={'q-'+q.id} className={'question '+(expanded?'expanded':'')}>
    {context && <div className="question-context">{q.topicTitle} <ChevronRight size={12}/> {q.groupTitle}</div>}
    <div className="question-row">
      <button className="question-toggle" onClick={toggle} aria-expanded={expanded}><span className={viewed?'seen-dot active':'seen-dot'}>{viewed?<Check size={12}/>:null}</span><span>{q.title}</span><ChevronDown size={17} className={expanded?'rotate':''}/></button>
      <button aria-label={bookmarked?'Remove bookmark':'Bookmark topic'} title={bookmarked?'Remove bookmark':'Bookmark topic'} aria-pressed={bookmarked} className={'icon-btn '+(bookmarked?'bookmarked':'')} onClick={onBookmark}><Bookmark size={19} fill={bookmarked?'currentColor':'none'}/></button>
    </div>
    {expanded && <div className="answer"><Markdown body={q.body}/><button onClick={onViewed} className="viewed-toggle"><CheckCircle2 size={16}/> {viewed?'Mark as unread':'Mark as viewed'}</button></div>}
  </article>
}
export default function App() {
  const [route,setRoute] = useState(readRoute)
  const [theme,setTheme] = useStored(keys.theme,'dark')
  const [viewed,setViewed] = useStored(keys.viewed,[])
  const [bookmarks,setBookmarks] = useStored(keys.bookmarks,[])
  const [openedGroups,setOpenedGroups] = useState([])
  const [openedQuestions,setOpenedQuestions] = useState([])
  const [navOpen,setNavOpen] = useState(false)
  const [search,setSearch] = useState('')
  const [searchOpen,setSearchOpen] = useState(false)
  const [filter,setFilter] = useState('all')
  const inputRef = useRef(null)
  const searchRef = useRef(null)
  const topic = topics.find(t=>t.id===route.page)
  const results = useMemo(()=>search.trim()?searchQuestions(questions,search):[],[search])
  const allQuestions = topic ? questions.filter(q=>q.topicId===topic.id) : route.page==='bookmarks' ? questions.filter(q=>bookmarks.includes(q.id)) : questions
  const filtered = allQuestions.filter(q => filter==='all' || (filter==='unread'&&!viewed.includes(q.id)) || (filter==='viewed'&&viewed.includes(q.id)) || (filter==='saved'&&bookmarks.includes(q.id)))
  useEffect(()=>{ const onHash=()=>setRoute(readRoute()); addEventListener('hashchange',onHash); return ()=>removeEventListener('hashchange',onHash) },[])
  useEffect(()=>{ document.documentElement.classList.toggle('dark',theme==='dark'); document.documentElement.dataset.theme=theme },[theme])
  useEffect(()=>{
    const handler = e => {
      if ((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k') {e.preventDefault(); inputRef.current?.focus(); setSearchOpen(true)}
      if(e.key==='Escape'){setSearchOpen(false);setNavOpen(false);inputRef.current?.blur()}
    }
    const outside = e => { if(!searchRef.current?.contains(e.target))setSearchOpen(false) }
    addEventListener('keydown',handler); addEventListener('pointerdown',outside)
    return ()=>{removeEventListener('keydown',handler);removeEventListener('pointerdown',outside)}
  },[])
  function mark(id) {setViewed(prev=>prev.includes(id)?prev:[...prev,id])}
  useEffect(()=>{
    setFilter('all')
    if(route.target) {
      const q = questions.find(q=>q.id===route.target && q.topicId===route.page)
      if(q){setOpenedGroups(prev=>prev.includes(q.groupId)?prev:[...prev,q.groupId]);setOpenedQuestions(prev=>prev.includes(q.id)?prev:[...prev,q.id]);mark(q.id);setTimeout(()=>document.getElementById('q-'+q.id)?.scrollIntoView({behavior:'smooth',block:'center'}),100)}
    } else window.scrollTo({top:0})
  },[route.page,route.target])
  const toggleList=(setter,id)=>setter(prev=>prev.includes(id)?prev.filter(v=>v!==id):[...prev,id])
  function navigate(page, target='') {
    setNavOpen(false);setSearchOpen(false);setSearch('');setFilter('all')
    location.hash = page + (target?'/'+encodeURIComponent(target):'')
    if (target) { const q=questions.find(q=>q.id===target); if(q){setOpenedGroups(p=>p.includes(q.groupId)?p:[...p,q.groupId]);setOpenedQuestions(p=>p.includes(q.id)?p:[...p,q.id]);mark(q.id);setTimeout(()=>document.getElementById('q-'+q.id)?.scrollIntoView({behavior:'smooth',block:'center'}),120)} }
  }
  function renderQuestion(q, context=false) {
    const expanded=openedQuestions.includes(q.id)
    return <Question key={q.id} q={q} context={context} expanded={expanded} viewed={viewed.includes(q.id)} bookmarked={bookmarks.includes(q.id)} toggle={()=>{toggleList(setOpenedQuestions,q.id);if(!expanded)mark(q.id)}} onBookmark={()=>toggleList(setBookmarks,q.id)} onViewed={()=>toggleList(setViewed,q.id)}/>
  }
  const navItem=(page,label,Icon,count)=> <a key={page} href={'#'+page} aria-current={route.page===page?'page':undefined} onClick={()=>{setNavOpen(false);setFilter('all')}} className={'nav-link '+(route.page===page?'selected':'')}><Icon size={18}/><span>{label}</span>{count!==undefined&&<small>{count}</small>}</a>
  return <div className="app-shell">
    {navOpen&&<button className="mobile-overlay" aria-label="Close navigation" onClick={()=>setNavOpen(false)}/>}
    <aside className={'sidebar '+(navOpen?'mobile-open':'')}>
      <a href="#home" className="brand" onClick={()=>setNavOpen(false)}><span className="brand-mark"><Terminal size={23}/></span><span><strong>DKC DevSecOps</strong><small>KNOWLEDGE HUB</small></span></a>
      <button className="mobile-close icon-btn" onClick={()=>setNavOpen(false)} aria-label="Close navigation"><X size={20}/></button>
      <div className="nav-scroll"><div className="nav-label">WORKSPACE</div>{navItem('home','Overview',Home)}{navItem('bookmarks','Bookmarks',Bookmark,questions.filter(q=>bookmarks.includes(q.id)).length)}
      <div className="nav-label">DOCUMENTATION</div>{topics.map(t=>navItem(t.id,t.title,icons[t.id]||BookOpen,t.groups.reduce((n,g)=>n+g.questions.length,0)))}</div>
      <div className="sidebar-bottom"><div className="flex items-center justify-between text-xs mb-2"><span>Learning progress</span><strong>{progress(questions,viewed,bookmarks).percent}%</strong></div><div className="track"><div className="fill viewed" style={{width:progress(questions,viewed,bookmarks).percent+'%'}}/></div><p>{progress(questions,viewed,bookmarks).seen} of {questions.length} topics viewed</p></div>
    </aside>
    <div className="workspace">
      <header className="topbar">
        <button className="icon-btn mobile-menu" onClick={()=>setNavOpen(true)} aria-label="Open navigation"><Menu size={23}/></button>
        <div className="breadcrumb"><span>Knowledge Hub</span><ChevronRight size={15}/><strong>{topic?.title || (route.page==='bookmarks'?'Bookmarks':'Overview')}</strong></div>
        <div className="search-shell" ref={searchRef}><div className="search-input"><Search size={19}/><input ref={inputRef} value={search} placeholder="Search documentation..." aria-label="Search documentation" onFocus={()=>setSearchOpen(true)} onChange={e=>{setSearch(e.target.value);setSearchOpen(true)}} onKeyDown={e=>{if(e.key==='Enter'&&results[0])navigate(results[0].topicId,results[0].id)}}/>{search?<button className="icon-btn" onClick={()=>{setSearch('');inputRef.current?.focus()}} aria-label="Clear search"><X size={15}/></button>:<kbd>Ctrl K</kbd>}</div>
          {searchOpen&&<div className="search-results"><div className="search-heading">{search.trim()?results.length+' matching topics':'Search topics, interview questions and commands'}</div>{results.slice(0,50).map(q=><button key={q.id} onClick={()=>navigate(q.topicId,q.id)}><Search size={15}/><span><strong>{q.title}</strong><small>{q.topicTitle} · {q.groupTitle}</small></span><ArrowRight size={15}/></button>)}{search.trim()&&!results.length&&<p className="empty-search">No results. Try a different keyword.</p>}{results.length>50&&<p className="empty-search">Showing 50 results. Refine your search.</p>}</div>}
        </div>
        <button className="icon-btn theme-btn" aria-label={theme==='dark'?'Switch to light theme':'Switch to dark theme'} title="Toggle theme" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun size={21}/>:<Moon size={21}/>}</button>
      </header>
      <main className="main-content">
        {route.page==='home'?<>
          <section className="hero"><div><div className="hero-tag"><span className="pulse-dot"/> DEVSECOPS LEARNING WORKSPACE</div><h1>Build knowledge.<br/><span>Ship with confidence.</span></h1><p>Technical documentation, practical examples, production scenarios and interview preparation across DevSecOps tools.</p><button className="primary-btn" onClick={()=>navigate(topics[0]?.id||'bookmarks')}>Start learning <ArrowRight size={17}/></button></div><div className="hero-art" aria-hidden="true"><div className="terminal-title"><i/><i/><i/><span>dkc@devops</span></div><div className="terminal-content"><span>$ terraform plan</span><br/><em>✓ Infrastructure validated</em><br/><br/><span>$ kubectl get pods</span><br/><em>✓ All systems operational</em><br/><br/><span>$ git push origin main</span><br/><em>✓ Knowledge deployed</em></div></div></section>
          <div className="section-heading"><h2>Explore tools & topics</h2><span>{topics.length} tools & topics</span></div><div className="topic-grid">{topics.map(t=>{const I=icons[t.id]||BookOpen;const qs=questions.filter(q=>q.topicId===t.id);const p=progress(qs,viewed,bookmarks);return <a key={t.id} href={'#'+t.id} className="topic-card"><div className="flex justify-between items-center"><span className="topic-icon"><I size={23}/></span><ArrowRight size={18} className="muted"/></div><h3>{t.title}</h3><p>{t.description}</p><div className="flex justify-between items-center muted text-xs"><span>{p.total} topics</span><span>{p.percent}% viewed</span></div><div className="track"><div className="fill viewed" style={{width:p.percent+'%'}}/></div></a>})}</div>
        </>:<>
          <div className="page-title"><div className="topic-icon large">{React.createElement(topic?(icons[topic.id]||BookOpen):Bookmark,{size:28})}</div><div><h1>{topic?.title||'Your bookmarks'}</h1><p>{topic?.description||'Your saved topics, interview questions and reference notes.'}</p></div></div>
          <Stats qs={allQuestions} viewed={viewed} bookmarks={bookmarks}/>
          <div className="section-heading filter-heading"><h2>{topic?'Documentation':'Saved topics'}</h2><div className="filters" aria-label="Filter topics">{[['all','All'],['unread','Unread'],['viewed','Viewed'],...(topic?[['saved','Saved']]:[])].map(([id,label])=><button key={id} className={filter===id?'active':''} aria-pressed={filter===id} onClick={()=>setFilter(id)}>{label}</button>)}</div></div>
          {topic&&<div className="section-actions"><span>{filtered.length} topics</span><button onClick={()=>setOpenedGroups(prev=>topic.groups.every(g=>prev.includes(g.id))?prev.filter(id=>!topic.groups.some(g=>g.id===id)):[...new Set([...prev,...topic.groups.map(g=>g.id)])])}>{topic.groups.every(g=>openedGroups.includes(g.id))?'Collapse all':'Expand all'} <ChevronDown size={14}/></button></div>}
          {topic?topic.groups.map(g=>{const list=filtered.filter(q=>q.groupId===g.id);if(!list.length)return null;const open=openedGroups.includes(g.id);return <section className="study-group" key={g.id}><button className="group-toggle" aria-expanded={open} onClick={()=>toggleList(setOpenedGroups,g.id)}><span className="group-index"><BookOpen size={17}/></span><span className="flex-1 text-left"><strong>{g.title}</strong><small>{list.length} topics</small></span><ChevronDown size={19} className={open?'rotate':''}/></button>{open&&<div className="group-body">{list.map(q=>renderQuestion(q))}</div>}</section>}):<div className="bookmark-list">{filtered.map(q=>renderQuestion(q,true))}</div>}
          {!filtered.length&&<div className="empty-state"><BookOpen size={32}/><h3>{route.page==='bookmarks'&&!bookmarks.length?'No bookmarks yet':'No matching topics'}</h3><p>{route.page==='bookmarks'?'Open any topic and use the bookmark icon to save a topic.':'Choose another filter to see more content.'}</p><button className="primary-btn" onClick={()=>route.page==='bookmarks'&&!bookmarks.length?navigate('home'):setFilter('all')}>{route.page==='bookmarks'&&!bookmarks.length?'Explore topics':'Show all topics'}</button></div>}
        </>}
        <footer>DKC DevSecOps Knowledge Hub <span>·</span> Markdown-powered documentation</footer>
      </main>
    </div>
  </div>
}
