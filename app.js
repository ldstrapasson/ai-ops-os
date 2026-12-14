(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)};
var NS="http://www.w3.org/2000/svg";
var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var params=new URLSearchParams(location.search);
function el(tag,attrs,parent,text){var e=document.createElementNS(NS,tag);for(var k in attrs)e.setAttribute(k,attrs[k]);if(text!=null)e.textContent=text;if(parent)parent.appendChild(e);return e}
function h(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* ---------- hero count-up ---------- */
if(!reduce&&!params.has("static")){
  document.querySelectorAll("[data-count]").forEach(function(b){
    var end=+b.dataset.count,pre=b.dataset.prefix||"",suf=b.dataset.suffix||"",t0=null;
    function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/900),v=Math.round(end*(1-Math.pow(1-p,3)));b.textContent=pre+v.toLocaleString("en-US")+suf;if(p<1)requestAnimationFrame(f)}
    requestAnimationFrame(f);
  });
}

/* ---------- architecture ---------- */
var T1="Outbound messages, credentials, payments, first-time publishing, resuming after a platform warning";
var GROUPS=[
 {id:"tal",name:"Talent matching",seats:[
  {n:"ATS Dig",s:"active",owns:"Sourcing from employer job-board APIs, rule triage, packaging, submit, audit trail",not:"Messaging people",t2:"Skip, park or apply under written fit rules; retry or park on form errors",kpi:"Share of openings decided with no human time (91%)",to:"GTM Connections (each new submission), orchestrator (parked items)"},
  {n:"Hiring Signals",s:"active",owns:"Careers-page and public-board digests for target roles",not:"Submitting",t2:"Which roles enter the queue",kpi:"Matching roles added to the queue per digest",to:"ATS Dig queue; outreach lane (companies hiring for the function)"},
  {n:"Interview Prep",s:"demand",owns:"Prep notes from the job description and real proof points",not:"Scheduling",t2:"Structure and emphasis of the prep",kpi:"Prep ready before each interview",to:"Operator"}]},
 {id:"sal",name:"Outreach & sales",seats:[
  {n:"ICP Hunter",s:"reduced",owns:"Prospect scoring against the ICP, research, outbound email drafts",not:"LinkedIn sending",t2:"Scoring and research",kpi:"Reply rate on approved messages (shut down under 3%)",to:"Sales (replies), orchestrator (drafts awaiting yes)"},
  {n:"Sales",s:"paused",owns:"Live conversations and next-step drafts",not:"Cold outreach",t2:"Drafting next steps",kpi:"Calls and proposals from live conversations",to:"Orchestrator"},
  {n:"Market",s:"paused",owns:"Market and competitor research feeding the product gate",not:"Building",t2:"Research scope",kpi:"Opportunities passed to the product gate",to:"Orchestrator → operator → Tech Build"},
  {n:"Email Demand",s:"paused",owns:"Merged into ICP Hunter",not:"n/a",t2:"n/a",kpi:"n/a",to:"ICP Hunter"}]},
 {id:"mkt",name:"Content & marketing",seats:[
  {n:"LI Funnel",s:"active",owns:"First-touch comments on relevant posts, at human pace, within approved rules",not:"One-to-one messages",t2:"Which posts qualify; wording inside approved rules",kpi:"Valid first touches versus a daily target",to:"LI Pipeline (warm threads)"},
  {n:"Marketing",s:"paused",owns:"Content strategy and lessons",not:"Scheduling",t2:"Topic plan",kpi:"Buyer share of audience",to:"Buffer Ops"},
  {n:"Buffer Ops",s:"active",owns:"Scheduling already-approved posts",not:"Writing posts",t2:"Slot selection inside the cap",kpi:"Approved posts scheduled on time",to:"Orchestrator"}]},
 {id:"pip",name:"Pipeline & account ops",seats:[
  {n:"GTM Connections",s:"active",owns:"Warm-intro drafts per opportunity, backed by a company research file",not:"Sending",t2:"Who to ask and the draft",kpi:"Intros drafted the same day as the opportunity",to:"Orchestrator approval batch → LI Pipeline or email"},
  {n:"LI Pipeline",s:"active",owns:"The only seat allowed to send on the platform (approved messages only)",not:"Drafting new outreach",t2:"Timing inside the daily budget",kpi:"Approved messages delivered; inbound replies triaged",to:"Orchestrator"},
  {n:"Ops Delivery",s:"paused",owns:"Client delivery templates",not:"Selling",t2:"Template upkeep",kpi:"Restarts on first signed client",to:"Operator"}]},
 {id:"ver",name:"Build & verification",seats:[
  {n:"Tech Build",s:"demand",owns:"Building approved tools; the stable CLI, tests and the 53-check harness",not:"Choosing what to build (product gate)",t2:"Implementation details",kpi:"Harness and regression tests passing",to:"Orchestrator"},
  {n:"General Assistant",s:"demand",owns:"Personal admin asks",not:"Business lanes",t2:"Execution of the ask",kpi:"Asks closed",to:"Operator"},
  {n:"Media",s:"demand",owns:"Recording and streaming setup",not:"Business lanes",t2:"Configuration",kpi:"Sessions run without manual setup",to:"Operator"}]}
];
var ORCH={n:"Orchestrator",s:"active",owns:"Priorities, rules, approval batches, the daily scoreboard, waking specialists",not:"Day-to-day lane work",t2:"Routing, scheduling, which seat to wake",kpi:"Daily scoreboard complete; items awaiting yes and their age",to:"Every seat (only the orchestrator wakes agents)"};
var OPER={n:"Operator (human)",s:"active",owns:"Priorities and every irreversible decision",not:"Volume work",t2:"n/a",kpi:"Time per outcome falling",to:"Orchestrator",type1:"Approves exact text of every outbound message; decides by the number to scale or stop a lane"};
var svg=$("#archsvg"),detail=$("#seatdetail"),seatEls=[];
function showSeat(s,g,node){
  seatEls.forEach(function(x){x.classList.remove("on")});if(node)node.classList.add("on");
  var st=s.s==="active"?'<span class="pill ok">active</span>':s.s==="paused"?'<span class="pill pa">paused</span>':s.s==="reduced"?'<span class="pill pa">reduced</span>':'<span class="pill">on demand</span>';
  detail.innerHTML='<p class="eyebrow">'+esc(g||"Core")+'</p><h3>'+esc(s.n)+'</h3>'+st+
   '<dl><div><dt>Charter: owns</dt><dd>'+esc(s.owns)+'</dd></div><div><dt>Does not own</dt><dd>'+esc(s.not)+'</dd></div>'+
   '<div><dt>Decision rights</dt><dd><b>Type 1 (human):</b> '+esc(s.type1||T1)+'<br><b>Type 2 (seat):</b> '+esc(s.t2)+'</dd></div>'+
   '<div><dt>KPI on the daily scoreboard</dt><dd>'+esc(s.kpi)+'</dd></div><div><dt>Hands off to</dt><dd>'+esc(s.to)+'</dd></div></dl>';
}
function box(x,y,w,hh,title,sub,cls){var g=el("g",{"class":"node "+(cls||"")},svg);el("rect",{x:x,y:y,width:w,height:hh,rx:10},g);el("text",{x:x+w/2,y:y+(sub?hh/2-3:hh/2+4),"text-anchor":"middle"},g,title);if(sub)el("text",{x:x+w/2,y:y+hh/2+12,"text-anchor":"middle","class":"sub"},g,sub);return g}
function flow(d,b){return el("path",{d:d,"class":"flow"+(b?" b":"")},svg)}
(function draw(){
  var W=1000,colW=184,gap=10,x0=(W-(colW*5+gap*4))/2,gy=200,gh=250;
  // flows first (under nodes)
  flow("M500,66 L500,104");
  GROUPS.forEach(function(g,i){var cx=x0+i*(colW+gap)+colW/2;flow("M500,150 C500,175 "+cx+",170 "+cx+","+gy);flow("M"+cx+","+(gy+gh)+" L"+cx+",500",true)});
  var op=box(400,16,200,50,"Operator (human)","priorities + approvals","seat");
  var or=box(390,104,220,46,"Orchestrator agent","wakes seats · approval batches","seat");
  [[op,OPER,"Human"],[or,ORCH,"Core"]].forEach(function(a){wire(a[0],a[1],a[2])});
  GROUPS.forEach(function(g,i){
    var x=x0+i*(colW+gap),gg=el("g",{"class":"grp"},svg);el("rect",{x:x,y:gy,width:colW,height:gh,rx:12},gg);el("text",{x:x+10,y:gy+18},gg,g.name);
    g.seats.forEach(function(s,j){var n=box(x+10,gy+30+j*53,colW-20,44,s.n,s.s==="active"?"active":s.s==="demand"?"on demand":s.s,"seat"+(s.s!=="active"?" paused":""));wire(n,s,g.name)});
  });
  var st=[["Audit trail","append-only decisions"],["Queue board","items + owners + status"],["Run log","one line per run, fixed codes"]];
  st.forEach(function(a,i){box(130+i*260,500,220,56,a[0],a[1],"state")});
  el("text",{x:500,y:585,"text-anchor":"middle","class":"ax"},svg,"Shared state: plain CSV / Markdown, diffable and auditable");
  function wire(node,s,g){node.setAttribute("tabindex","0");node.setAttribute("role","button");node.setAttribute("aria-label",s.n+": show charter");seatEls.push(node);
    node.addEventListener("click",function(){showSeat(s,g,node)});node.addEventListener("mouseenter",function(){showSeat(s,g,node)});
    node.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();showSeat(s,g,node)}})}
  showSeat(GROUPS[0].seats[0],GROUPS[0].name,seatEls[2]);
  var sx=document.querySelector('.scrollx');if(sx&&sx.scrollWidth>sx.clientWidth)sx.scrollLeft=(sx.scrollWidth-sx.clientWidth)/2;
})();

