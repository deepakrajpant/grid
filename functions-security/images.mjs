import sharp from 'sharp';
const escapeXML = value => value.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
export async function watermarkedImage(buffer,watermark) {
  const normalized=await sharp(buffer,{limitInputPixels:25000000}).rotate().png().toBuffer();
  const info=await sharp(normalized).metadata();
  const width=Math.min(480,info.width),height=Math.min(140,info.height);
  const font=Math.max(.1,Math.min(15,width/(watermark.length*.65)));
  const tile=`<svg width="${width}" height="${height}"><text x="2" y="${height*.65}" transform="rotate(-12 ${width/2} ${height/2})" font-family="sans-serif" font-size="${font}" fill="#173d53" fill-opacity="0.22">${escapeXML(watermark)}</text></svg>`;
  return sharp(normalized).composite([{input:Buffer.from(tile),tile:true,gravity:'northwest'}]).png().toBuffer();
}
