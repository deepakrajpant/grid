// Run with Application Default Credentials for the existing Firebase project.
// Dry-run by default; --apply copies assets and creates NEW manifest documents.
import {initializeApp} from 'firebase-admin/app';
import {getFirestore,Timestamp} from 'firebase-admin/firestore';
import {getStorage} from 'firebase-admin/storage';
import {readFile,realpath,stat} from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {normalizeRows,sourceURL} from './policy.mjs';
const args=process.argv.slice(2),apply=args.includes('--apply'),rootArg=args[args.indexOf('--source-root')+1];
if(!args.includes('--source-root') || !rootArg)throw Error('Use --source-root <actual repository root>, optionally --apply');
const sourceRoot=await realpath(rootArg);
initializeApp({projectId:'dream-japan-9cad8',storageBucket:'dream-japan-9cad8.firebasestorage.app'});
const db=getFirestore(),bucket=getStorage().bucket(),catalog=(await db.doc('appConfig/mockTests').get()).data() || {},assets=new Map();
for(let idx=1;idx<=12;idx++){
  const legacy=idx<=6 && !catalog.legacySplit;
  const bank=(await db.doc(`${idx<=6?'jftoctnovset':'jftdecjanset'}/${legacy?'QORwII8D7qLZ7wuCDW36':`set_${idx}`}`).get()).data();
  if(!bank)continue;
  for(const row of normalizeRows(bank).filter(r=>r.set===idx))for(const kind of ['image','audio']){
    const source=sourceURL(row[kind],kind);if(!source || /^(scene:|tts:|data:)/.test(source))continue;
    const key=createHash('sha256').update(`${kind}|${source}`).digest('hex');
    if(assets.has(key)){assets.get(key).sets.add(idx);continue;}
    const base='https://deepakrajpant.github.io/Info/';
    if(!source.startsWith(base))throw Error(`External media requires an explicitly reviewed local copy: ${source}`);
    const relative=decodeURIComponent(source.slice(base.length));
    const file=await realpath(path.resolve(sourceRoot,relative));
    const inside=path.relative(sourceRoot,file);
    if(inside.startsWith('..') || path.isAbsolute(inside))throw Error('Media must stay within source root');
    const ext=path.extname(file).toLowerCase(),mime={'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.mp3':'audio/mpeg','.m4a':'audio/mp4','.ogg':'audio/ogg','.wav':'audio/wav','.webm':'audio/webm'}[ext];
    if(!mime || !mime.startsWith(kind+'/'))throw Error(`Unsupported ${kind} format: ${relative}`);
    const size=(await stat(file)).size;if(size>(kind==='image'?10000000:32000000))throw Error(`Media too large: ${relative}`);
    assets.set(key,{file,mime,size,sets:new Set([idx])});
  }
}
for(const [id,asset] of assets){
  const bytes=await readFile(asset.file),digest=createHash('sha256').update(bytes).digest('hex');
  const target=`protected-exams/${id}/${digest}${path.extname(asset.file).toLowerCase()}`;
  if(apply){
    await bucket.file(target).save(bytes,{resumable:false,metadata:{contentType:asset.mime,cacheControl:'private, no-store'}});
    // Remove legacy download tokens if an object with this name already existed.
    await bucket.file(target).setMetadata({metadata:{firebaseStorageDownloadTokens:null}});
    await db.collection('security_media').doc(id).set({path:target,mime:asset.mime,bytes:asset.size,sets:[...asset.sets],enabled:true,registeredAt:Timestamp.now()});
  }
  console.log(`${apply?'Registered':'Would register'} ${id} (${asset.mime}, sets ${[...asset.sets].join(',')})`);
}
console.log(`${assets.size} assets. No source files or question documents changed. Public originals are still public until separately restricted.`);
