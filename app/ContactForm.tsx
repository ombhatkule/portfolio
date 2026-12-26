'use client'
import {useState, type FormEvent} from 'react'
import {Mail} from 'lucide-react'
import {email} from './data'

export function ContactForm(){
  const [status,setStatus]=useState<'ready'|'sending'|'accepted'|'error'>('ready')
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault()
    if(status==='sending')return
    const form=event.currentTarget
    const data=new FormData(form)
    if(data.get('_honey'))return
    setStatus('sending')
    try{
      const response=await fetch('https://formsubmit.co/ajax/'+email,{
        method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},
        body:JSON.stringify({...Object.fromEntries(data),_subject:'New portfolio inquiry'}),
        signal:AbortSignal.timeout(150000)
      })
      const result=await response.json()
      if(!response.ok||String(result.success)!=='true'||/activat|confirm your email/i.test(result.message||''))throw new Error()
      form.reset()
      setStatus('accepted')
    }catch{setStatus('error')}
  }
  return <form method="post" action={"https://formsubmit.co/"+email} onSubmit={submit} onInput={()=>setStatus('ready')}>
    <fieldset disabled={status==='sending'} style={{display:'grid',gap:16,border:0,padding:0,margin:0}}>
      <input required name="name" maxLength={100} pattern=".*\S.*" placeholder="Your name" aria-label="Your name"/>
      <input required type="email" maxLength={254} name="email" placeholder="Your email" aria-label="Your email"/>
      <input name="_honey" hidden autoComplete="off"/>
      <textarea required name="message" maxLength={3000} placeholder="Message" aria-label="Message" onChange={e=>e.target.setCustomValidity(e.target.value.trim()?'':'Enter a message')}/>
      <span style={{fontSize:13,color:"var(--muted)",lineHeight:1.5}}>FormSubmit processes your name, email and message for delivery to Om.</span>
      <button className="primary">{status==='sending'?'Sending…':'Send message'} <Mail/></button>
    </fieldset>
    <div role="status">
      {status==='sending'&&'Waiting for confirmation. Please keep this page open and submit only once.'}
      {status==='accepted'&&'Thanks! Your message was accepted for delivery.'}
      {status==='error'&&<>Your message may have arrived, but delivery is unconfirmed. Please avoid sending duplicates. For urgent inquiries, <a href={'mailto:'+email}>email Om directly</a>.</>}
    </div>
  </form>
}


