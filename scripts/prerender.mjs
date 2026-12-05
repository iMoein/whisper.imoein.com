import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {render} from '../.ssr/entry-server.js';
const origin='https://whisper.imoein.com';
const template=await readFile('dist/index.html','utf8');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const variants={
fa:{path:'/',dir:'rtl',title:'تبدیل صوت و ویدیو به متن و ویرایش متن | Whisper Local',description:'دانلود رایگان Whisper Local، نرم‌افزار متن‌باز تبدیل صوت و ویدیو به متن فارسی روی مک؛ رونویسی آفلاین، ۹ مدل، بهبود صدا، ویرایش زمان‌دار، موتور تطبیقی محلی و خروجی TXT/SRT.',locale:'fa_IR',name:'Whisper Local — تبدیل صوت و ویدیو به متن'},
en:{path:'/en/',dir:'ltr',title:'Audio & Video to Text, Transcript Editor for Mac | Whisper Local',description:'Free open-source audio and video transcription software for Apple Silicon Mac. Offline speech to text with nine models, audio enhancement, timed-word editing, local adaptive corrections and TXT/SRT exports.',locale:'en_US',name:'Whisper Local — Audio and video transcription'}
};
const links=Object.entries(variants).map(([lang,v])=>'<link rel="alternate" hreflang="'+lang+'" href="'+origin+v.path+'">').join('\n')+'\n<link rel="alternate" hreflang="x-default" href="'+origin+'/">';
for(const [lang,v] of Object.entries(variants)){
 const url=origin+v.path;
 const schema={'@context':'https://schema.org','@graph':[
 {'@type':'Organization','@id':'https://imoein.com/#organization',name:'imoein.com',url:'https://imoein.com/'},
 {'@type':'WebSite','@id':origin+'/#website',name:'Whisper Local',url:origin+'/',inLanguage:['fa','en'],publisher:{'@id':'https://imoein.com/#organization'}},
 {'@type':'WebPage','@id':url+'#webpage',url,name:v.title,description:v.description,inLanguage:lang,isPartOf:{'@id':origin+'/#website'},mainEntity:{'@id':origin+'/#software'}},
 {'@type':'SoftwareApplication','@id':origin+'/#software',name:'Whisper Local',url:origin+'/',description:v.description,applicationCategory:'MultimediaApplication',operatingSystem:'macOS (Apple Silicon; deployment target 14.0+)',isAccessibleForFree:true,offers:{'@type':'Offer',price:0,priceCurrency:'USD',url:'https://github.com/iMoein/whisper-local/releases/latest'},downloadUrl:'https://github.com/iMoein/whisper-local/releases/latest',license:'https://github.com/iMoein/whisper-local/blob/main/LICENSE',publisher:{'@id':'https://imoein.com/#organization'},inLanguage:['fa','en'],softwareVersion:'2.12.0',image:origin+'/images/social-'+lang+'.png',screenshot:['editor','welcome','review','adaptive','models','enhancement-settings','enhancement','monitor','settings'].map(name=>origin+'/images/whisper-'+name+'-'+lang+'-light.webp')}
 ]};
 const meta='<title>'+esc(v.title)+'</title>\n<meta name="description" content="'+esc(v.description)+'">\n<meta name="robots" content="index, follow, max-image-preview:large">\n<link rel="canonical" href="'+url+'">\n'+links+'\n'+
 Object.entries({'og:type':'website','og:site_name':'Whisper Local','og:title':v.title,'og:description':v.description,'og:url':url,'og:locale':v.locale,'og:locale:alternate':lang==='fa'?'en_US':'fa_IR','og:image':origin+'/images/social-'+lang+'.png','og:image:width':'1200','og:image:height':'630','og:image:alt':v.name}).map(([k,val])=>'<meta property="'+k+'" content="'+esc(val)+'">').join('\n')+'\n'+
 Object.entries({'twitter:card':'summary_large_image','twitter:title':v.title,'twitter:description':v.description,'twitter:image':origin+'/images/social-'+lang+'.png','twitter:image:alt':v.name}).map(([k,val])=>'<meta name="'+k+'" content="'+esc(val)+'">').join('\n')+'\n<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>';
 let html=template.replace(/<html[^>]*>/,'<html lang="'+lang+'" dir="'+v.dir+'">').replace(/<title>[^<]*<\/title>/,'').replace(/<meta (?:name="description"|property="og:[^"]+")[^>]*>/g,'').replace(/<link rel="canonical"[^>]*>/g,'').replace('</head>',meta+'\n</head>').replace('<div id="root"></div>','<div id="root">'+render(lang)+'</div>');
 const folder='dist'+(lang==='fa'?'':'/en');await mkdir(folder,{recursive:true});await writeFile(folder+'/index.html',html);
 console.log('Prerendered '+url+' ('+Buffer.byteLength(html)+' bytes)');
}
const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'+Object.entries(variants).map(([lang,v])=>'  <url><loc>'+origin+v.path+'</loc>'+['editor','welcome','review','adaptive','models','enhancement-settings','enhancement','monitor','settings'].flatMap(name=>['light','dark'].map(theme=>'<image:image><image:loc>'+origin+'/images/whisper-'+name+'-'+lang+'-'+theme+'.webp</image:loc></image:image>')).join('')+'</url>').join('\n')+'\n</urlset>\n';
await writeFile('dist/sitemap.xml',xml);
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
await writeFile('dist/404.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex, follow"><title>Page not found | Whisper Local</title></head><body style="font:18px system-ui;padding:3rem"><h1>Page not found / صفحه پیدا نشد</h1><p><a href="/">خانه فارسی</a> · <a href="/en/">English home</a></p></body></html>');