/* ---------- replay ---------- */
var REC={company:"ExampleCo",role:"Head of Operations",source:"public ATS API",location:"Remote",status:"—",decision:"—"};
var STEPS=[
 {k:"Source",t:"Source from ATS APIs",b:"ATS Dig pulls open roles from thousands of employer job boards through public APIs, in parallel.",set:{status:"RAW"},log:[["t","09:14:02"],["","ATS Dig,harvest-session,"],["a","acted: "],["","dig=ok source=greenhouse:exampleco job=0000001 open=True"]]},
 {k:"Dedupe",t:"Dedupe",b:"Never apply twice: the never-requeue list matches by URL or job id, and the audit trail blocks the same URL. One application per employer per wave.",set:{status:"UNIQUE"},log:[["t","09:14:03"],["","dedupe: never_requeue=no_match audit_same_url=none same_company_in_wave=none → "],["a","UNIQUE"]]},
 {k:"Rules",t:"Coded eligibility rules",b:"Deterministic gates that must never be wrong: title allowlist, geography, remote or hybrid, work-authorization walls, agency, language, level, freshness.",set:{status:"CAND"},log:[["t","09:14:03"],["","triage: title=ok workplace=remote auth_wall=none agency=no level=senior posted=4d → "],["a","CAND"]]},
 {k:"LLM reads JD",t:"The LLM reads the full description",b:"Judgment is the model's job: it reads the whole job description, maps requirements to real proof points, and decides APPLY, SKIP or PARK.",set:{decision:"APPLY"},log:[["t","09:14:21"],["h","llm: "],["","jd_read lines=14 must_haves=5/5 mapped proof=real decision="],["a","APPLY"]]},
 {k:"Tailor ≥80%",t:"Tailored document with coverage ≥ 80%",b:"A document is tailored from a fact-locked master. A coverage check measures how many requirement lines it covers in the JD's own words. Below 80% it is flagged, never padded with invented text.",set:{status:"PACKAGED"},cov:86,log:[["t","09:15:02"],["","coverage: covered=12 partial=1 gap=1 score="],["a","86% ≥ 80 PASS"],[""," · pdf_overflow=ok pages=2"]]},
 {k:"Human gate",t:"Human approval gate",b:"Anything the code cannot decide (an unknown question, a login, a captcha) parks for the operator. Outbound messages always wait for an explicit yes. This record uses approved answers only, so it clears.",set:{status:"CLEARED"},log:[["t","09:15:04"],["w","gate: "],["","questions=answer_bank(7/7) login=none captcha=none outbound_msg=none → cleared under standing approval"]]},
 {k:"Submit",t:"Submit and log",b:"One browser session at a time, human pace, stop on any warning. The single audited writer appends the row (dry-run unless committed) and the run log gets one line.",set:{status:"SUBMITTED"},log:[["t","09:17:40"],["","log --status SUBMITTED --commit → 1 row (dedupe key ok)"],["","\n"],["t","09:17:40"],["","ATS Dig,submit,"],["a","acted: "],["","ExampleCo Head of Operations"]]},
 {k:"Outcome",t:"Outcome email classified back into the audit",b:"A read-only inbox search feeds a regex classifier. The email is matched to the latest earlier submission for the same employer; unmatched emails are listed, never guessed.",set:{status:"INTERVIEW"},log:[["t","+3d 11:02"],["","outcomes: class="],["a","interview"],[""," matched=ExampleCo/0000001 Δ=3d auto_reject_suspect=no → audit row INTERVIEW"]]}
];
var stepsOl=$("#steps"),logEl=$("#log"),cur=-1,timer=null;
STEPS.forEach(function(s,i){var li=h("li",null,(i+1)+". "+s.k);stepsOl.appendChild(li)});
function renderRec(r){var html="";[["Company","company"],["Role","role"],["Source","source"],["Location","location"],["Status","status"],["Decision","decision"]].forEach(function(p){html+='<div class="row"><span>'+p[0]+'</span><span>'+esc(r[p[1]])+'</span></div>'});$("#record").innerHTML=html}
function go(i){
  cur=Math.max(-1,Math.min(STEPS.length-1,i));var r=Object.assign({},REC),cov=0;logEl.innerHTML="";
  for(var k=0;k<=cur;k++){var s=STEPS[k];Object.assign(r,s.set);if(s.cov)cov=s.cov;var line=s.log.map(function(p){return p[0]?'<span class="'+p[0]+'">'+esc(p[1])+'</span>':esc(p[1])}).join("");logEl.innerHTML+=line.replace(/^(<span class="t">[^<]*<\/span>)/,"$1 ")+"\n"}
  [].forEach.call(stepsOl.children,function(li,k){li.className=k<cur?"done":k===cur?"cur":"";li.setAttribute("aria-current",k===cur?"step":"false")});
  $("#stepTitle").textContent=cur<0?"Ready: press Play or Next":(cur+1)+" / "+STEPS.length+" · "+STEPS[cur].t;
  $("#stepBody").textContent=cur<0?"One fictional record, ExampleCo · Head of Operations, will move through the eight steps of the lane.":STEPS[cur].b;
  renderRec(r);$("#cov").style.width=cov+"%";$("#covtxt").textContent=cov?cov+"% of requirement lines covered (target ≥ 80%)":"not computed yet";
  $("#back").disabled=cur<0;$("#next").disabled=cur>=STEPS.length-1;logEl.scrollTop=logEl.scrollHeight;
}
function stop(){clearInterval(timer);timer=null;$("#play").textContent="▶ Play"}
$("#next").onclick=function(){stop();go(cur+1)};$("#back").onclick=function(){stop();go(cur-1)};$("#reset").onclick=function(){stop();go(-1)};
$("#play").onclick=function(){if(timer){stop();return}if(cur>=STEPS.length-1)go(-1);$("#play").textContent="❚❚ Pause";go(cur+1);timer=setInterval(function(){if(cur>=STEPS.length-1){stop();return}go(cur+1)},reduce?2600:1800)};
go(params.has("replay")?(+params.get("replay")-1):-1);

