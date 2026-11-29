import {initializeApp} from 'firebase-admin/app';
import {getAuth} from 'firebase-admin/auth';
import {getFirestore, Timestamp} from 'firebase-admin/firestore';
import {getStorage} from 'firebase-admin/storage';
import {onRequest} from 'firebase-functions/v2/https';
import {onDocumentUpdatedWithAuthContext} from 'firebase-functions/v2/firestore';
import {defineString, defineBoolean} from 'firebase-functions/params';
import {getAppCheck} from 'firebase-admin/app-check';
import {watermarkedImage} from './images.mjs';
import {createService, SecurityError} from './service.mjs';
import {createHash} from 'node:crypto';

initializeApp();
const db = getFirestore(), service = createService({db,Timestamp});
const origins = defineString('DJ_ALLOWED_ORIGINS',{default:'https://deepakrajpant.github.io'});
const enforceAppCheck = defineBoolean('DJ_ENFORCE_APP_CHECK',{default:false});
const region = defineString('DJ_SECURITY_REGION',{default:'asia-south1'});

export const dreamJapanSecurity = onRequest({region, memory:'512MiB',timeoutSeconds:60,maxInstances:5,cors:false},async (req,res) => {
  res.set('Cache-Control','private, no-store, max-age=0');
  res.set('X-Content-Type-Options','nosniff');
  const origin = req.get('origin');
  const allowed = origins.value().split(',').map(v=>v.trim()).filter(Boolean);
  if (origin && !allowed.includes(origin)) {res.status(403).json({error:'Origin is not allowed'});return;}
  if (origin) {res.set('Access-Control-Allow-Origin',origin);res.set('Vary','Origin');}
  res.set('Access-Control-Allow-Headers','Authorization, Content-Type, X-Firebase-AppCheck');
  res.set('Access-Control-Allow-Methods','POST, OPTIONS');
  if (req.method === 'OPTIONS') {res.status(204).end();return;}
  if (req.method !== 'POST') {res.status(405).json({error:'Use POST'});return;}
  let actor, action;
  try {
    const token = req.get('authorization')?.match(/^Bearer (.+)$/)?.[1];
    if (!token) throw new SecurityError(401,'Sign in first');
    const decoded = await getAuth().verifyIdToken(token,true);
    if (enforceAppCheck.value()) {
      const appToken = req.get('X-Firebase-AppCheck');
      if (!appToken) throw new SecurityError(401,'App verification required');
      await getAppCheck().verifyToken(appToken);
    }
    if (JSON.stringify(req.body || {}).length > 20000) throw new SecurityError(413,'Request too large');
    actor = {uid:decoded.uid,email:decoded.email || '',emailVerified:decoded.email_verified === true,ip:req.socket?.remoteAddress || null};
    action = req.body?.action;
    const result = await service.handle(actor,action,req.body?.data);
    if (result.privateMedia) {
      const {path,mime,kind,watermark} = result.privateMedia;
      const file = getStorage().bucket().file(path);
      const [metadata] = await file.getMetadata();
      if (Number(metadata.size) > (kind === 'image' ? 10000000:32000000) || metadata.contentType !== mime) throw new SecurityError(409,'Media size or type does not match the private manifest');
      const [buffer] = await file.download();
      if (kind === 'image') {
        const output = await watermarkedImage(buffer,watermark);
        res.type('image/png').send(output);
      } else res.type(mime).send(buffer);
    } else res.json(result);
  } catch (error) {
    const authError = String(error.code || '').startsWith('auth/') || String(error.code || '').startsWith('app-check/');
    const status = error.status || (authError ? 401:500);
    // No bearer tokens, payloads, question text, clipboard data or secrets in logs.
    console.warn('Dream Japan security request rejected',{uid:actor?.uid || null,action:typeof action === 'string' ? action.slice(0,40):null,status,code:error.code || error.name});
    res.status(status).json({error:status >= 500 ? 'Security service unavailable. Please retry.':error.message});
  }
});

// Existing admin block/unblock stays functional and receives an immutable audit.
export const dreamJapanLegacyBlockAudit = onDocumentUpdatedWithAuthContext({document:'users/{uid}',region,maxInstances:2},async event => {
  const before = event.data.before.data(), after = event.data.after.data();
  if (before.status === after.status) return;
  const id = createHash('sha256').update(event.id).digest('hex');
  await db.runTransaction(async tx => {
    const r = db.collection('admin_audit_logs').doc(id), old = await tx.get(r);
    if (!old.exists) tx.set(r,{uid:event.params.uid,actor:event.authId || null,actorType:event.authType || 'unknown',action:'legacy_status_change',before:before.status,after:after.status,timestamp:Timestamp.now()});
  });
});
