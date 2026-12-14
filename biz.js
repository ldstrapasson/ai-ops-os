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

/* ---------- AI teammate examples (pre-written, rule-based, nothing sent) ---------- */
var F=[
 {chip:"Recruiting · screen candidates",job:"Recruiting assistant",
  what:"Reads every application against the must-haves you set, ranks a shortlist and prepares interview notes, so recruiters spend their time talking to the right people.",
  auto:["Reads each CV against the role's must-haves","Sorts applicants into strong fit, maybe and not a fit, with the reason","Drafts interview questions from each candidate's background","Keeps your hiring tracker up to date"],
  human:["You confirm the shortlist before anyone is contacted","You approve every message to a candidate"],
  never:["Rejects or contacts a candidate on its own","Makes a hiring decision","Uses personal traits that are not job-related"],
  tools:["Hiring system (ATS)","Email","Calendar","Spreadsheet"],
  metric:"Time from application to first interview",ex:"60 applications a week × 8 minutes each",tpw:60,min:8,share:.7},
 {chip:"Sales · follow up with leads",job:"Sales follow-up assistant",
  what:"Makes sure no lead goes cold: researches each one, drafts the right next message and reminds your team when it is time to act.",
  auto:["Researches each lead and scores how good a fit it is","Drafts a personal follow-up for each lead","Tracks who has not replied and when to nudge","Updates the CRM after every touch"],
  human:["You approve every message before it is sent","You decide which leads get a call"],
  never:["Sends a message without your yes","Promises prices or discounts","Contacts anyone who asked not to be contacted"],
  tools:["CRM","Email","Calendar","LinkedIn (read-only)"],
  metric:"Reply rate and meetings booked",ex:"50 leads a week × 10 minutes each",tpw:50,min:10,share:.6},
 {chip:"Support · answer customer emails",job:"Customer support assistant",
  what:"Sorts the inbox, drafts accurate replies from your help articles and past answers, and passes anything sensitive to a person.",
  auto:["Sorts incoming emails by topic and urgency","Drafts replies using your approved answers","Flags angry or urgent customers straight away","Tags and closes the loop in your help desk"],
  human:["You approve replies before they go out (or only new types, once trusted)","You handle refunds, complaints and anything unusual"],
  never:["Makes up an answer it cannot find in your material","Issues refunds or changes an account","Shares one customer's data with another"],
  tools:["Email","Help desk","Knowledge base","CRM"],
  metric:"First response time and customer satisfaction",ex:"120 emails a week × 6 minutes each",tpw:120,min:6,share:.6},
 {chip:"Operations · weekly report",job:"Operations reporting assistant",
  what:"Pulls the numbers from your tools every week, builds the report in the same format and highlights what changed and why it matters.",
  auto:["Collects the numbers from each source on a schedule","Builds the report in your usual format","Highlights changes and anything off-target","Drafts a short summary for leadership"],
  human:["You review the summary before it is shared","You decide what to act on"],
  never:["Changes the source data","Shares the report outside the agreed list","Hides a number that looks bad"],
  tools:["Spreadsheet","Dashboards","Email","Shared drive"],
  metric:"Hours to produce the report, and on-time delivery",ex:"5 reports a week × 90 minutes each",tpw:5,min:90,share:.75},
 {chip:"Finance · chase unpaid invoices",job:"Finance and admin assistant",
  what:"Matches invoices and payments, chases what is overdue and prepares everything for your accountant, so month-end stops being a scramble.",
  auto:["Matches invoices to payments and flags mismatches","Drafts polite reminders for overdue invoices","Files receipts and expenses in the right place","Prepares the month-end checklist"],
  human:["You approve every payment and every reminder sent","You decide on exceptions and write-offs"],
  never:["Moves money","Changes bank or supplier details","Deletes financial records"],
  tools:["Accounting software","Email","Spreadsheet","Shared drive"],
  metric:"Days to get paid and hours spent on month-end",ex:"40 invoices a week × 8 minutes each",tpw:40,min:8,share:.6},
 {chip:"Marketing · plan social posts",job:"Marketing content assistant",
  what:"Turns your ideas and results into a steady content calendar, drafts posts in your voice and reports what actually worked.",
  auto:["Suggests topics based on what your audience responds to","Drafts posts and newsletters in your voice","Schedules approved content","Reports which pieces performed best"],
  human:["You approve every post before it is published","You set the message and the topics that are off-limits"],
  never:["Publishes without your yes","Invents claims, numbers or customer quotes","Replies to comments as you without approval"],
  tools:["Social scheduler","Analytics","Shared drive","Email"],
  metric:"Engagement from your target audience and leads generated",ex:"10 posts a week × 45 minutes each",tpw:10,min:45,share:.5},
 {chip:"Account management · check in with clients",job:"Account management assistant",
  what:"Watches every account for signs of risk or opportunity, prepares check-ins and makes sure renewals never sneak up on you.",
  auto:["Monitors usage, open issues and renewal dates","Flags accounts that look at risk","Prepares a briefing before every client call","Drafts check-in emails and meeting follow-ups"],
  human:["You approve messages to clients","You own pricing, renewals and difficult conversations"],
  never:["Changes a contract or price","Contacts a client without your yes","Shares one client's information with another"],
  tools:["CRM","Email","Calendar","Spreadsheet"],
  metric:"Renewal rate and accounts flagged early",ex:"25 accounts a week × 20 minutes each",tpw:25,min:20,share:.5}
];
var card=$("#simCard"),chipsEl=$("#chips");
function mk(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function list(title,items,cls){var d=mk("div","sblock "+(cls||""));d.appendChild(mk("h4",null,title));var u=mk("ul");items.forEach(function(x){u.appendChild(mk("li",null,x))});d.appendChild(u);return d}
function render(f){
  card.textContent="";
  var top=mk("div","shead");
  top.appendChild(mk("span","pill","example: "+f.chip.split(" · ")[0].toLowerCase()));
  top.appendChild(mk("h3",null,"Your AI teammate: "+f.job));
  top.appendChild(mk("p",null,f.what));
  card.appendChild(top);
  var g=mk("div","sgrid");
  g.appendChild(list("Does automatically",f.auto,"ok"));
  g.appendChild(list("Where you approve",f.human,"hu"));
  g.appendChild(list("Never does alone",f.never,"no"));
  var tl=mk("div","sblock");tl.appendChild(mk("h4",null,"Connects to"));var tg=mk("div","tags");f.tools.forEach(function(x){tg.appendChild(mk("span","tag",x))});tl.appendChild(tg);
  tl.appendChild(mk("h4",null,"Measured on"));tl.appendChild(mk("p",null,f.metric));g.appendChild(tl);
  card.appendChild(g);
  var h=Math.round(f.tpw*f.min/60*f.share);
  var d=mk("div","shours");
  d.appendChild(mk("span","ill","illustrative"));
  d.appendChild(mk("div","big","About "+h+" hours a week back"));
  d.appendChild(mk("p","note","Example team: "+f.ex+", with the AI teammate handling about "+Math.round(f.share*100)+"% of the work and a person doing the rest. Your numbers will differ."));
  card.appendChild(d);
}
var btns=F.map(function(f,i){
  var b=mk("button","chip",f.chip);b.type="button";b.setAttribute("aria-pressed","false");
  b.addEventListener("click",function(){select(i)});chipsEl.appendChild(b);return b;
});
function select(i){btns.forEach(function(b,j){b.setAttribute("aria-pressed",j===i?"true":"false")});render(F[i])}
select(0);
})();
