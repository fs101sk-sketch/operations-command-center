const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
function functionSource(name,next){return html.slice(html.indexOf('  async function '+name+'('),html.indexOf('  '+next,html.indexOf('  async function '+name+'(')));}
test('manager refresh delegates to full account controls',async()=>{
 let called=0;const context={window:{OCCUserManagement:{loadUsers:async()=>{called++}}}};vm.createContext(context);vm.runInContext(functionSource('renderUsers','async function editUser'),context);await context.renderUsers();assert.equal(called,1);
});
test('viewer sees logout after successful login',()=>{
 const elements={};const context={session:{local_token:'test',user:{role:'viewer',username:'viewer'}},document:{body:{classList:{toggle(){},remove(){}}},querySelectorAll(){return[]}},account:{},authButton:{}};vm.createContext(context);vm.runInContext(html.slice(html.indexOf('  function updateAccess(){'),html.indexOf('  function snapshot(){')),context);context.updateAccess();assert.equal(context.authButton.textContent,'تسجيل الخروج');assert.equal(context.account.textContent,'viewer');
});
test('login failure leaves no session and re-enables retry',async()=>{
 const el={'cloud-signin':{disabled:false},'cloud-email':{value:'demo'},'cloud-password':{value:'incorrect'}};let stored=false;
 const context={document:{getElementById:id=>el[id]},message:{},request:async()=>{throw Error('invalid_credentials')},storeSession(){stored=true}};vm.createContext(context);vm.runInContext(functionSource('signIn','async function restoreSession'),context);await context.signIn();assert.equal(stored,false);assert.equal(el['cloud-signin'].disabled,false);assert.match(context.message.textContent,/غير صحيحة/);
});
test('all executable inline scripts compile',()=>{for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){if(m[2].trim()&&!m[1].includes('application/json'))new vm.Script(m[2]);}});
