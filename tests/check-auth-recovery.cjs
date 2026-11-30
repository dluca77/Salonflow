const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const html=fs.readFileSync('login/index.html','utf8');
async function scenario(session){
 const fields={};
 const element=id=>fields[id]??={style:{},textContent:'',classList:{add(){},remove(){}},setAttribute(){}};
 let message='',redirects=0,cleared=false;
 const ctx={location:{hash:'',search:'?reset=1',pathname:'/login/'},URLSearchParams,history:{replaceState(){cleared=true}},document:{getElementById:element,querySelectorAll:()=>[]},sb:{auth:{onAuthStateChange(){},getSession:async()=>({data:{session}})},from(){redirects++;throw Error('Recovery must not redirect')}},toonMsg:m=>message=m,leegMsg(){}};
 vm.createContext(ctx);vm.runInContext(html.slice(html.indexOf('let recoveryMode'),html.indexOf('// ── BERICHTEN')),ctx);
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(redirects,0);
 if(session){assert.equal(element('login-tabs').style.display,'none');assert.equal(element('form-title').textContent,'Kies een nieuw wachtwoord');assert.equal(cleared,false);}
 else {assert.equal(element('login-tabs').style.display,'');assert.equal(element('form-title').textContent,'Welkom terug');assert.match(message,/verlopen/);assert.equal(cleared,true);}
}
(async()=>{await scenario(null);await scenario({user:{id:'test'}});console.log('PASS recovery: valid link retains password form; expired link restores login and allows new request');})().catch(e=>{console.error(e);process.exit(1)});
