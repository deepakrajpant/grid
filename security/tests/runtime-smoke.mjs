// Run separately after installing functions-security dependencies; no cloud calls.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(new URL('../../functions-security/package.json',import.meta.url));
const sharp=require('sharp');
import {watermarkedImage} from '../../functions-security/images.mjs';
const exports=await import('../../functions-security/index.mjs');
assert.equal(typeof exports.dreamJapanSecurity,'function');
assert.equal(typeof exports.dreamJapanLegacyBlockAudit,'function');
for(const [width,height] of [[40,30],[1000,600],[120,700]]){
  const input=await sharp({create:{width,height,channels:4,background:'#ffffff'}}).png().toBuffer();
  const output=await watermarkedImage(input,'Dream Japan | DJ-0123456789ABCDEF | session1 & <safe>');
  const metadata=await sharp(output).metadata();
  assert.equal(metadata.width,width);assert.equal(metadata.height,height);assert.equal(metadata.format,'png');
  assert.notDeepEqual(output,input);
  console.log(`Burned watermark verified: ${width}x${height}`);
}
console.log('Firebase backend exports loaded successfully; no cloud request made.');
