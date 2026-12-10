// Starts an isolated demo emulator and always stops the child. Never uses ADC or production.
const {spawn}=require('node:child_process'),path=require('node:path'),fs=require('node:fs');
const root=path.resolve(__dirname,'..'),java=process.env.JAVA_EXE||path.resolve(root,'../.rules-qa/java/jdk-21.0.13.1+2-jre/bin/java.exe'),jar=process.env.FIRESTORE_EMULATOR_JAR||path.resolve(root,'../.rules-qa/firestore.jar');
if(!fs.existsSync(java)||!fs.existsSync(jar))throw Error('Set JAVA_EXE and FIRESTORE_EMULATOR_JAR to local Java 21+ and the Firestore emulator JAR.');
const port=9191,origin='http://127.0.0.1:'+port;
const emulator=spawn(java,['-jar',jar,'--host','127.0.0.1','--port',String(port),'--project_id','demo-dream-japan-rules','--single_project_mode','true','--rules',path.join(root,'firestore.rules')],{windowsHide:true,stdio:['ignore','pipe','pipe']});
const log=fs.createWriteStream(path.join(__dirname,'emulator.log'));emulator.stdout.pipe(log);emulator.stderr.pipe(log);
(async()=>{try{
 let ready=false;for(let i=0;i<80;i++){try{await fetch(origin,{signal:AbortSignal.timeout(1000)});ready=true;break;}catch{await new Promise(r=>setTimeout(r,250));}}
 if(!ready)throw Error('Local emulator did not become reachable. See tests/emulator.log.');
 const runner=spawn(process.execPath,[path.join(__dirname,'rules-emulator.cjs')],{cwd:root,windowsHide:true,stdio:'inherit',env:{...process.env,DJ_RULES_ORIGIN:origin}});
 process.exitCode=await new Promise((resolve,reject)=>{runner.on('exit',resolve);runner.on('error',reject);});
}finally{emulator.kill();log.end();}})().catch(error=>{console.error(error);process.exitCode=1;});