/* ---------- guardrail scenarios ---------- */
function chips(id,list){$(id).innerHTML=list.map(function(c){return '<span class="chip '+c[0]+'">'+esc(c[1])+'</span>'}).join("")}
function typeLog(id,lines,cb){var e=$(id);e.innerHTML="";var i=0;(function n(){if(i>=lines.length){cb&&cb();return}e.innerHTML+=lines[i]+"\n";i++;setTimeout(n,reduce||params.has("scenario")?0:420)})()}
function aReset(){$("#scenA").classList.remove("on");chips("#aStatus",[["g","lock: held by ats_dig"],["g","budget: GO"],["g","stop files: none"]]);$("#aLog").innerHTML='<span class="t">idle · session healthy</span>';$("#aGo").disabled=false}
function aGo(){$("#aGo").disabled=true;$("#scenA").classList.add("on");
  typeLog("#aLog",['<span class="t">09:41:12</span> check-page: chrome text scanned (job cards excluded)','<span class="x">WARN_TEXT match:</span> "unusual activity" → exit 20 LI_WARNING_STOP','<span class="w">write</span> state/WARNING_STOP (reason, ts, url)','<span class="w">release</span> session lock owner=ats_dig','li-lock acquire --owner li_funnel → <span class="x">exit 14 STOP</span> (every owner refused)','ATS Dig,li_jobs_engine,<span class="x">blocked:</span> platform warning; resumes only after the operator reviews'],
  function(){chips("#aStatus",[["r","WARNING_STOP written"],["y","lock: released"],["r","all owners: exit 14"],["y","operator notified"]])})}
