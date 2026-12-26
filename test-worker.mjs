import { DatabaseSync } from 'node:sqlite'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import worker from './dist/server/index.js'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('drizzle/0000_analytics.sql','utf8'))
const DB={prepare:sql=>({bind:(...args)=>()=>db.prepare(sql).run(...args)}),batch:items=>items.forEach(f=>f())}
for(const event of ['entry','view','demo','resume','entry','invalid']){
 const r=await worker.fetch(new Request('https://example.org/api/measure',{method:'POST',headers:{'sec-fetch-site':'same-origin'},body:JSON.stringify({event,page:'/'})}),{DB})
 assert.equal(r.status,event==='invalid'?400:204)
}
assert.deepEqual(Object.fromEntries(db.prepare('select event,total from portfolio_analytics').all().map(r=>[r.event,r.total])),{visit:2,view:3,demo:1,resume:1})
console.log('Analytics verified')
