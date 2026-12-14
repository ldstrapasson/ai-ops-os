(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)};
var params=new URLSearchParams(location.search);
var tabs=[$("#tab-business"),$("#tab-technical")];
var panels={business:$("#view-business"),technical:$("#view-technical")};

/* ---------- view switch ---------- */
function viewForHash(hh){
  if(hh==="business"||hh==="technical")return hh;
  if(!hh)return null;
  var t=document.getElementById(hh);
  if(!t)return null;
  if(panels.technical.contains(t))return "technical";
  if(panels.business.contains(t))return "business";
  return null;
}
function initialView(){
  var v=viewForHash(location.hash.slice(1));if(v)return v;
  var q=params.get("view");if(q==="business"||q==="technical")return q;
  if(params.has("replay")||params.has("scenario"))return "technical";
  return "business";
}
function setView(v,opts){
  opts=opts||{};
  tabs.forEach(function(t){var on=t.getAttribute("aria-controls")==="view-"+v;t.setAttribute("aria-selected",on?"true":"false");t.tabIndex=on?0:-1});
  panels.business.hidden=v!=="business";panels.technical.hidden=v!=="technical";
  document.body.classList.toggle("v-business",v==="business");document.body.classList.toggle("v-technical",v==="technical");
  if(v==="technical"){var sx=$(".scrollx");if(sx&&sx.scrollWidth>sx.clientWidth&&!sx.dataset.c){sx.scrollLeft=(sx.scrollWidth-sx.clientWidth)/2;sx.dataset.c="1"}}
  if(opts.push){try{history.pushState(null,"",location.pathname+location.search+"#"+v)}catch(e){}}
  if(opts.top)window.scrollTo(0,0);
}
tabs.forEach(function(t,i){
  t.addEventListener("click",function(){setView(t.id.replace("tab-",""),{push:true,top:true})});
  t.addEventListener("keydown",function(e){
    var k=e.key,n=null;
    if(k==="ArrowRight"||k==="ArrowDown")n=(i+1)%tabs.length;else if(k==="ArrowLeft"||k==="ArrowUp")n=(i-1+tabs.length)%tabs.length;else if(k==="Home")n=0;else if(k==="End")n=tabs.length-1;
    if(n===null)return;e.preventDefault();tabs[n].focus();tabs[n].click();
  });
});
function onNav(){var v=viewForHash(location.hash.slice(1));if(v){setView(v);var hh=location.hash.slice(1);if(hh==="business"||hh==="technical")window.scrollTo(0,0)}}
window.addEventListener("hashchange",onNav);window.addEventListener("popstate",onNav);
var tt=$("#toTech");if(tt)tt.addEventListener("click",function(){setView("technical",{push:true,top:true});$("#tab-technical").focus()});
var start=initialView();setView(start);
var sh=location.hash.slice(1);
if(sh&&sh!=="business"&&sh!=="technical"){var tg=document.getElementById(sh);if(tg)setTimeout(function(){tg.scrollIntoView()},0)}

