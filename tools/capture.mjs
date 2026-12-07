import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

// Run on a host that permits localhost HTTP and desktop Chrome.
// CHROME_BIN=/path/to/chrome node tools/capture.mjs
const browser=process.env.CHROME_BIN || ['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser','/opt/meta-chromium/chrome'].find(existsSync);
if(!browser)throw new Error('Set CHROME_BIN to a desktop Chrome executable.');
mkdirSync('screenshots',{recursive:true});
const server=spawn(process.execPath,['serve.ts'],{stdio:['ignore','pipe','inherit']});
try {
  await new Promise((accept,reject)=>{
    server.stdout.once('data',accept);server.once('exit',code=>reject(new Error(`HTTP server could not start (${code})`)));
  });
  for(const [index,state] of ['cover','talk','splice','ending'].entries()) {
    const png=resolve(`/tmp/emberline-${state}.png`);
    const jpg=resolve(`screenshots/${index+1}-${state}.jpg`);
    const result=spawnSync(browser,['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--hide-scrollbars','--force-device-scale-factor=1','--window-size=1024,640','--virtual-time-budget=1500',`--user-data-dir=/tmp/emberline-capture-profile`,`--screenshot=${png}`,`http://localhost:8080/?state=${state}`],{encoding:'utf8',timeout:30000});
    if(result.status!==0)throw new Error(result.stderr || 'Chrome capture failed');
    const conversion=spawnSync('python3',[resolve('tools/to-jpeg.py'),png,jpg],{encoding:'utf8'});
    if(conversion.status!==0)throw new Error(conversion.stderr);
    if(statSync(jpg).size>262144)throw new Error(`${jpg} exceeds screenshot cap`);
    console.log(`Captured ${state}: ${statSync(jpg).size} bytes`);
  }
} finally {server.kill();}
