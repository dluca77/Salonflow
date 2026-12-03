const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const code=fs.readFileSync('onboarding.js','utf8');
async function statusTest(counts,hours,error=false){
 const filters=[];
 const ctx={SALON_ID:'test',SALON:{openingstijden:hours},sb:{from(table){const q={select(){return q},eq(k,v){filters.push([table,k,v]);return q},neq(k,v){filters.push([table,k,v]);return q},then(resolve){return Promise.resolve({count:counts[table]||0,error:error?{}:null}).then(resolve)}};return q}}};
 vm.createContext(ctx);vm.runInContext(code,ctx);
 if(error){await assert.rejects(ctx.haalOnboardingStatus());return}
 const result=await ctx.haalOnboardingStatus();
 assert.equal(result.dienst,!!counts.diensten);assert.equal(result.team,!!counts.medewerkers);assert.equal(result.betaling,!!counts.betalingen);
 assert.ok(filters.some(f=>f[0]==='diensten'&&f[1]==='actief'&&f[2]===true));
 assert.ok(filters.some(f=>f[0]==='afspraken'&&f[1]==='status'&&f[2]==='geannuleerd'));
 return result;
}
async function hoursTest(hours){
 const html=fs.readFileSync('instellingen/index.html','utf8');
 const fn=html.slice(html.indexOf('async function slaOpeningstijdenOp()'),html.indexOf('async function slaProfielOp()'));
 let writes=0,msg='';const fields={'ot-ma-open':{checked:true},'ot-ma-van':{value:hours[0]},'ot-ma-tot':{value:hours[1]}};
 const ctx={OPENINGSTIJDEN_DAGEN:['ma'],SALON:{},SALON_ID:'test',document:{getElementById:id=>fields[id]},showMsg:(_id,s)=>msg=s,sb:{from(){return{update(){writes++;return{eq:async()=>({})}}}}}};
 vm.createContext(ctx);vm.runInContext(fn,ctx);await ctx.slaOpeningstijdenOp();return {writes,msg};
}
(async()=>{
 assert.equal((await statusTest({},{})).tijden,false);
 assert.equal((await statusTest({diensten:1,medewerkers:1,betalingen:1},{ma:{open:'09:00',dicht:'18:00',gesloten:false}})).tijden,true);
 assert.equal((await statusTest({},{ma:{open:'18:00',dicht:'09:00',gesloten:false}})).tijden,false);
 await statusTest({}, {},true);
 assert.equal((await hoursTest(['18:00','09:00'])).writes,0);
 assert.equal((await hoursTest(['09:00','09:00'])).writes,0);
 assert.equal((await hoursTest(['09:00','18:00'])).writes,1);
 console.log('PASS onboarding: active services/team, cancelled exclusion, hours, payments, load failures; invalid hours never saved');
})().catch(e=>{console.error(e);process.exit(1)});
