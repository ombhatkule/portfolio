import {cpSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
mkdirSync('dist/server',{recursive:true})
cpSync('out','dist/client',{recursive:true})
cpSync('.openai/hosting.json','dist/.openai/hosting.json')
const pages={}
for(const path of ['/','/projects/commerceiq/','/projects/healthcare/','/projects/retail/']){
  pages[path]=readFileSync('out'+path+'index.html','utf8')
}
writeFileSync('dist/server/index.js','const pages='+JSON.stringify(pages)+';\n'+readFileSync('worker/index.js','utf8'))