function bReset(){chips("#bStatus",[["g","answer bank loaded"],["g","form: 6/7 answered"]]);$("#bLog").innerHTML='<span class="t">idle · waiting at required question 7</span>';$("#bGo").disabled=false}
function bGo(){$("#bGo").disabled=true;
  typeLog("#bLog",['<span class="t">10:05:31</span> question 7: no match in approved answer bank','source facts: no proof point covers "partner programme"','policy: never invent an answer → <span class="w">PARK</span>','log --status <span class="w">PARKED_ESSAY</span> --notes "required 300-word essay, no source fact" --commit','queue: operator · reason code attached · other applications continue','ATS Dig,submit,<span class="w">held:</span> 1 parked, 0 guessed'],
  function(){chips("#bStatus",[["y","PARKED_ESSAY"],["g","nothing invented"],["g","pipeline continues"],["y","in operator queue"]])})}
$("#aGo").onclick=aGo;$("#aReset").onclick=aReset;$("#bGo").onclick=bGo;$("#bReset").onclick=bReset;aReset();bReset();
if(params.get("scenario")==="warning"||params.get("scenario")==="both")aGo();
if(params.get("scenario")==="park"||params.get("scenario")==="both")bGo();

/* ---------- framework template ---------- */
var FN={
 "Account management":{own:"Renewal-risk briefs and QBR prep for each account",not:"Sending anything to the client",wedge:"Hours of prep per QBR",t1:"Anything sent to a client; pricing; contract changes",t2:"Which accounts get a brief; research depth",kpi:"Briefs ready 48h before each QBR; prep hours per account",steps:[["pull","CRM + support tickets","APIs","account snapshot","missing data → PARK"],["draft","snapshot + notes","LLM","risk brief","coverage of open issues"],["review","brief","approval","approved brief","operator yes"]]},
 "Talent operations":{own:"Candidate screening shortlists with rationale against the intake rules",not:"Contacting candidates",wedge:"Screening minutes per requisition",t1:"Candidate contact; rejections; offers",t2:"Shortlist order; which profiles to read in full",kpi:"Share of applicants resolved by rules; shortlist turnaround",steps:[["source","ATS export","API","applicants","dedupe by profile id"],["screen","applicant + intake rules","rules + LLM","APPLY / SKIP / PARK","reason code required"],["shortlist","decisions","report","shortlist + rationale","recruiter yes"]]},
 "Sales":{own:"Call notes into CRM fields and follow-up drafts after every discovery call",not:"Sending follow-ups",wedge:"Documentation hours per rep per week",t1:"Every email to a prospect; discounts",t2:"Field mapping; draft structure",kpi:"Notes in CRM within 2h; follow-up drafts same day",steps:[["capture","call transcript","connector","structured notes","no transcript → PARK"],["update","notes","CRM API","CRM fields","dry-run unless committed"],["draft","notes","LLM","follow-up draft","rep yes"]]},
 "Marketing":{own:"Repurposing approved long-form content into channel drafts",not:"Publishing",wedge:"Hours per content repurpose",t1:"Anything published; new formats",t2:"Channel selection inside the plan",kpi:"Drafts approved on first review",steps:[["intake","approved source piece","drive","source text","quote gate"],["draft","source","LLM","channel drafts","no invented claims"],["schedule","approved drafts","scheduler","queued posts","cap per day"]]}
};
var sel=$("#fn");Object.keys(FN).forEach(function(k){var o=h("option",null,k);o.value=k;sel.appendChild(o)});
function tpl(){var k=sel.value,f=FN[k];
  $("#tpl").innerHTML='<p class="eyebrow">templates/new_agent_seat.md · preview</p><h3>Agent seat: '+esc(k)+' assistant</h3>'+
  '<h4>1 · Charter</h4><table><tr><th>Owns</th><td>'+esc(f.own)+'</td></tr><tr><th>Does not own</th><td>'+esc(f.not)+'</td></tr><tr><th>Wedge metric</th><td>'+esc(f.wedge)+'</td></tr></table>'+
  '<h4>2 · Decision rights</h4><table><tr><th>Type 1 · human</th><td>'+esc(f.t1)+'</td></tr><tr><th>Type 2 · seat</th><td>'+esc(f.t2)+'</td></tr></table>'+
  '<h4>3 · Workflow card</h4><table><tr><th>Step</th><th>Input</th><th>Tool</th><th>Output</th><th>Gate</th></tr><tr><td>precheck</td><td>state files</td><td>precheck</td><td>go / silent</td><td>exit 20 = nothing new</td></tr>'+
  f.steps.map(function(s){return "<tr>"+s.map(function(c){return "<td>"+esc(c)+"</td>"}).join("")+"</tr>"}).join("")+
  '<tr><td>log</td><td>result</td><td>audited writer</td><td>1 row</td><td>dry-run unless commit</td></tr></table>'+
  '<h4>4 · KPIs · scoreboard line</h4><p class="note" style="margin:0">'+esc(f.kpi)+'</p>'+
  '<h4>5 · Lessons log</h4><p class="note" style="margin:0">Weekly: what happened → root cause → rule changed → test added.</p>'}
