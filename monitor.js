const {performance}=require('node:perf_hooks');
function validateUrl(value){const u=new URL(value);if(!['http:','https:'].includes(u.protocol)||u.username||u.password)throw Error('Enter an HTTP or HTTPS URL without credentials');return u.href;}
async function check(url, request=fetch){const start=performance.now();try{const r=await request(url,{signal:AbortSignal.timeout(8000),redirect:'manual'});await r.body?.cancel();return {ok:Number(r.status>=200&&r.status<400),latency:Math.round(performance.now()-start),status:r.status,error:null};}catch(e){return {ok:0,latency:null,status:null,error:e.message};}}
module.exports={validateUrl,check};