/* ---------- AI teammate simulator (rule-based, runs locally, nothing stored or sent) ---------- */
var F=[
 {id:"recruit",kw:["candidate","recruit","hiring","hire","screen","cv","resume","résumé","interview","talent","applicant","shortlist","job post","vacanc","sourcing","onboard new"],
  job:"Recruiting assistant",
  what:"Reads every application against the must-haves you set, ranks a shortlist and prepares interview notes, so recruiters spend their time talking to the right people.",
  auto:["Reads each CV against the role's must-haves","Sorts applicants into strong fit, maybe and not a fit, with the reason","Drafts interview questions from each candidate's background","Keeps your hiring tracker up to date"],
  human:["You confirm the shortlist before anyone is contacted","You approve every message to a candidate"],
  never:["Rejects or contacts a candidate on its own","Makes a hiring decision","Uses personal traits that are not job-related"],
  tools:["Hiring system (ATS)","Email","Calendar","Spreadsheet"],
  metric:"Time from application to first interview",tpw:60,min:8,share:.7},
 {id:"sales",kw:["lead","prospect","follow up","follow-up","followup","deal","pipeline","sales","outreach","cold","demo","quote","proposal","upsell"],
  job:"Sales follow-up assistant",
  what:"Makes sure no lead goes cold: researches each one, drafts the right next message and reminds your team when it is time to act.",
  auto:["Researches each lead and scores how good a fit it is","Drafts a personal follow-up for each lead","Tracks who has not replied and when to nudge","Updates the CRM after every touch"],
  human:["You approve every message before it is sent","You decide which leads get a call"],
  never:["Sends a message without your yes","Promises prices or discounts","Contacts anyone who asked not to be contacted"],
  tools:["CRM","Email","Calendar","LinkedIn (read-only)"],
  metric:"Reply rate and meetings booked",tpw:50,min:10,share:.6},
 {id:"support",kw:["customer","support","ticket","complaint","faq","help desk","helpdesk","inbox","refund","question","chat"],
  job:"Customer support assistant",
  what:"Sorts the inbox, drafts accurate replies from your help articles and past answers, and passes anything sensitive to a person.",
  auto:["Sorts incoming emails by topic and urgency","Drafts replies using your approved answers","Flags angry or urgent customers straight away","Tags and closes the loop in your help desk"],
  human:["You approve replies before they go out (or only new types, once trusted)","You handle refunds, complaints and anything unusual"],
  never:["Makes up an answer it cannot find in your material","Issues refunds or changes an account","Shares one customer's data with another"],
  tools:["Email","Help desk","Knowledge base","CRM"],
  metric:"First response time and customer satisfaction",tpw:120,min:6,share:.6},
 {id:"reporting",kw:["report","dashboard","kpi","metric","weekly","monthly","numbers","data","analysis","forecast","summary","update for"],
  job:"Operations reporting assistant",
  what:"Pulls the numbers from your tools every week, builds the report in the same format and highlights what changed and why it matters.",
  auto:["Collects the numbers from each source on a schedule","Builds the report in your usual format","Highlights changes and anything off-target","Drafts a short summary for leadership"],
  human:["You review the summary before it is shared","You decide what to act on"],
  never:["Changes the source data","Shares the report outside the agreed list","Hides a number that looks bad"],
  tools:["Spreadsheet","Dashboards","Email","Shared drive"],
  metric:"Hours to produce the report, and on-time delivery",tpw:5,min:90,share:.75},
 {id:"marketing",kw:["post","content","linkedin","newsletter","campaign","social","seo","blog","marketing","brand","ad ","ads","webinar","event"],
  job:"Marketing content assistant",
  what:"Turns your ideas and results into a steady content calendar, drafts posts in your voice and reports what actually worked.",
  auto:["Suggests topics based on what your audience responds to","Drafts posts and newsletters in your voice","Schedules approved content","Reports which pieces performed best"],
  human:["You approve every post before it is published","You set the message and the topics that are off-limits"],
  never:["Publishes without your yes","Invents claims, numbers or customer quotes","Replies to comments as you without approval"],
  tools:["Social scheduler","Analytics","Shared drive","Email"],
  metric:"Engagement from your target audience and leads generated",tpw:10,min:45,share:.5},
 {id:"accounts",kw:["client","account","renewal","onboarding","churn","check in","check-in","relationship","qbr","retention","key customer"],
  job:"Account management assistant",
  what:"Watches every account for signs of risk or opportunity, prepares check-ins and makes sure renewals never sneak up on you.",
  auto:["Monitors usage, open issues and renewal dates","Flags accounts that look at risk","Prepares a briefing before every client call","Drafts check-in emails and meeting follow-ups"],
  human:["You approve messages to clients","You own pricing, renewals and difficult conversations"],
  never:["Changes a contract or price","Contacts a client without your yes","Shares one client's information with another"],
  tools:["CRM","Email","Calendar","Spreadsheet"],
  metric:"Renewal rate and accounts flagged early",tpw:25,min:20,share:.5},
 {id:"finance",kw:["invoice","expense","payment","reconcil","bill","payroll","receipt","accounts payable","accounts receivable","unpaid","overdue","budget","admin","purchase order"],
  job:"Finance and admin assistant",
  what:"Matches invoices and payments, chases what is overdue and prepares everything for your accountant, so month-end stops being a scramble.",
  auto:["Matches invoices to payments and flags mismatches","Drafts polite reminders for overdue invoices","Files receipts and expenses in the right place","Prepares the month-end checklist"],
  human:["You approve every payment and every reminder sent","You decide on exceptions and write-offs"],
  never:["Moves money","Changes bank or supplier details","Deletes financial records"],
  tools:["Accounting software","Email","Spreadsheet","Shared drive"],
  metric:"Days to get paid and hours spent on month-end",tpw:40,min:8,share:.6}
];
var GEN={id:"generic",job:"Operations assistant",
  what:"Takes the repeatable part of this task off your plate: it gathers the information, does the routine steps the same way every time and hands you anything that needs judgment.",
  auto:["Collects the information the task needs","Does the routine steps the same way every time","Prepares drafts and checklists for you","Keeps a record of everything it did"],
  human:["You approve anything sent outside the team","You decide anything unusual or important"],
  never:["Guesses when information is missing","Sends, pays or deletes anything on its own","Works outside the tools you gave it"],
  tools:["Email","Calendar","Spreadsheet","Shared drive"],
  metric:"Hours saved per week and error rate",tpw:30,min:10,share:.5};