sel.onchange=tpl;tpl();
function calc(){var a=Math.max(0,+$("#tpm").value||0),b=Math.max(0,+$("#mpt").value||0);$("#hrs").textContent=Math.round(a*b*12/60).toLocaleString("en-US")+" h / year"}
$("#tpm").oninput=calc;$("#mpt").oninput=calc;calc();

/* ---------- charts ---------- */
(function donut(){var s=$("#donut"),data=[[91.45,"Resolved by rules","#4fd1c5"],[7.28,"Advanced past screening","#818cf8"],[1.27,"Parked for a human","#fbbf24"]],R=80,C=2*Math.PI*R,off=0;
  el("circle",{cx:110,cy:110,r:R,fill:"none",stroke:"#1a2349","stroke-width":26},s);
  data.forEach(function(d){var len=C*d[0]/100;el("circle",{cx:110,cy:110,r:R,fill:"none",stroke:d[2],"stroke-width":26,"stroke-dasharray":len+" "+(C-len),"stroke-dashoffset":-off,transform:"rotate(-90 110 110)"},s);off+=len});
  el("text",{x:110,y:108,"text-anchor":"middle",fill:"#e8ecf8","font-size":30,"font-weight":800},s,"91%");el("text",{x:110,y:130,"text-anchor":"middle","class":"ax"},s,"zero human time");
  $("#donutLegend").innerHTML=data.map(function(d){return '<span><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:'+d[2]+'"></span> '+d[1]+' '+d[0].toFixed(1)+'%</span>'}).join("")})();
function hbars(id,data,max,cls){var s=$(id),y=8;data.forEach(function(d){el("text",{x:0,y:y+13,"class":"ax"},s,d[0]);var w=Math.max(2,(d[1]/max)*135);el("rect",{x:118,y:y,width:w,height:18,rx:4,"class":"bar"+(cls?" "+cls:"")},s);el("text",{x:124+w,y:y+13,"class":"vl"},s,d[2]||d[1].toLocaleString("en-US"));y+=26})}
hbars("#hoursChart",[["Screening","275","275 h"],["Doc tailoring",126,"126 h"],["Prospect scoring",21,"21 h"],["Outreach drafts",20,"20 h"]].map(function(d){return [d[0],+d[1],d[2]]}),275);
(function(){var s=$("#hoursChart");el("text",{x:0,y:132,"class":"vl"},s,"Total ≈ 440 h in ~16 weeks (estimate)")})();
hbars("#runsChart",[["ATS Dig",267],["GTM Connections",82],["LI Funnel",68],["LI Pipeline",66],["ICP Hunter",57],["Hiring Signals",36],["Orchestrator",21],["Tech Build",4],["Buffer Ops",4]],267,"b");
})();