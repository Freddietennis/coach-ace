const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const engine=fs.readFileSync(__dirname+'/../coach-freddie-engine.js','utf8');
const workspace=fs.readFileSync(__dirname+'/../coach-freddie-workspace.js','utf8');
const pending=()=>new Promise(()=>{});
const tick=()=>new Promise(r=>setTimeout(r,10));
(async()=>{
  const calls=[],messages=[],listeners={},attrs={};
  let lang='en', fail=false, saves=0;
  const ta={value:'',style:{},focus(){}};
  const btn={disabled:false,setAttribute(k,v){attrs[k]=v;},removeAttribute(k){delete attrs[k];},closest(s){return s==='#send-btn'?this:null;}};
  const chips={innerHTML:''};
  const out={appendChild(){}};
  const ids={'msg-ta':ta,'send-btn':btn,chips,messages:out};
  const sandbox={
    document:{readyState:'complete',getElementById:id=>ids[id]||null,querySelectorAll:()=>[],addEventListener:(k,cb)=>{listeners[k]=cb;}},
    addEventListener(){},
    localStorage:{getItem:()=>JSON.stringify({language:lang})},
    AbortController,setTimeout,clearTimeout,console,busy:false,attachedFiles:[],
    isLimited:()=>false,showTyping(){},rmTyping(){},incrementUsage(){},updateUsageUI(){},
    renderMessage:(role,text)=>messages.push({role,text}),
    saveSession:()=>{saves++;return pending();},
    fetch:async(url,opts)=>{
      assert.equal(url,'/api/chat'); const body=JSON.parse(opts.body);calls.push(body);
      return {ok:!fail,json:async()=>fail?{error:'Test server error'}:{reply:lang==='es'?'Tres objetivos de proceso.':'Three process goals.'}};
    }
  };
  sandbox.window=sandbox;
  vm.createContext(sandbox);
  vm.runInContext(engine,sandbox);
  const click=()=>{let stopped=false;listeners.click({target:btn,preventDefault(){},stopImmediatePropagation(){stopped=true;}});assert.equal(stopped,true);};
  ta.value='Help me plan tomorrow';click();await tick();
  assert.equal(calls.length,1);assert.equal(calls[0].language,'en');assert.equal(messages.at(-1).text,'Three process goals.');assert.equal(btn.disabled,false);assert.equal(saves,1);
  console.log('PASS: Arrow triggers one English server POST; never-settling save does not block send.');
  lang='es';ta.value='Ayúdame a preparar mi partido';click();await tick();
  assert.equal(calls.length,2);assert.equal(calls[1].language,'es');assert.equal(messages.at(-1).text,'Tres objetivos de proceso.');assert.equal(btn.disabled,false);
  console.log('PASS: Spanish arrow triggers one server POST and releases composer.');
  fail=true;ta.value='¿Qué entreno?';click();await tick();
  assert.equal(messages.at(-1).text.includes('No pude completar'),true);assert.equal(ta.value,'¿Qué entreno?');assert.equal(btn.disabled,false);
  console.log('PASS: Server failure displays a Spanish error, restores question and re-enables arrow.');
  const helper=workspace.slice(workspace.indexOf('  function setMarkupIfChanged('),workspace.indexOf('  function translateLegacy('));
  assert.ok(helper.includes('template.innerHTML'));
  let writes=0,actual='<span style="color:red" onclick="go()">Link</span>';
  const el={get innerHTML(){return actual;},set innerHTML(v){writes++;actual=v;}};
  const normalize=s=>s.replace(/='([^']*)'/g,'="$1"');
  const d={createElement:()=>({set innerHTML(v){this.value=normalize(v);},get innerHTML(){return this.value;}})};
  const c=vm.createContext({document:d,el});
  vm.runInContext(helper,c);
  vm.runInContext('setMarkupIfChanged(el, "<span style=\'color:red\' onclick=\'go()\'>Link</span>")',c);
  assert.equal(writes,0);
  vm.runInContext('setMarkupIfChanged(el, "<span style=\'color:red\' onclick=\'go()\'>Enlace</span>")',c);
  assert.equal(writes,1);
  vm.runInContext('setMarkupIfChanged(el, "<span style=\'color:red\' onclick=\'go()\'>Enlace</span>")',c);
  assert.equal(writes,1);
  console.log('PASS: Canonically equal translated HTML no longer rewrites itself.');
  const obs=workspace.slice(workspace.indexOf('  const observeLabels ='),workspace.indexOf('  if (auth) {',workspace.indexOf('  const observeLabels =')));
  let instance,queue=[],translateCalls=0;
  class Observer{constructor(cb){this.cb=cb;instance=this;}observe(){this.active=true;}disconnect(){this.active=false;}}
  const oc=vm.createContext({MutationObserver:Observer,requestAnimationFrame:fn=>queue.push(fn),target:{},translate:()=>{assert.equal(instance.active,false);translateCalls++;}});
  vm.runInContext(obs+'\nobserveLabels(target,translate);',oc);
  instance.cb([]);instance.cb([]);assert.equal(queue.length,1);queue.shift()();
  assert.equal(translateCalls,1);assert.equal(instance.active,true);
  console.log('PASS: Observer batches updates and disconnects during its own translation.');
})().catch(e=>{console.error(e);process.exit(1)});
