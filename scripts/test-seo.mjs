import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
const root='https://whisper.imoein.com';
for(const lang of ['fa','en']){
 const html=await readFile('dist/'+(lang==='en'?'en/':'')+'index.html','utf8');
 const url=root+(lang==='en'?'/en/':'/');
 assert.match(html,new RegExp('<html lang="'+lang+'" dir="'+(lang==='fa'?'rtl':'ltr')+'">'));
 assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1);
 assert.equal((html.match(/<title>/g)||[]).length,1);
 assert.equal((html.match(/name="description"/g)||[]).length,1);
 assert.ok(html.includes('rel="canonical" href="'+url+'"'));
 for(const [code,path] of [['fa','/'],['en','/en/'],['x-default','/']])assert.ok(html.includes('hreflang="'+code+'" href="'+root+path+'"'));
 assert.match(html,/name="robots" content="index, follow/);
 assert.match(html,/name="twitter:card" content="summary_large_image"/);
 assert.match(html,/property="og:image:width" content="1200"/);
 assert.ok(html.includes('id="features"')&&html.includes('id="download"')&&html.includes('id="models"'));
 assert.ok(html.includes('https://github.com/iMoein/whisper-local/releases/latest'));
 assert.ok(!html.includes('/download/v2.4.0/'));
 assert.ok(!html.includes('brew install python ffmpeg'));
 assert.ok(html.includes('2.6.0')&&html.includes('AVFoundation'));
 assert.equal((html.match(/data-model="/g)||[]).length,9);
 assert.ok(html.includes('DeepFilterNet 3')&&html.includes('Hybrid'));
 assert.ok(html.includes('id="community"')&&html.includes('/issues/new')&&html.includes('/fork'));
 assert.ok(html.includes('ggml-persian-v3-turbo.bin')&&html.includes('model-00001-of-00002.safetensors')&&html.includes('model-00002-of-00002.safetensors'));
 assert.ok(html.includes('whisper-theme')&&html.includes('whisper-editor-'+lang+'-light.webp')&&html.includes('whisper-editor-'+lang+'-light-sm.webp'));
 for(const theme of ['light','dark'])for(const name of ['editor','models','enhancement-settings','enhancement','monitor','settings']){await access('dist/images/whisper-'+name+'-'+lang+'-'+theme+'.webp');if(name!=='enhancement')await access('dist/images/whisper-'+name+'-'+lang+'-'+theme+'-sm.webp');}
 assert.ok(html.includes('href="'+(lang==='fa'?'/en/':'/')+'"'));
 const schema=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
 assert.ok(schema['@graph'].some(n=>n['@type']==='SoftwareApplication'&&n.offers.price===0&&!n.aggregateRating));
 assert.ok(schema['@graph'].some(n=>n['@type']==='WebPage'&&n.url===url));
 assert.ok(html.includes(lang==='fa'?'تبدیل صوت و ویدیو به متن':'audio and video transcription'));
 for(const m of html.matchAll(/(?:src|href)="(\/(?:assets|images|fonts)\/[^"]+)"/g))await access('dist'+m[1].split('?')[0]);
 console.log('PASS '+lang+' static content, headings, metadata, hreflang, schema, links and assets');
}
assert.match(await readFile('dist/robots.txt','utf8'),/Sitemap: https:\/\/whisper.imoein.com\/sitemap.xml/);
const sitemap=await readFile('dist/sitemap.xml','utf8');assert.ok(sitemap.includes('<loc>'+root+'/</loc>')&&sitemap.includes('<loc>'+root+'/en/</loc>'));
assert.match(await readFile('dist/404.html','utf8'),/noindex, follow/);
assert.equal((await readFile('dist/CNAME','utf8')).trim(),'whisper.imoein.com');
console.log('PASS robots, sitemap, 404, CNAME');
