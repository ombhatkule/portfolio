'use client'
import {useEffect,useState} from 'react'
import {Moon,Sun,Download,ArrowRight,Mail,Database,ChartColumn,Code2,BrainCircuit,Layers,Terminal,Table2,Sparkles,Menu,X,MapPin,ArrowUpRight} from 'lucide-react'
import {projects,skills,github,email,linkedin} from './data'
const nav=['Home','About','Skills','Projects','Education','Contact']
const resume=<a className="btn" download href="/Om-Bhatkule.pdf"><Download/>Download Resume</a>
function Social(){return <div className="social"><a href={github}><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.7-1.4-1.7-1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1 1.9 2.8 1.4 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 0 1 1.3-3.2 4.4 4.4 0 0 1 .1-3.3s1-.3 3.4 1.3a12 12 0 0 1 6 0C17.6 4.6 18.6 5 18.6 5a4.5 4.5 0 0 1 .1 3.3 4.7 4.7 0 0 1 1.3 3.2c0 4.6-2.9 5.7-5.6 6 .5.4.9 1.1.9 2.2v3.1c0 .4.2.7.8.6A12 12 0 0 0 12 0"/></svg>GitHub</a><a href={linkedin}><strong>in</strong>LinkedIn</a><a href={'mailto:'+email}><Mail/>Email</a></div>}
function Portrait(){
return <div className="scene" aria-hidden="true">
<svg width="0" height="0"><defs><clipPath id="profile" clipPathUnits="objectBoundingBox">
<path transform="scale(.00079745)" d="M10 1254Q37 1160 70 1080C99 1008 117 982 183 964Q304 927 398 864C454 827 434 819 493 754L487 708Q461 677 445 625Q406 641 397 575L391 514Q388 473 411 506L402 473L372 417L359 386L354 337L362 307L352 319L371 262L402 235L425 195L466 177L508 156L543 148L591 116L639 111L680 127L715 135L743 153L773 174L802 203L828 218L845 242L859 259L848 262L867 298L858 296L872 328L860 318L861 362L852 355L849 400L842 441L818 469L818 497Q855 446 864 493L855 557Q847 612 819 599L810 595Q803 647 784 691L793 735L823 783L891 862L935 901L1122 970Q1230 1000 1254 1120V1254H0Z"/>
</clipPath></defs></svg>
<svg className="wave" viewBox="0 0 1200 340" preserveAspectRatio="none">{Array.from({length:33},(_,i)=><path key={i} d={`M-10 ${72+i*6} C240 ${-80+i*14} 360 ${390-i*7} 600 195 S950 ${-65+i*11} 1210 ${135+i*4}`}/>)}</svg>
<img src="/om.png" alt=""/>
</div>}
export default function Home(){
const [dark,D]=useState(true),[menu,M]=useState(false),[filter,F]=useState('All'),[active,A]=useState('Home')
useEffect(()=>{D(localStorage.theme!=='light')
const scroll=()=>A(window.innerHeight+scrollY>=document.documentElement.scrollHeight-2?'Contact':nav.filter(n=>document.getElementById(n.toLowerCase())!.getBoundingClientRect().top<150).pop()||'Home')
scroll();window.addEventListener('scroll',scroll);return()=>window.removeEventListener('scroll',scroll)},[])
return <main className={dark?'dark':''} id="home">
<header><a className="logo" href="#home">Om Bhatkule<b>.</b></a><nav className={menu?'open':''}>{nav.map(n=><a key={n} className={active===n?'active':''} href={'#'+n.toLowerCase()} onClick={()=>M(false)}>{n}</a>)}</nav><button aria-label="Toggle theme" onClick={()=>{localStorage.theme=dark?'light':'dark';D(!dark)}}>{dark?<Sun/>:<Moon/>}</button>{resume}<button className="mobile" aria-label="Menu" aria-expanded={menu} onClick={()=>M(!menu)}>{menu?<X/>:<Menu/>}</button></header>
<div className="hero">
<div className="intro"><small>Open to opportunities</small><span><MapPin/> Pune, India</span></div>
<h1>DATA ANALYST</h1>
<Portrait/>
<div className="bio"><h3>Hi, I’m Om Bhatkule.</h3><p>I use SQL, Python and machine learning to understand customers and forecast demand.</p><Social/></div>
<div className="explore"><a className="primary" href="#projects">Explore projects <ArrowUpRight/></a></div>
</div><section id="about"><label>01 &nbsp; / &nbsp; ABOUT</label><h2>Behind the analysis</h2><p>I’m a final-year computer science student interested in how data shapes everyday decisions. My projects explore questions like which orders might arrive late and how customer habits vary across age groups. I’m looking for a data analyst or data scientist role where I can work on problems like these.</p>
<div className="grid">{['99,441|Orders analyzed','40,950|Reviews analyzed','3|Delivery risk models','13 weeks|Forecast test period'].map(s=><div key={s}><h2>{s.split('|')[0]}</h2>{s.split('|')[1]}</div>)}</div></section>
<section id="skills"><label>02 &nbsp; / &nbsp; SKILLS</label><h2>My toolkit</h2><div className="grid">{skills.map(([title,list],i)=>{const Icon=[Code2,Table2,ChartColumn,BrainCircuit,Sparkles,Database,Layers,Terminal][i];return <div key={title}><Icon/><h3>{title}</h3><p>{list}</p></div>})}</div></section>
<section id="projects"><label>03 &nbsp; / &nbsp; PROJECTS</label><h2>Selected work</h2><div className="filters">{['All',...new Set(projects.flatMap(p=>p.tags))].map(t=><button className={t===filter?'primary':'btn'} key={t} onClick={()=>F(t)}>{t}</button>)}</div>
<div className="cards">{projects.filter(p=>filter==='All'||p.tags.includes(filter)).map(p=><div key={p.slug} className={p.slug}>{p.slug==='commerceiq'?<img src="/dashboard.png" alt="CommerceIQ dashboard"/>:p.slug==='retail'?<a className="preview" href="/projects/retail/"><img loading="lazy" src="/segmentation.png" alt="Customer segmentation dashboard"/></a>:<a className="preview phones" href="/projects/healthcare/" aria-label="Explore healthcare app screens">{["symptoms","health-home","doctors"].map(id=><img key={id} loading="lazy" src={"/"+id+".png"} alt=""/>)}</a>}<div><h3>{p.name}</h3><p>{p.summary}</p><b>{p.tags.join(' · ')}</b><div className="actions"><a href={'/projects/'+p.slug+'/'}>Case study <ArrowRight/></a>{p.demo&&<a href={p.demo} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight/></a>}<a href={github+'/'+p.repo}>GitHub <ArrowUpRight/></a></div></div></div>)}</div></section>
<section id="education"><label>04 &nbsp; / &nbsp; EDUCATION</label><h2>Education & leadership</h2><aside><b>Expected 2027</b><h3>B.Tech in Computer Science and Engineering</h3><p>G H Raisoni College of Engineering, Amravati · CGPA 8.5/10</p><b>Team lead</b><h3>Personalized Healthcare</h3><p>I coordinated a five-member team building a Flutter app and developed the backend and prediction model.</p></aside></section>
<section id="contact"><div><label>05 &nbsp; / &nbsp; CONTACT</label><h2>Let’s work together.</h2><p><MapPin/> Pune, India</p><a href={'mailto:'+email}>{email}</a><Social/><div className="actions">{resume}<a href="/Om-Bhatkule.pdf" target="_blank">Preview</a></div></div>
<form onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);location.href='mailto:'+email+'?subject='+encodeURIComponent('Portfolio inquiry from '+d.get('name'))+'&body='+encodeURIComponent(d.get('message')+'\n\n'+d.get('email'))}}><input required name="name" placeholder="Your name" aria-label="Your name"/><input required type="email" name="email" placeholder="Your email" aria-label="Your email"/><textarea required name="message" placeholder="Message" aria-label="Message"/><button className="primary">Open email draft <Mail/></button></form></section></main>}





