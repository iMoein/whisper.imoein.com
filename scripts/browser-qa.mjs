import {spawn} from 'node:child_process';
import {mkdtemp,writeFile,mkdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const dir=await mkdtemp(path.join(tmpdir(),'whisper-site-2120-'));
const chrome=spawn(process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--remote-debugging-port=9253','--user-data-dir='+dir,'about:blank'],{stdio:'ignore'});
let ws;
try{
 let target;
 for(let i=0;i<60;i++){try{target=(await(await fetch('http://127.0.0.1:9253/json/list')).json()).find(x=>x.type==='page');if(target)break}catch{}await sleep(250)}
 assert.ok(target,'Chrome CDP available');
 ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((resolve,reject)=>{ws.addEventListener('open',resolve,{once:true});ws.addEventListener('error',reject,{once:true})});
 let id=0;const pending=new Map(),errors=[],geometryFailures=[];
 ws.addEventListener('message',e=>{const x=JSON.parse(e.data);if(x.id){const p=pending.get(x.id);if(p){pending.delete(x.id);x.error?p.reject(Error(JSON.stringify(x.error))):p.resolve(x.result)}}else if(x.method==='Runtime.exceptionThrown'){errors.push(x.params.exceptionDetails.text)}});
 const send=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}))});
 const js=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value};
 const wait=async expr=>{for(let i=0;i<60;i++){if(await js(expr))return;await sleep(200)}throw Error('Timeout: '+expr)};
 await send('Page.enable');await send('Runtime.enable');
 const out=process.env.QA_OUT || 'browser-qa-redesign';await mkdir(out,{recursive:true});
 async function shot(name){const r=await send('Page.captureScreenshot',{format:'png'});await writeFile(out+'/'+name+'.png',Buffer.from(r.data,'base64'))}
 async function nav(url){await send('Page.navigate',{url});await sleep(1000);await wait('document.readyState==="complete" && !!document.querySelector(".theme-toggle")');await js('document.fonts.ready')}
 async function choose(label){await js('document.querySelector(".theme-toggle").click()');await wait('!!document.querySelector(".theme-menu")');await js('Array.from(document.querySelectorAll(".theme-menu button")).find(b=>b.innerText.trim()==='+JSON.stringify(label)+').click()')}
 for(const lang of ['fa','en']){
  await send('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:'light'}]});
  await nav((process.env.QA_URL || 'http://127.0.0.1:4193/')+(lang==='en'?'en/':''));
  await choose(lang==='fa'?'روشن':'Light');await wait('document.documentElement.dataset.theme==="light"');
  assert.equal(await js('document.documentElement.dir'),lang==='fa'?'rtl':'ltr');
  assert.equal(await js('document.querySelectorAll("[data-model]").length'),9);
  assert.equal(await js('document.querySelectorAll(".model-download").length'),10);
  assert.equal(await js('document.querySelectorAll(".community-grid article").length'),3);
  assert.equal(await js('document.querySelectorAll(".gallery-tabs button").length'),9);
  assert.equal(await js('document.querySelectorAll(".features-grid article").length'),14);
  assert.ok(await js('!!document.querySelector("#adaptive")'));
  await wait('document.querySelector(".hero-shot img").complete && document.querySelector(".hero-shot img").naturalWidth>0');
  await shot(lang+'-light');
  for(const theme of ['light','dark']){
   await choose(theme==='dark'?(lang==='fa'?'تیره':'Dark'):(lang==='fa'?'روشن':'Light'));
   await wait('document.documentElement.dataset.theme==='+JSON.stringify(theme));
   for(const width of [320,360,375,390,430,600,650,651,768,820,980,981,1024,1180,1181,1280,1440,1920]){
    await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
    await sleep(95);await js('document.fonts.ready');
    const geometry=await js(`(()=>{
     const visible=e=>e.getClientRects().length&&getComputedStyle(e).display!=='none';
     const overflow=[];
     for(const e of document.querySelectorAll('.nav,.navlinks,.nav-actions,.hero-copy,.actions,.meta,.eyebrow,.trust,.gallery-layout,.gallery-caption,.gallery-controls,.model,.model-download,.download-card,.download-actions,.privacy,.local-stack,.local-stage,.adaptive-note,.footer-grid,.footer-bottom,.audience-card,.feature,.button,.section-cta,.screen-link-row')){
      if(!visible(e)||e.closest('.gallery-tabs')||e.closest('details:not([open])')&&!e.matches('summary'))continue;
      if(e.scrollWidth>e.clientWidth+2)overflow.push([e.className,e.scrollWidth,e.clientWidth]);
      if(e.getBoundingClientRect().right>innerWidth+2||e.getBoundingClientRect().left< -2)overflow.push([e.className,'offscreen',Math.round(e.getBoundingClientRect().left),Math.round(e.getBoundingClientRect().right)]);
     }
     return {w:document.documentElement.scrollWidth,inner:innerWidth,overflow,controls:[...document.querySelectorAll('.button,.navlinks a,.gallery-tabs button,.nav-download')].filter(visible).filter(e=>getComputedStyle(e).whiteSpace!=='nowrap').map(e=>e.className)};
    })()`);
    if(geometry.w>width+1||geometry.overflow.length||geometry.controls.length){const failure=[lang,theme,width,geometry];geometryFailures.push(failure);console.log('FAIL_GEOMETRY',JSON.stringify(failure))}
   }
  }
  await send('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});

  await choose(lang==='fa'?'تیره':'Dark');await wait('document.documentElement.dataset.theme==="dark" && document.querySelector(".hero-shot img").currentSrc.includes("-dark")');
  assert.equal(await js('getComputedStyle(document.documentElement).colorScheme'),'dark');
  await shot(lang+'-dark');
  await send('Page.reload');await sleep(1000);await wait('document.documentElement.dataset.theme==="dark" && document.querySelector(".hero-shot img").currentSrc.includes("-dark")');
  await js('document.querySelector("#screenshots").scrollIntoView({behavior:"instant"});document.querySelectorAll(".gallery-tabs button")[5].click()');await wait('document.querySelector(".gallery-image img").src.includes("whisper-enhancement") && document.querySelector(".gallery-image img").complete && document.querySelector(".gallery-image img").naturalWidth>0');
  for(let i=0;i<9;i++){
    await js('document.querySelectorAll(".gallery-tabs button")['+i+'].click()');
    await wait('document.querySelector(".gallery-image img").src.includes('+JSON.stringify('whisper-'+['editor','welcome','review','adaptive','models','enhancement-settings','enhancement','monitor','settings'][i]+'-')+') && document.querySelector(".gallery-image img").complete && document.querySelector(".gallery-image img").naturalWidth>0');
    assert.ok(await js('document.querySelector(".gallery-image img").naturalWidth>0'));
  }
  await js('document.querySelectorAll(".gallery-tabs button")[3].click()');await wait('document.querySelector(".gallery-image img").src.includes("whisper-adaptive") && document.querySelector(".gallery-image img").complete');
  await shot(lang+'-adaptive-dark');
  await js('document.querySelector("#features").scrollIntoView({behavior:"instant"})');await sleep(250);await shot(lang+'-features-dark');
  await js('document.querySelector(".gallery-image").click()');await wait('document.querySelector("dialog").open');await js('document.querySelector(".lightbox .close").click()');await wait('!document.querySelector("dialog").open');
  await js('document.querySelector("#models").scrollIntoView({behavior:"instant"})');await sleep(300);await shot(lang+'-models-dark');
  await choose(lang==='fa'?'سیستم':'System');await wait('!document.documentElement.hasAttribute("data-theme")');
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:'dark'}]});
  await wait('getComputedStyle(document.documentElement).colorScheme==="dark" && document.querySelector(".hero-shot img").currentSrc.includes("-dark")');
  await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await sleep(400);
  assert.ok(await js('document.documentElement.scrollWidth <= innerWidth+1'),'mobile overflow '+lang);
  await js('window.scrollTo({top:0,behavior:"instant"})');await sleep(300);await shot(lang+'-mobile-dark');
  await js('document.querySelector("#screenshots").scrollIntoView({behavior:"instant"})');await sleep(200);await shot(lang+'-mobile-gallery');
  assert.ok(await js('(()=>{let a=document.querySelector(".gallery-tabs").getBoundingClientRect(),b=document.querySelector(".gallery-tabs .active").getBoundingClientRect();return b.left>=a.left-1&&b.right<=a.right+1})()'),'active gallery button visible after resize');
  await js('document.querySelector(".all-screens summary").click()');assert.equal(await js('document.querySelectorAll(".screen-link-row a").length'),18);assert.ok(await js('document.documentElement.scrollWidth<=innerWidth+1'));
  await js('document.querySelector(".all-screens summary").click()');
  await js('document.querySelector(".mobile-toggle").click()');await wait('document.querySelector(".navlinks").classList.contains("open")');
  await js('document.querySelector(".mobile-toggle").click()');
  console.log('PASS '+lang+' desktop/mobile, theme persisted, system appearance, 9 models/10 links, 9 gallery tabs, lightbox, community');
 }
 assert.deepEqual(geometryFailures,[]);assert.deepEqual(errors,[]);console.log('PASS 72 responsive checks (18 widths × 2 languages × 2 themes), controls without text wrapping, no browser JavaScript exceptions');
}finally{ws?.close();chrome.kill('SIGTERM')}
