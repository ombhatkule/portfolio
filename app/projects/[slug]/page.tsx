import {projects,github} from '../../data'
export const generateStaticParams=()=>projects.map(({slug})=>({slug}))
type Props={params:Promise<{slug:string}>}
export async function generateMetadata({params}:Props){const {slug}=await params;return {title:projects.find(p=>p.slug===slug)?.name+' | Om Bhatkule'}}
export default async function Study({params}:Props){
const {slug}=await params,p=projects.find(p=>p.slug===slug)!
return <article><a href="/#projects">← All projects</a><h2>{p.name}</h2><b>{p.tags.join(' · ')}</b><p>{p.summary}</p>{p.demo&&<div style={{marginBottom:24}}><a className="primary" href={p.demo} target="_blank" rel="noopener noreferrer">Live demo ↗</a></div>}{slug==='commerceiq'&&<img src="/dashboard.png" alt="CommerceIQ executive dashboard"/>}
{slug==='retail'&&<a className="zoom" href="/segmentation.png"><img src="/segmentation.png" alt="Customer segmentation dashboard showing subscriptions, category sales and spending by age group"/></a>}
{slug==='healthcare'&&<div className="screens">
{[['health-home','Health dashboard'],['symptoms','Symptom selection'],['doctors','Doctor search'],['exercise','Exercise and hydration'],['assistant','AI healthcare assistant'],['login','Sign in']].map(([id,title])=>
<a className="zoom" key={id} href={'/'+id+'.png'}><img src={'/'+id+'.png'} alt={title}/>{title}</a>)}
</div>}
{[p.problem,p.method,p.result,p.next].map((s,i)=><div key={s}><h3>{['Project goal','How I built it','Results','Limitations and next steps'][i]}</h3><p>{s}</p></div>)}<a className="primary" href={github+'/'+p.repo}>View on GitHub ↗</a></article>}


