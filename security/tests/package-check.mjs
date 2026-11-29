import {readFile,readdir,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const root=fileURLToPath(new URL('../../',import.meta.url));
let syntax=0,json=0;
async function scan(directory){
  for(const item of await readdir(directory,{withFileTypes:true})){
    if(item.name==='node_modules')continue;
    const file=path.join(directory,item.name);
    if(item.isDirectory()){await scan(file);continue;}
    const content=await readFile(file,'utf8');
    if(/\.(m?js)$/.test(file)){
      const result=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});
      if(result.status!==0)throw Error(`${file}\n${result.stderr}`);syntax++;
      for(const match of content.matchAll(/(?:from\s+|import\s*\()(['"])(\.[^'"]+)\1/g)){
        const target=path.resolve(path.dirname(file),match[2].split('?')[0]);
        await stat(target).catch(()=>{throw Error(`Missing local module: ${file} -> ${match[2]}`);});
      }
    }
    if(file.endsWith('.json')){JSON.parse(content.replace(/^\uFEFF/,''));json++;}
  }
}
await scan(root);console.log(`Validated ${syntax} JavaScript modules, ${json} JSON files, and all static relative module references.`);