function classify(text){
  var t=" "+text.toLowerCase()+" ",best=null,bs=0;
  F.forEach(function(f){var s=0;f.kw.forEach(function(k){if(t.indexOf(k)>-1)s+=k.length>4?2:1});if(s>bs){bs=s;best=f}});
  return best||GEN;
}
var form=$("#simForm"),inp=$("#simIn"),card=$("#simCard"),tpw=$("#simTpw"),mn=$("#simMin"),tpwV=$("#simTpwV"),mnV=$("#simMinV");
var cur=null,curText="";
function mk(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function list(title,items,cls){var d=mk("div","sblock "+(cls||""));d.appendChild(mk("h4",null,title));var u=mk("ul");items.forEach(function(x){u.appendChild(mk("li",null,x))});d.appendChild(u);return d}
function fmt(n){return n>=100?Math.round(n).toLocaleString("en-US"):(Math.round(n*10)/10).toLocaleString("en-US")}
function hoursBlock(){
  var d=mk("div","shours");
  var w=(+tpw.value)*(+mn.value)/60,save=w*cur.share,yr=save*48;
  var b=mk("div","big",fmt(save)+" h / week");d.appendChild(b);
  d.appendChild(mk("p",null,"≈ "+fmt(yr)+" hours a year given back to your team"));
  d.appendChild(mk("p","note",(+tpw.value)+" tasks × "+(+mn.value)+" min = "+fmt(w)+" h of work a week; assumes the AI teammate handles about "+Math.round(cur.share*100)+"% of it and a person does the rest. Illustrative estimate, 48 working weeks."));
  return d;
}
function render(){
  card.textContent="";
  if(!cur){
    var e=mk("div","sempty");e.appendChild(mk("h3",null,"Your AI teammate will appear here"));
    e.appendChild(mk("p",null,"Pick an example or describe a task, then press Show me."));card.appendChild(e);return;
  }
  var top=mk("div","shead");
  top.appendChild(mk("span","pill",cur.id==="generic"?"general task":"matched: "+cur.job.toLowerCase()));
  top.appendChild(mk("h3",null,cur.job));
  var q=mk("p","squote");q.textContent="For: “"+curText+"”";top.appendChild(q);
  top.appendChild(mk("p",null,cur.what));
  card.appendChild(top);
  var g=mk("div","sgrid");
  g.appendChild(list("Does automatically",cur.auto,"ok"));
  g.appendChild(list("Where you approve",cur.human,"hu"));
  g.appendChild(list("Never does alone",cur.never,"no"));
  var tl=mk("div","sblock");tl.appendChild(mk("h4",null,"Connects to"));var tg=mk("div","tags");cur.tools.forEach(function(x){tg.appendChild(mk("span","tag",x))});tl.appendChild(tg);
  tl.appendChild(mk("h4",null,"Measured on"));tl.appendChild(mk("p",null,cur.metric));g.appendChild(tl);
  card.appendChild(g);
  card.appendChild(hoursBlock());
}
function run(text,fromChip){
  text=String(text||"").replace(/\s+/g," ").trim().slice(0,160);
  if(!text){inp.focus();return}
  curText=text;cur=classify(text);
  if(fromChip){tpw.value=cur.tpw;mn.value=cur.min}
  else if(cur!==null){tpw.value=cur.tpw;mn.value=cur.min}
  tpwV.textContent=tpw.value;mnV.textContent=mn.value;
  render();
}
form.addEventListener("submit",function(e){e.preventDefault();run(inp.value,false)});
document.querySelectorAll("#b-sim .chip").forEach(function(c){c.addEventListener("click",function(){inp.value=c.textContent;run(c.textContent,true)})});
function upd(){tpwV.textContent=tpw.value;mnV.textContent=mn.value;if(cur){var o=card.querySelector(".shours");if(o)o.replaceWith(hoursBlock())}}
tpw.addEventListener("input",upd);mn.addEventListener("input",upd);
render();
})();
