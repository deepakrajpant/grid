// Bootstrap a pinned native esbuild binary when npm is unavailable on this machine.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),vendor=path.join(__dirname,'vendor');
(async()=>{
 if(process.platform!=='win32'||process.arch!=='x64')throw Error('Use npm install on non-Windows-x64 systems.');
 const desired=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8')).devDependencies?.esbuild||'latest';
 const meta=await fetch('https://registry.npmjs.org/@esbuild/win32-x64/'+desired).then(r=>{if(!r.ok)throw Error('Registry failed');return r.json();});
 const archive=new URL(meta.dist.tarball);if(archive.protocol!=='https:'||archive.hostname!=='registry.npmjs.org')throw Error('Unexpected package origin');
 const bytes=Buffer.from(await fetch(archive).then(r=>{if(!r.ok)throw Error('Download failed');return r.arrayBuffer();}));
 const integrity='sha512-'+crypto.createHash('sha512').update(bytes).digest('base64');if(integrity!==meta.dist.integrity)throw Error('Package checksum failed');
 fs.mkdirSync(vendor,{recursive:true});const tarball=path.join(vendor,'esbuild.tgz');fs.writeFileSync(tarball,bytes);
 const unpack=spawnSync('tar',['-xzf',tarball,'-C',vendor],{windowsHide:true,encoding:'utf8'});if(unpack.status!==0)throw Error(unpack.stderr);
 fs.writeFileSync(path.join(vendor,'provenance.json'),JSON.stringify({name:meta.name,version:meta.version,tarball:archive.href,integrity},null,2));
 const pkg=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8'));pkg.devDependencies={esbuild:meta.version};pkg.scripts.build='node tools/build.cjs';fs.writeFileSync(path.join(root,'package.json'),JSON.stringify(pkg,null,2)+'\n');
 console.log('Verified esbuild '+meta.version);
})().catch(error=>{console.error(error);process.exitCode=1;});
