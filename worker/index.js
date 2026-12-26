const events=['entry','view','demo','github','linkedin','resume']
export default {
  async fetch(request,env){
    const url=new URL(request.url)
    if(url.pathname==='/api/measure'){
      if(request.method!=='POST'||request.headers.get('sec-fetch-site')!=='same-origin'||Number(request.headers.get('content-length'))>250)
        return new Response(null,{status:403})
      const data=await request.json().catch(()=>null)
      if(!data||typeof data.page!=='string'||!Object.hasOwn(pages,data.page)||!events.includes(data.event))
        return new Response(null,{status:400})
      const add=event=>env.DB.prepare("INSERT INTO portfolio_analytics(day_utc,page,event,total) VALUES(date('now'),?,?,1) ON CONFLICT(day_utc,page,event) DO UPDATE SET total=total+1").bind(data.page,event)
      await env.DB.batch(data.event==='entry'?[add('visit'),add('view')]:[add(data.event)])
      return new Response(null,{status:204})
    }
    const path=url.pathname.replace(/\/?$/,'/')
    if(Object.hasOwn(pages,path))return new Response(pages[path],{headers:{'Content-Type':'text/html; charset=utf-8'}})
    return env.ASSETS?env.ASSETS.fetch(request):new Response('Not found',{status:404})
  }
}
