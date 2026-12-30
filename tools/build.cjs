const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process'),zlib=require('node:zlib');
const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist');fs.mkdirSync(dist,{recursive:true});
const native=path.join(__dirname,'vendor/package/esbuild.exe');
let command,args;
if(process.platform==='win32'&&fs.existsSync(native)){command=native;args=[];}else if(process.platform==='win32'){command=process.execPath;args=[require.resolve('esbuild/bin/esbuild')];}else{command=require.resolve('esbuild/bin/esbuild');args=[];}
args.push('script.js','style.css','modules/accessibility.css','--bundle','--splitting','--format=esm','--minify','--target=es2022','--external:https://*','--entry-names=assets/[name]-[hash]','--chunk-names=assets/chunk-[hash]','--outdir=dist','--metafile=dist/build-meta.json');
const result=spawnSync(command,args,{cwd:root,windowsHide:true,encoding:'utf8'});if(result.error)throw result.error;if(result.status!==0)throw Error(result.stderr||'Build failed');
const meta=JSON.parse(fs.readFileSync(path.join(dist,'build-meta.json'),'utf8')),outputs=Object.keys(meta.outputs).filter(n=>/\.(js|css)$/.test(n));
const entry=name=>{const output=outputs.find(n=>meta.outputs[n].entryPoint===name);if(!output)throw Error('Entry missing: '+name);return './'+output.replace(/^dist\//,'');};
let html=fs.readFileSync(path.join(root,'index.html'),'utf8').replace(/\.\/script\.js\?v=[^"']+/g,entry('script.js')).replace(/\.\/style\.css\?v=[^"']+/g,entry('style.css')).replace(/\.\/modules\/accessibility\.css\?v=[^"']+/g,entry('modules/accessibility.css'));
fs.writeFileSync(path.join(dist,'index.html'),html);
for(const name of ['manifest.webmanifest','icons','audio','photos']){const src=path.join(root,name);if((name==='audio'||name==='photos')&&!fs.existsSync(src)){console.warn('Optional asset directory missing: '+name);continue;}fs.cpSync(src,path.join(dist,name),{recursive:true});}
let worker=fs.readFileSync(path.join(root,'sw.js'),'utf8');
const files=['index.html',...outputs.map(n=>n.replace(/^dist\//,'')),'manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
worker=worker.replace(/^const FILES=.*;$/m,'const FILES='+JSON.stringify(files)+';');fs.writeFileSync(path.join(dist,'sw.js'),worker);
const sizes=outputs.map(name=>{const bytes=fs.readFileSync(path.join(root,name));return {file:name,bytes:bytes.length,gzipBytes:zlib.gzipSync(bytes).length,entry:meta.outputs[name].entryPoint||'shared'};});
fs.writeFileSync(path.join(root,'tests/build-sizes.json'),JSON.stringify({measured:'Local build bytes; gzip estimate, not measured HTTP transfer or Core Web Vitals',sizes},null,2));console.log(result.stderr);console.log(JSON.stringify(sizes,null,2));
