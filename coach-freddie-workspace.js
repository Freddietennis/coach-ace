/* Coach Freddie — bilingual five-screen workspace */
(() => {
  const KEY = "ace_coaching_profile";
  const REF = "cf_reflections_v1";
  const CHECK = "cf_checkins_v1";
  const read = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k) || JSON.stringify(fallback)); } catch (_) { return fallback; } };
  let profile = read(KEY, {name:"",level:"intermediate",goal:"overall game",style:"discover",handedness:"right",focus:"decision-making under pressure",language:"en"});
  let language = profile.language || "en";
  let active = "home";
  let feeling = "";
  let intention = "construct";
  let opponent = "discover";
  const copy = {
    en:{
      home:"Home",coach:"Coach",game:"The Game",progress:"Progress",profile:"Profile",
      eyebrow:"TENNIS INTELLIGENCE SYSTEM",hero:"Understand yourself.\nUnderstand the game.",
      sub:"Your development begins with the person, then the situation, then the decision.",
      mind:"Mind check-in",feel:"How are you feeling about your tennis today?",
      feelings:["Confident","Focused","Nervous","Frustrated","Unsure"],saveFeel:"Save check-in",
      focus:"Your current focus",method:"FEEL → UNDERSTAND → OBSERVE → GUIDE → TECHNIQUE",
      methodSub:"The player comes first. The stroke comes last.",
      start:"Talk to Coach Freddie",coachTitle:"A conversation, not a checklist",
      coachSub:"Tell Coach Freddie what has been on your mind. One situation at a time.",
      gameTitle:"Read. Anticipate. Decide.",gameSub:"Your position, time, abilities and your opponent's position shape the decision.",
      situation:"What is your game intention?",attack:"Attack",construct:"Construct",neutralize:"Neutralize",defend:"Defend",
      order:"The decision order",orderSub:"Read the opponent → anticipate → decide → move your feet → execute the stroke.",
      zones:"Read your contact zone",red:"RED · Weight moving back",redDesc:"Use height and heavy spin crosscourt to create time.",
      yellow:"YELLOW · Moving forward",yellowDesc:"Recognize the opportunity and attack with margin.",
      green:"GREEN · Balanced and on top",greenDesc:"Take control or finish when the ball is in your strike zone.",
      matchup:"Explore a matchup",yourStyle:"Your current tendency",oppStyle:"Opponent tendency",
      counter:"Counter-attacker",agg:"Aggressive baseliner",all:"All-court",sv:"Serve and volley",chip:"Chip and charge",discover:"Still discovering",
      askMatch:"Ask Coach Freddie about this matchup",pathways:"Development pathways",
      progressTitle:"Progress is a journey",progressSub:"Your reflections and check-ins help you notice patterns over time.",
      mindCount:"Mind check-ins",refCount:"Reflections",latest:"Latest reflection",none:"Your reflections will appear here.",
      add:"Add a reflection",reflectionPrompt:"What did you notice or learn?",saveReflection:"Save reflection",
      log:"Recent development log",selfReport:"These are your own reflections, not automatic AI scores or diagnoses.",
      profileTitle:"Your game. Your journey.",profileSub:"Your profile is a living picture of your development—not a fixed label.",
      name:"Name",level:"Playing level",style:"Playing style (self-described)",hand:"Playing hand",goal:"Main goal",focusLabel:"Current development focus",
      beginner:"Beginner",intermediate:"Intermediate",advanced:"Advanced",competitive:"Competitive",
      right:"Right-handed",left:"Left-handed",saveProfile:"Save player profile",saved:"Saved",
      language:"Language / Idioma",practice:"Practice completion standard",practiceSub:"Every practice plan should include objective, setup, feed, movement, repetitions, tactical intention, progression, success criteria and reflection.",
      today:"Today",empty:"Choose a feeling to save your check-in.",styleNote:"Styles are tendencies, not permanent identities. Your game can evolve.",
      homeLine:"One situation at a time. One step forward.",oppUnknown:"Still discovering"
    },
    es:{
      home:"Inicio",coach:"Coach",game:"El Juego",progress:"Progreso",profile:"Perfil",
      eyebrow:"SISTEMA DE INTELIGENCIA DE TENIS",hero:"Entiéndete a ti mismo.\nEntiende el juego.",
      sub:"Tu desarrollo comienza con la persona, después la situación y luego la decisión.",
      mind:"Chequeo mental",feel:"¿Cómo te sientes hoy con tu tenis?",
      feelings:["Con confianza","Enfocado","Nervioso","Frustrado","Inseguro"],saveFeel:"Guardar registro",
      focus:"Tu enfoque actual",method:"SENTIR → ENTENDER → OBSERVAR → GUIAR → TÉCNICA",
      methodSub:"Primero la persona. La técnica viene al final.",
      start:"Hablar con Coach Freddie",coachTitle:"Una conversación, no una lista",
      coachSub:"Cuéntale a Coach Freddie qué situación tienes en mente. Una situación a la vez.",
      gameTitle:"Lee. Anticipa. Decide.",gameSub:"Tu posición, el tiempo, tus habilidades y la posición del rival determinan la decisión.",
      situation:"¿Cuál es tu intención de juego?",attack:"Atacar",construct:"Construir",neutralize:"Neutralizar",defend:"Defender",
      order:"El orden de la decisión",orderSub:"Leer al rival → anticipar → decidir → mover los pies → ejecutar el golpe.",
      zones:"Lee tu zona de contacto",red:"ROJO · El peso va hacia atrás",redDesc:"Usa altura y efecto pesado cruzado para ganar tiempo.",
      yellow:"AMARILLO · Avanzando",yellowDesc:"Reconoce la oportunidad y ataca con margen.",
      green:"VERDE · Equilibrado y encima de la pelota",greenDesc:"Toma el control o define cuando la pelota está en tu zona de golpeo.",
      matchup:"Explora un enfrentamiento",yourStyle:"Tu tendencia actual",oppStyle:"Tendencia del rival",
      counter:"Contraatacante",agg:"Agresivo de fondo",all:"Completo",sv:"Saque y volea",chip:"Corta y sube",discover:"Aún descubriéndolo",
      askMatch:"Preguntar a Coach Freddie sobre este duelo",pathways:"Caminos de desarrollo",
      progressTitle:"El progreso es un camino",progressSub:"Tus reflexiones y registros te ayudan a reconocer patrones con el tiempo.",
      mindCount:"Registros mentales",refCount:"Reflexiones",latest:"Última reflexión",none:"Tus reflexiones aparecerán aquí.",
      add:"Añadir una reflexión",reflectionPrompt:"¿Qué notaste o aprendiste?",saveReflection:"Guardar reflexión",
      log:"Registro reciente de desarrollo",selfReport:"Son tus propias reflexiones, no puntuaciones ni diagnósticos automáticos de IA.",
      profileTitle:"Tu juego. Tu camino.",profileSub:"Tu perfil refleja tu desarrollo; no es una etiqueta permanente.",
      name:"Nombre",level:"Nivel de juego",style:"Estilo de juego (autodescrito)",hand:"Mano de juego",goal:"Objetivo principal",focusLabel:"Enfoque actual de desarrollo",
      beginner:"Principiante",intermediate:"Intermedio",advanced:"Avanzado",competitive:"Competitivo",
      right:"Diestro",left:"Zurdo",saveProfile:"Guardar perfil",saved:"Guardado",
      language:"Idioma / Language",practice:"Estándar para completar una práctica",
      practiceSub:"Cada plan debe incluir objetivo, organización, alimentación, movimiento, repeticiones, intención táctica, progresión, criterio de éxito y reflexión.",
      today:"Hoy",empty:"Elige cómo te sientes para guardar tu registro.",styleNote:"Los estilos son tendencias, no identidades fijas. Tu juego puede evolucionar.",
      homeLine:"Una situación a la vez. Un paso adelante.",oppUnknown:"Aún por descubrir"
    }
  };
  const t = () => copy[language] || copy.en;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const styleName = v => ({counter:t().counter,agg:t().agg,all:t().all,sv:t().sv,chip:t().chip,discover:t().discover}[v] || t().discover);
  const persist = () => { profile.language=language; localStorage.setItem(KEY, JSON.stringify(profile)); };
  const styles = ["counter","agg","all","sv","chip","discover"];
  const labels = () => styles.map(v=>'<option value="'+v+'">'+styleName(v)+'</option>').join("");
  const root = document.createElement("div");
  root.id = "cf-workspace";
  root.style.display = "none";
  root.innerHTML = '<div id="cf-screen"></div><nav id="cf-nav"></nav>';
  document.body.appendChild(root);
  const style = document.createElement("style");
  style.textContent = `
  #cf-workspace{font-family:Inter,system-ui,-apple-system,sans-serif;color:#1a2e1a}
  #cf-screen{position:fixed;inset:0 0 74px 0;z-index:100000;background:#ffffff;overflow:auto;padding:clamp(20px,4vw,48px);box-sizing:border-box}
  #cf-nav{position:fixed;z-index:100001;left:0;right:0;bottom:0;height:74px;background:#f7f9f7;border-top:1px solid #e2e8e2;display:flex;justify-content:center;gap:clamp(4px,2vw,22px);padding:8px 10px;box-sizing:border-box}
  .cf-tab{border:0;background:transparent;color:#4a6b4a;min-width:58px;flex:1;max-width:150px;border-radius:12px;font-size:12px;font-weight:650;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer}
  .cf-tab span:first-child{font-size:19px}.cf-tab.active{background:#e8f5ed;color:#1a6b3a}
  .cf-wrap{max-width:1040px;margin:0 auto;padding-bottom:28px}.cf-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:34px}
  .cf-brand{font-size:12px;letter-spacing:.16em;color:#1a6b3a;font-weight:800}.cf-lang{display:flex;gap:5px}
  .cf-lang button,.cf-btn,.cf-choice{border:1px solid #c6e8d0;background:#142820;color:#1a2e1a;border-radius:12px;padding:10px 14px;font-weight:650;cursor:pointer}
  .cf-lang button.active,.cf-btn.primary{background:#1a6b3a;color:#ffffff;border-color:#1a6b3a}
  .cf-kicker{font-size:11px;letter-spacing:.16em;color:#8aaa8a;font-weight:800;text-transform:uppercase}
  .cf-title{font-size:clamp(34px,6vw,64px);line-height:1.02;letter-spacing:-.04em;margin:12px 0 14px;white-space:pre-line}
  .cf-sub{font-size:16px;line-height:1.6;color:#4a6b4a;max-width:640px}
  .cf-card{background:#ffffff;border:1px solid #e2e8e2;border-radius:20px;padding:22px;margin:18px 0}
  .cf-card h3{font-size:18px;margin:0 0 10px}.cf-muted{color:#4a6b4a;font-size:13px;line-height:1.55}
  .cf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;margin-top:20px}
  .cf-options{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}
  .cf-choice.selected{border-color:#1a6b3a;background:#e8f5ed;color:#1a6b3a}
  .cf-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}.cf-field{display:flex;flex-direction:column;gap:7px;margin:12px 0}
  .cf-field label{font-size:11px;letter-spacing:.1em;color:#8aaa8a;text-transform:uppercase;font-weight:750}
  .cf-field input,.cf-field select,.cf-field textarea{width:100%;box-sizing:border-box;border:1px solid #c6e8d0;border-radius:10px;background:#f7f9f7;color:#1a2e1a;padding:12px;font:inherit}
  .cf-field textarea{min-height:94px;resize:vertical}.cf-stat{font-size:30px;font-weight:800;color:#1a6b3a}
  .cf-zone{border-radius:14px;padding:16px;background:#f0f4f0;margin:10px 0}.cf-zone b{display:block;margin-bottom:6px}
  .cf-path{border-left:4px solid #1a6b3a;padding:8px 12px;background:#142820;border-radius:0 12px 12px 0;margin:9px 0}
  .cf-foot{font-size:11px;color:#8aaa8a;margin-top:24px}
  @media(max-width:620px){#cf-screen{padding:18px 16px}.cf-row{grid-template-columns:1fr}.cf-card{padding:17px}.cf-title{font-size:38px}}
  .cf-nav-lang{display:flex;align-items:center;gap:4px;margin-left:8px}
  .cf-nav-lang button{border:1px solid #c6e8d0;background:transparent;color:#4a6b4a;border-radius:8px;padding:6px 7px;font-size:11px;font-weight:700}
  #cf-screen{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
  @media(max-width:700px){
    #cf-screen{inset:0 0 calc(66px + env(safe-area-inset-bottom)) 0;padding:16px 14px 24px}
    #cf-nav{height:calc(66px + env(safe-area-inset-bottom));padding:5px 5px calc(5px + env(safe-area-inset-bottom));gap:2px;justify-content:space-around}
    .cf-tab{min-width:0;max-width:none;padding:5px 2px;font-size:10px;gap:3px;border-radius:9px}
    .cf-tab span:first-child{font-size:18px;line-height:1}
    .cf-nav-lang{display:none}
    .cf-top{margin-bottom:22px;align-items:flex-start}
    .cf-brand{font-size:10px;letter-spacing:.1em;max-width:68%;line-height:1.4}
    .cf-lang button{padding:7px 9px;font-size:11px}
    .cf-title{font-size:clamp(31px,9vw,40px);line-height:1.06;overflow-wrap:anywhere}
    .cf-sub{font-size:14px;line-height:1.5}
    .cf-grid{grid-template-columns:minmax(0,1fr);gap:10px;margin-top:14px}
    .cf-card{padding:16px;margin:12px 0;border-radius:16px;min-width:0}
    .cf-options{gap:7px}
    .cf-choice,.cf-btn{min-height:44px;padding:10px 12px;font-size:13px}
    .cf-row{grid-template-columns:minmax(0,1fr);gap:4px}
    .cf-field{min-width:0}
    .cf-field input,.cf-field select,.cf-field textarea{font-size:16px;min-height:46px}
    .cf-stat{font-size:27px}
    .cf-foot{line-height:1.5}
    #app-screen{grid-template-columns:minmax(0,1fr)!important;width:100vw;height:100dvh;min-width:0}
    #app-screen>.sidebar,.sidebar{display:none!important}
    #app-screen>.main,.main{width:100%;min-width:0;height:100dvh;max-width:100vw}
    .chat-hdr{padding:10px 14px}
    .limit-banner{margin:0 10px 8px;flex-wrap:wrap}
    .messages,.chat-messages{min-width:0;width:100%;padding-left:12px!important;padding-right:12px!important}
    .msg-row{max-width:100%;min-width:0}
    .bubble{max-width:min(88%,34rem);overflow-wrap:anywhere;white-space:pre-wrap}
    .composer,.chat-input-wrap{padding-left:10px!important;padding-right:10px!important}
    #msg-ta{font-size:16px;min-width:0}
  }
  @media(min-width:701px) and (max-width:900px){#cf-screen{padding:24px}}
  @media(prefers-reduced-motion:reduce){#cf-workspace *{scroll-behavior:auto!important;animation:none!important;transition:none!important}}
  `;

  /* Coach Freddie dark green visual system — styling only */
  style.textContent += `
    #cf-workspace{color:#edf6ef;background:#080d0a}
    #cf-screen{background:#080d0a;color:#edf6ef}
    #cf-nav{background:#0d1510;border-top-color:#24372a}
    .cf-tab{color:#b3c9b8}
    .cf-tab.active{background:#14291b;color:#65df83}
    .cf-brand,.cf-stat{color:#65df83}
    .cf-kicker,.cf-field label,.cf-foot{color:#8ca895}
    .cf-sub,.cf-muted{color:#b3c9b8}
    .cf-card{background:#111c15;border-color:#293d2e;color:#edf6ef}
    .cf-card h3{color:#f0f8f2}
    .cf-lang button,.cf-btn,.cf-choice{
      background:#142019;color:#d6e6da;border-color:#34513c
    }
    .cf-lang button.active,.cf-btn.primary,.cf-choice.selected{
      background:#1d7e3a;color:#f5fff7;border-color:#35c85a
    }
    .cf-lang button:hover,.cf-btn:hover,.cf-choice:hover{
      background:#183321;border-color:#48e06c;color:#f0fff3
    }
    .cf-field input,.cf-field select,.cf-field textarea{
      background:#09110c;color:#edf6ef;border-color:#34513c
    }
    .cf-field input::placeholder,.cf-field textarea::placeholder{color:#819a87}
    .cf-field input:focus,.cf-field select:focus,.cf-field textarea:focus{
      outline:2px solid rgba(72,224,108,.25);border-color:#48e06c
    }
    .cf-zone{background:#14291b;color:#e0f5e5}
    .cf-path{background:#14291b;color:#e0f5e5;border-left-color:#35c85a}
    .cf-nav-lang button{color:#b3c9b8;border-color:#34513c}
    @media(max-width:700px){
      #cf-screen{background:#080d0a}
      #cf-nav{background:#0d1510}
    }
  `;
  document.head.appendChild(style);
  function nav(){
    const names=[["home","⌂",t().home],["coach","◉",t().coach],["game","⌖",t().game],["progress","↗",t().progress],["profile","◎",t().profile]];
    document.getElementById("cf-nav").innerHTML=names.map(([id,ico,name])=>'<button class="cf-tab '+(active===id?'active':'')+'" data-tab="'+id+'"><span>'+ico+'</span><span>'+name+'</span></button>').join("");
    document.querySelectorAll(".cf-tab").forEach(b=>b.addEventListener("click",()=>go(b.dataset.tab)));
    const langBox=document.createElement("div");langBox.className="cf-nav-lang";langBox.innerHTML='<button data-nav-lang="en">EN</button><button data-nav-lang="es">ES</button>';document.getElementById("cf-nav").appendChild(langBox);
    langBox.addEventListener("click",e=>{const b=e.target.closest("[data-nav-lang]");if(!b)return;language=b.dataset.navLang;profile.language=language;persist();render();translateLegacy();});
  }
  function top(){return '<div class="cf-top"><div class="cf-brand">COACH FREDDIE · '+(language==="es"?"SISTEMA DE INTELIGENCIA DE TENIS":"TENNIS INTELLIGENCE SYSTEM")+'</div><div class="cf-lang"><button data-lang="en" class="'+(language==="en"?"active":"")+'">EN</button><button data-lang="es" class="'+(language==="es"?"active":"")+'">ES</button></div></div>';}
  function screenHome(){
    const checkins=read(CHECK,[]);
    return '<div class="cf-wrap">'+top()+'<div class="cf-kicker">'+t().eyebrow+'</div><h1 class="cf-title">'+esc(t().hero)+'</h1><p class="cf-sub">'+t().sub+'</p><p class="cf-muted">'+t().homeLine+'</p>'+
    '<div class="cf-grid"><section class="cf-card"><div class="cf-kicker">'+t().mind+'</div><h3>'+t().feel+'</h3><div class="cf-options">'+t().feelings.map((v,i)=>'<button class="cf-choice '+(feeling===String(i)?'selected':'')+'" data-feel="'+i+'">'+v+'</button>').join("")+'</div><button class="cf-btn primary" id="cf-save-feel">'+t().saveFeel+'</button></section>'+
    '<section class="cf-card"><div class="cf-kicker">'+t().focus+'</div><h3>'+esc(profile.focus||"Make better decisions under pressure")+'</h3><p class="cf-muted">'+t().methodSub+'</p><div class="cf-kicker" style="margin-top:20px">'+t().method+'</div></section></div>'+
    '<section class="cf-card"><div class="cf-kicker">'+t().coachTitle+'</div><h3>'+t().coachSub+'</h3><button class="cf-btn primary" id="cf-to-coach">'+t().start+' ↗</button></section>'+
    '<div class="cf-foot">'+t().practice+' · '+t().practiceSub+'</div></div>';
  }
  function screenCoach(){
    return '<div class="cf-wrap">'+top()+'<div class="cf-kicker">COACH FREDDIE</div><h1 class="cf-title">'+t().coachTitle+'</h1><p class="cf-sub">'+t().coachSub+'</p><section class="cf-card"><h3>'+ (language==="es"?"Comienza con lo que estás viviendo.":"Start with what you are experiencing.") +'</h3><p class="cf-muted">'+(language==="es"?"Coach Freddie escuchará primero y hará una pregunta a la vez.":"Coach Freddie listens first and asks one question at a time.")+'</p><button class="cf-btn primary" id="cf-open-chat">'+t().start+' ↗</button></section></div>';
  }
  function screenGame(){
    const opts=[["attack",t().attack],["construct",t().construct],["neutralize",t().neutralize],["defend",t().defend]];
    return '<div class="cf-wrap">'+top()+'<div class="cf-kicker">READ · ANTICIPATE · DECIDE</div><h1 class="cf-title">'+t().gameTitle+'</h1><p class="cf-sub">'+t().gameSub+'</p><section class="cf-card"><h3>'+t().situation+'</h3><div class="cf-options">'+opts.map(([v,l])=>'<button class="cf-choice '+(intention===v?'selected':'')+'" data-intent="'+v+'">'+l+'</button>').join("")+'</div><p class="cf-muted">'+t().orderSub+'</p></section><div class="cf-grid"><section class="cf-card"><h3>'+t().zones+'</h3><div class="cf-zone"><b>'+t().red+'</b><span class="cf-muted">'+t().redDesc+'</span></div><div class="cf-zone"><b>'+t().yellow+'</b><span class="cf-muted">'+t().yellowDesc+'</span></div><div class="cf-zone"><b>'+t().green+'</b><span class="cf-muted">'+t().greenDesc+'</span></div></section><section class="cf-card"><h3>'+t().matchup+'</h3><div class="cf-field"><label>'+t().yourStyle+'</label><select id="cf-style">'+labels()+'</select></div><div class="cf-field"><label>'+t().oppStyle+'</label><select id="cf-opponent">'+labels()+'</select></div><button class="cf-btn primary" id="cf-match">'+t().askMatch+'</button></section></div><section class="cf-card"><h3>'+t().pathways+'</h3><div class="cf-path">RED · '+t().counter+'</div><div class="cf-path" style="border-color:#e9c34b">YELLOW · '+t().agg+'</div><div class="cf-path" style="border-color:#68c7a2">GREEN · '+t().all+'</div><p class="cf-muted">'+t().styleNote+'</p></section></div>';
  }
  function screenProgress(){
    const c=read(CHECK,[]), r=read(REF,[]);
    const latest=r[0];
    return '<div class="cf-wrap">'+top()+'<div class="cf-kicker">YOUR DEVELOPMENT</div><h1 class="cf-title">'+t().progressTitle+'</h1><p class="cf-sub">'+t().progressSub+'</p><div class="cf-grid"><section class="cf-card"><div class="cf-kicker">'+t().mindCount+'</div><div class="cf-stat">'+c.length+'</div></section><section class="cf-card"><div class="cf-kicker">'+t().refCount+'</div><div class="cf-stat">'+r.length+'</div></section></div><section class="cf-card"><div class="cf-kicker">'+t().latest+'</div><p>'+esc(latest?.text||t().none)+'</p></section><section class="cf-card"><h3>'+t().add+'</h3><div class="cf-field"><label>'+t().reflectionPrompt+'</label><textarea id="cf-reflection"></textarea></div><button class="cf-btn primary" id="cf-save-ref">'+t().saveReflection+'</button></section><section class="cf-card"><h3>'+t().log+'</h3>'+r.slice(0,8).map(x=>'<div class="cf-path"><b>'+esc(new Date(x.at).toLocaleDateString(language==="es"?"es-US":"en-US"))+'</b><p class="cf-muted">'+esc(x.text)+'</p></div>').join("")+'<p class="cf-muted">'+t().selfReport+'</p></section></div>';
  }
  function screenProfile(){
    return '<div class="cf-wrap">'+top()+'<div class="cf-kicker">PLAYER IDENTITY</div><h1 class="cf-title">'+t().profileTitle+'</h1><p class="cf-sub">'+t().profileSub+'</p><section class="cf-card"><div class="cf-row"><div class="cf-field"><label>'+t().name+'</label><input id="cf-name" value="'+esc(profile.name||"")+'"></div><div class="cf-field"><label>'+t().level+'</label><select id="cf-level"><option value="beginner">'+t().beginner+'</option><option value="intermediate">'+t().intermediate+'</option><option value="advanced">'+t().advanced+'</option><option value="competitive">'+t().competitive+'</option></select></div></div><div class="cf-row"><div class="cf-field"><label>'+t().style+'</label><select id="cf-profile-style">'+labels()+'</select></div><div class="cf-field"><label>'+t().hand+'</label><select id="cf-hand"><option value="right">'+t().right+'</option><option value="left">'+t().left+'</option></select></div></div><div class="cf-field"><label>'+t().goal+'</label><input id="cf-goal" value="'+esc(profile.goal||"")+'"></div><div class="cf-field"><label>'+t().focusLabel+'</label><textarea id="cf-focus">'+esc(profile.focus||"")+'</textarea></div><button class="cf-btn primary" id="cf-save-profile">'+t().saveProfile+'</button></section><p class="cf-muted">'+t().styleNote+'</p></div>';
  }
  function bind(){
    document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>{language=b.dataset.lang;profile.language=language;persist();render();translateLegacy();translateLegacy();}));
    document.querySelectorAll("[data-feel]").forEach(b=>b.addEventListener("click",()=>{feeling=b.dataset.feel;render();}));
    const sf=document.getElementById("cf-save-feel"); if(sf)sf.onclick=()=>{if(feeling===""){alert(t().empty);return;}const a=read(CHECK,[]);a.unshift({feeling:t().feelings[Number(feeling)],at:Date.now()});localStorage.setItem(CHECK,JSON.stringify(a));alert(t().saved);render();};
    const tc=document.getElementById("cf-to-coach");if(tc)tc.onclick=()=>go("coach");
    const oc=document.getElementById("cf-open-chat");if(oc)oc.onclick=()=>go("coach");
    document.querySelectorAll("[data-intent]").forEach(b=>b.onclick=()=>{intention=b.dataset.intent;render();});
    const st=document.getElementById("cf-style");if(st){st.value=profile.style||"discover";st.onchange=()=>{profile.style=st.value;persist();};}
    const op=document.getElementById("cf-opponent");if(op){op.value=opponent;op.onchange=()=>opponent=op.value;}
    const mt=document.getElementById("cf-match");if(mt)mt.onclick=()=>askCoach((language==="es"?"Ayúdame a preparar este enfrentamiento. Mi tendencia: ":"Help me prepare for this matchup. My tendency: ")+styleName(profile.style||"discover")+". "+(language==="es"?"Tendencia del rival: ":"Opponent tendency: ")+styleName(opponent)+". "+(language==="es"?"Mi intención táctica: ":"My tactical intention: ")+t()[intention]+". Considera mi nivel y mano de juego.");
    const sr=document.getElementById("cf-save-ref");if(sr)sr.onclick=()=>{const v=document.getElementById("cf-reflection").value.trim();if(!v)return;const a=read(REF,[]);a.unshift({text:v,at:Date.now()});localStorage.setItem(REF,JSON.stringify(a));render();};
    const sp=document.getElementById("cf-save-profile");if(sp)sp.onclick=()=>{profile.name=document.getElementById("cf-name").value.trim();profile.level=document.getElementById("cf-level").value;profile.style=document.getElementById("cf-profile-style").value;profile.handedness=document.getElementById("cf-hand").value;profile.goal=document.getElementById("cf-goal").value.trim();profile.focus=document.getElementById("cf-focus").value.trim();persist();alert(t().saved);};
    const lv=document.getElementById("cf-level");if(lv)lv.value=profile.level||"intermediate";
    const ps=document.getElementById("cf-profile-style");if(ps)ps.value=profile.style||"discover";
    const h=document.getElementById("cf-hand");if(h)h.value=profile.handedness||"right";
  }
  function isPremiumSafe(){try{return localStorage.getItem("ace_premium")==="true";}catch(_){return false;}}
  function setMarkupIfChanged(el, html) {
    if (!el) return;
    const template = document.createElement("template");
    template.innerHTML = html;
    const canonical = template.innerHTML;
    if (el.innerHTML !== canonical) el.innerHTML = canonical;
  }
  function translateLegacy(){
    const es={"My Coaching Profile":"Mi perfil de juego","Quick Topics":"Temas rápidos","Serve technique":"Técnica de saque","Topspin forehand":"Derecha con efecto","Backhand":"Revés","Volleys & net":"Voleas y juego en la red","Footwork drills":"Ejercicios de desplazamiento","Match strategy":"Estrategia de partido","Mental game":"Juego mental","New Session":"Nueva sesión","My Sessions":"Mis sesiones","Ask about your game...":"Pregunta sobre tu juego...","Listening":"Escuchando","Tennis Intelligence System":"Sistema de Inteligencia de Tenis","READ · ANTICIPATE · DECIDE":"LEE · ANTICIPA · DECIDE","YOUR DEVELOPMENT":"TU DESARROLLO","PLAYER IDENTITY":"IDENTIDAD DEL JUGADOR","Go Pro":"Hazte Pro","Daily limit reached.":"Límite diario alcanzado.","Upgrade →":"Mejorar plan →","READY TO WORK?":"¿LISTO PARA TRABAJAR?","Sign out":"Cerrar sesión","Loading...":"Cargando..."};
    const en=Object.fromEntries(Object.entries(es).map(([k,v])=>[v,k]));
    const dict=language==="es"?es:en;
    document.querySelectorAll("#app-screen *, #cf-screen *").forEach(el=>{
      if(el.closest("#messages")) return; // Preserve all player inputs and coaching replies.
      if(el.children.length===0){const v=(el.textContent||"").trim();if(dict[v]&&el.textContent!==dict[v])el.textContent=dict[v];}
      ["placeholder","title","aria-label"].forEach(attr=>{if(el.hasAttribute(attr)){const v=el.getAttribute(attr);if(dict[v]&&v!==dict[v])el.setAttribute(attr,dict[v]);}});
    });
    const ta=document.getElementById("msg-ta"),p=language==="es"?"Pregunta sobre tu juego...":"Ask about your game...";
    if(ta&&ta.placeholder!==p)ta.placeholder=p;
    const coachSub=document.querySelector(".coach-s");if(coachSub){const n=Array.from(coachSub.childNodes).find(x=>x.nodeType===3);const v=language==="es"?"Sistema de Inteligencia de Tenis":"Tennis Intelligence System";if(n&&n.textContent.trim()!==v)n.textContent=" "+v;}
    const welcome=document.querySelector(".welcome-sub");if(welcome){const v=language==="es"?"Pregúntame lo que quieras o adjunta una foto para analizar tu técnica. Gratis: 10 análisis al día.":"Ask me anything, or attach a photo for technique analysis. Free: 10 analyses/day.";if(welcome.textContent!==v)welcome.textContent=v;}
    const wt=document.querySelector(".welcome-title");if(wt){const v=language==="es"?"¿LISTO PARA TRABAJAR?":"READY TO WORK?";if(wt.textContent!==v)wt.textContent=v;}
    const up=document.getElementById("upgrade-hdr-btn");if(up){const v=language==="es"?"⭐ Hazte Pro":"⭐ Go Pro";if(up.textContent!==v)up.textContent=v;}
    const hint=document.getElementById("input-hint");if(hint&&!isPremiumSafe()){const v=language==="es"?"Presiona Enter para enviar · 10 análisis gratis al día · <span style='color:var(--gold2);cursor:pointer' onclick='showPaywall()'>Acceso ilimitado →</span>":"Enter to send · Free: 10 analyses/day · <span style='color:var(--gold2);cursor:pointer' onclick='showPaywall()'>Go unlimited →</span>";setMarkupIfChanged(hint,v);}
    translateAuth();
  }
  function translateAuth(){
    const card=document.querySelector("#auth-screen .auth-card");if(!card)return;
    let picker=document.getElementById("cf-auth-language");
    if(!picker){picker=document.createElement("div");picker.id="cf-auth-language";picker.style.cssText="display:flex;justify-content:flex-end;gap:6px;margin:0 0 14px";
      picker.innerHTML='<button type="button" data-auth-lang="en">EN</button><button type="button" data-auth-lang="es">ES</button>';
      const portrait=card.querySelector(".auth-portrait");if(portrait)portrait.insertAdjacentElement("afterend",picker);else card.prepend(picker);
      picker.addEventListener("click",e=>{const b=e.target.closest("[data-auth-lang]");if(!b)return;language=b.dataset.authLang;profile.language=language;persist();translateAuth();translateLegacy();});
    }
    picker.querySelectorAll("button").forEach(b=>{const on=b.dataset.authLang===language;b.style.background=on?"#1d7e3a":"#142019";b.style.color="#f5fff7";b.style.border="1px solid #34513c";});
    const es=language==="es";
    const set=(sel,value)=>{const el=document.querySelector(sel);if(el&&el.textContent!==value)el.textContent=value;};
    set(".auth-tagline",es?"Sistema de Inteligencia de Tenis":"Tennis Intelligence System");
    const mode=document.getElementById("auth-mode"),signup=!mode||mode.dataset.mode!=="signin";
    set("#auth-title",es?(signup?"Crear cuenta":"Bienvenido de nuevo"):(signup?"Create Account":"Welcome Back"));
    const google=document.querySelector(".google-btn");
    if(google){const label=es?"Continuar con Google":"Continue with Google";const node=Array.from(google.childNodes).find(n=>n.nodeType===3);if(node&&node.textContent.trim()!==label)node.textContent=label;if(!node)google.appendChild(document.createTextNode(label));}
    const email=document.getElementById("auth-email"),pass=document.getElementById("auth-pass");
    if(email){const v=es?"Correo electrónico":"Email address";if(email.placeholder!==v)email.placeholder=v;}
    if(pass){const v=es?"Contraseña":"Password";if(pass.placeholder!==v)pass.placeholder=v;}
    set("#auth-submit",es?(signup?"Crear cuenta":"Iniciar sesión"):(signup?"Create Account":"Sign In"));
    const err=document.getElementById("auth-err");if(err&&err.textContent.trim()){const errors={"Invalid email address.":"La dirección de correo no es válida.","Password is too weak.":"La contraseña es demasiado débil.","Email already in use.":"Este correo ya está registrado.","Invalid login credentials.":"Correo o contraseña incorrectos."};const msg=err.textContent.trim();if(es&&errors[msg]&&err.textContent!==errors[msg])err.textContent=errors[msg];}
    const toggle=document.getElementById("auth-toggle-text");
    if(toggle){const html=es?(signup?'¿Ya tienes una cuenta? <span onclick="toggleAuthMode()">Iniciar sesión</span>':'¿No tienes una cuenta? <span onclick="toggleAuthMode()">Regístrate</span>'):(signup?'Already have an account? <span onclick="toggleAuthMode()">Sign in</span>':'Don\'t have an account? <span onclick="toggleAuthMode()">Sign up</span>');setMarkupIfChanged(toggle,html);}
  }
  function askCoach(message){
    go("coach");
    setTimeout(()=>{const ta=document.getElementById("msg-ta");if(ta){ta.value=message;ta.dispatchEvent(new Event("input",{bubbles:true}));if(typeof window.send==="function")window.send();}},350);
  }
  function go(id){active=id;const screen=document.getElementById("cf-screen");const navEl=document.getElementById("cf-nav");if(navEl)navEl.style.display=id==="coach"?"none":"flex";if(id==="coach"){screen.style.display="none";document.getElementById("app-screen").style.display="grid";translateLegacy();}else{document.getElementById("app-screen").style.display="grid";screen.style.display="block";renderContent();translateLegacy();}nav();if(navEl)navEl.style.display=id==="coach"?"none":"flex";}
  function renderContent(){const screen=document.getElementById("cf-screen");screen.innerHTML=active==="home"?screenHome():active==="game"?screenGame():active==="progress"?screenProgress():screenProfile();bind();}
  function render(){nav();const navEl=document.getElementById("cf-nav");if(navEl)navEl.style.display=active==="coach"?"none":"flex";if(active==="coach"){document.getElementById("cf-screen").style.display="none";}else{document.getElementById("cf-screen").style.display="block";renderContent();}}
  nav();renderContent();
  translateAuth();
  // Keep workspace visible after Firebase finishes showing the authenticated app.
  const auth=document.getElementById("auth-screen");
  // Batch UI-label translations outside the MutationObserver microtask queue.
  // Disconnect while applying our own writes so they cannot create a feedback loop.
  const observeLabels = (target, translate, shouldRun = () => true) => {
    if (!target) return;
    const options = {subtree:true,childList:true,characterData:true};
    let pending = false;
    const observer = new MutationObserver(records => {
      if (pending || !shouldRun(records)) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        observer.disconnect();
        try { translate(); } finally { observer.observe(target, options); }
      });
    });
    observer.observe(target, options);
  };
  if (auth) {
    const observer = new MutationObserver(() => {
      if (auth.style.display === "none" || getComputedStyle(auth).display === "none") {
        root.style.display = "block";
        document.getElementById("app-screen").style.display = "grid";
        if (active !== "coach") document.getElementById("cf-screen").style.display = "block";
      } else translateAuth();
    });
    observer.observe(auth,{attributes:true,attributeFilter:["style","class"]});
    observeLabels(auth.querySelector(".auth-card"), translateAuth, () => auth.style.display !== "none");
  }
  const legacy = document.getElementById("app-screen");
  observeLabels(legacy, translateLegacy, records => active === "coach" && records.some(record => {
    const el = record.target.nodeType === 1 ? record.target : record.target.parentElement;
    return !el?.closest("#messages");
  }));
  window.coachFreddieWorkspace={go,profile,setLanguage:(v)=>{language=v==="es"?"es":"en";profile.language=language;persist();render();translateLegacy();}};
})();