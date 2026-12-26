'use client'
import {useEffect} from 'react'

export function Analytics(){
  useEffect(()=>{
    if(navigator.doNotTrack==='1'||navigator.webdriver)return
    const page=location.pathname
    function record(event:string){
      navigator.sendBeacon('/api/measure',JSON.stringify({page,event}))
    }
    function view(){
      if(document.hidden)return
      document.removeEventListener('visibilitychange',view)
      let start=false
      try {
        const now=Date.now()
        start=now-Number(sessionStorage.getItem('om-last-view'))>1800000
        sessionStorage.setItem('om-last-view',String(now))
      }catch{}
      record(start?'entry':'view')
    }
    function click(e:MouseEvent){
      const a=(e.target as Element)?.closest('a')
      if(!a)return
      if(a.hasAttribute('download'))record('resume')
      else if(a.hostname==='lnkd.in')record('demo')
      else if(a.hostname==='github.com')record('github')
      else if(a.hostname==='www.linkedin.com')record('linkedin')
    }
    document.addEventListener('visibilitychange',view)
    document.addEventListener('click',click)
    view()
    return ()=>{
      document.removeEventListener('visibilitychange',view)
      document.removeEventListener('click',click)
    }
  },[])
  return null
}
