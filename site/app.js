(function(){
"use strict";
var KEY="k9company.onboarding.v2";
var OLDKEY="k9startup."+"kra"+"wec"+".v1";
var STEPS=[
{ id:"scc", short:"Virginia SCC LLC filing", htitle:"Virginia LLC filing", glance:["Form LLC1011","$100 filing","$50/yr after"], title:"Step 1 · Form the Virginia LLC with the SCC",
  question:"What LLC name does {C} want, and who will be the registered agent?",
  notesHint:"Name availability checked in Virginia (and Florida)? Single-member or partners? Registered agent: the client or a service?",
  portal:{ label:"Virginia SCC Clerk's Information System (CIS)", url:"https://cis.scc.virginia.gov/" },
  facts:[["Filing","Articles of Organization (form LLC1011), filed online through CIS"],["Fee","$100"],["Annual registration fee","$50 per year, due by the last day of the anniversary month, starting the year after formation. Unpaid by the end of the third month after the due date, the LLC can be canceled."],["Registered agent","Required (Code of Virginia § 13.1-1015). The owner can serve as registered agent with a Virginia address."],["SCC, not SEC","The \"SEC\" here is the Virginia State Corporation Commission (SCC). Registration with the federal Securities and Exchange Commission is not needed unless the LLC sells ownership stakes to outside investors."],["BOI reporting","U.S.-formed companies are exempt from FinCEN beneficial ownership (BOI) reporting under FinCEN's March 2025 interim final rule. Ignore paid \"BOI filing\" solicitations."]],
  links:[["SCC: Virginia LLC forms and fees","https://www.scc.virginia.gov/businesses/forms-and-fees/virginia-limited-liability-companies/"],["SCC: Annual registration fees","https://www.scc.virginia.gov/businesses/business-faqs/annual-registration-fees/"]] },
{ id:"ein", short:"IRS EIN", htitle:"IRS EIN", glance:["Free","Issued immediately","After SCC approval"], title:"Step 2 · Get the EIN from the IRS",
  question:"Is the LLC approved, and is {C} ready to get the EIN and open a bank account?",
  notesHint:"EIN issued? Bank chosen? Default single-member tax treatment or talk to a CPA about S corporation later?",
  portal:{ label:"IRS: Get an Employer Identification Number (online)", url:"https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number" },
  facts:[["Cost","Free. Apply only on irs.gov; avoid paid EIN services."],["Timing","After SCC approval. Issued immediately online."],["Tax treatment","A single-member LLC is taxed by default as a disregarded entity, so its income goes on the owner's personal return. The owner can elect S corporation taxation later with a CPA if the income justifies it."],["Bank account","The bank will ask for the EIN and the formation documents. Keeping business and personal money separate protects the LLC's liability shield."]],
  links:[["IRS: Limited Liability Company (LLC)","https://www.irs.gov/businesses/small-businesses-self-employed/limited-liability-company-llc"]] },
{ id:"vatax", short:"Virginia Tax", htitle:"Virginia Tax", glance:["No fee","After the EIN","FEIN + NAICS"], title:"Step 3 · Register with Virginia Tax",
  question:"Which Virginia tax accounts does {C} need, and what is the start date?",
  notesHint:"Hiring employees? Start date? NAICS 561612 or another code?",
  portal:{ label:"Virginia Tax: Register a business", url:"https://www.tax.virginia.gov/register-business-virginia" },
  facts:[["Where","Online at tax.virginia.gov (business online services at business.tax.virginia.gov)"],["Fee","No fee found"],["Have ready","The FEIN, the NAICS code, and the start date"],["What to register","Only the tax types that apply, such as employer withholding if the business hires staff"],["NAICS","561612 (Security Guards and Patrol Services) is the usual code for security and detection services. Pick the best fit for the main business activity."]],
  links:[["Virginia Tax business online services","https://www.business.tax.virginia.gov/"]] },
{ id:"county", short:"Local county / city", htitle:"Local business license", glance:["Commissioner of the Revenue","Before first day","Cost varies"], title:"Step 4 · Local county or city business license (BPOL)",
  question:"Where in Virginia will {C} run the business, and will the dog be kept there?",
  county:true,
  notesHint:"Street address, zoning or home-occupation questions, kennel rules.",
  portal:null,
  facts:[["Who","The Commissioner of the Revenue where the business is located"],["Zoning","Check zoning first. If a working dog is kept or kenneled at home, ask about home-occupation and kennel rules."],["Cost","Varies by locality; many license taxes are based on gross receipts"],["Timing","Before the first day of business"]],
  links:[] },
{ id:"florida", short:"Florida foreign LLC", htitle:"Florida registration", glance:["$125 filing","$138.75/yr","VA certificate ≤ 90 days"], title:"Step 5 · Register the LLC in Florida (foreign qualification)",
  question:"Is the Florida opportunity a course, paid work, or both, and will there be a Florida base?",
  notesHint:"Start date, length of stay, private commercial K9 jobs in Florida or federal only, Florida registered agent.",
  portal:{ label:"Florida Division of Corporations (Sunbiz)", url:"https://dos.fl.gov/sunbiz/" },
  facts:[["When required","Before the LLC \"transacts business\" in Florida (Fla. Stat. § 605.0902). Attending a certification course is closer to a limited or isolated activity (§ 605.0905) and does not clearly require registration. Ongoing paid search and detection work, or an office, kennel, or employees there, most likely does."],["Fee","$100 filing + $25 registered agent designation = $125"],["Virginia certificate","Certificate of Fact of Existence/Registration from the Virginia SCC, no more than 90 days old ($6 through CIS)"],["Florida registered agent","Florida street address; must accept in writing. A commercial service can fill the role."],["Annual report","$138.75, filed January 1 to May 1 each year starting the year after registration. $400 late fee after May 1."],["Local business tax receipt","No statewide license, but most counties and many cities require a local business tax receipt where the business operates."],["Sales tax","6% on protection services, including NAICS 561611, 561612, 561613, 561621 (§ 212.05(1)(i)); county surtax may apply. Sales made directly to the U.S. government are generally exempt (§ 212.08). Billing a prime contractor may differ: confirm with a CPA or the Florida Department of Revenue."],["FDACS Chapter 493","A business that uses dogs to provide security services is a \"security agency\" needing a Class B license; handlers generally need Class D. Chapter 493 does not apply to contractual services performed solely and exclusively for a U.S. government agency (§ 493.6102(9)). Private commercial K9 jobs in Florida would likely need the license."]],
  advice:"Practical advice: if the Florida opportunity is real and ongoing, register before paid work starts.",
  links:[["Sunbiz: LLC fees","https://dos.fl.gov/sunbiz/forms/fees/llc-fees"],["Fla. Stat. § 605.0905","https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0605/Sections/0605.0905.html"],["Fla. Stat. § 212.05","https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0200-0299/0212/Sections/0212.05.html"],["Fla. Stat. § 493.6102","https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0400-0499/0493/Sections/0493.6102.html"],["FDACS: Private security licenses","https://www.fdacs.gov/Business-Services/Private-Security"]] },
{ id:"fbi", short:"FBI detection & contracting", htitle:"FBI detection & contracting", glance:["SAM.gov free if direct","Prime sets terms","Working-K9 insurance"], title:"Step 6 · FBI search and detection certification and contracting",
  question:"Will {C} work under a prime contractor or contract directly, and which detection discipline?",
  notesHint:"Existing insurance, SAM.gov registration, certifications already held.",
  portal:{ label:"SAM.gov entity registration (free)", url:"https://sam.gov" },
  facts:[["Subcontractor vs. direct","Under a prime, the prime usually handles the agency relationship and its contract sets insurance, vetting, and paperwork. Contracting directly with the federal government requires SAM.gov registration first: free, assigns a Unique Entity ID (UEI) and CAGE code. Avoid paid registration services."],["Certifications and vetting","Dog and handler certifications, background checks, and any clearance are set by the agency or program, separate from forming the LLC."],["Explosives training aids","Generally require an ATF federal explosives license or permit, approved storage, and records. Ask whether training happens under the program's license or the business needs its own."],["Narcotics training aids","Generally require DEA registration; DEA runs a canine training materials program. Confirm who holds the registration."],["Search and rescue","Usually no explosives or narcotics aids, so ATF and DEA issues may not apply."],["Insurance","Commercial general liability covering working dogs and canine bite liability, professional liability (E&O) for detection work, and commercial auto for transporting the dog. Primes and agencies often set minimums."],["Workers' compensation","Virginia: employers regularly with 3 or more employees. Florida: non-construction employers with 4 or more. A prime may require it regardless."]],
  links:[["ATF: Explosives","https://www.atf.gov/explosives"],["DEA Diversion Control","https://www.deadiversion.usdoj.gov/"]] }
];
var state=load(); var cur=state.cur||0;
function blank(){return{answers:{},notes:{},skipped:{},county:"",cur:0,client:""}}
function load(){var s=null;try{s=JSON.parse(localStorage.getItem(KEY));if(!s){var o=JSON.parse(localStorage.getItem(OLDKEY));if(o){s=o;s.client=""}}localStorage.removeItem(OLDKEY)}catch(e){s=null}s=s||blank();var b=blank();for(var k in b){if(!(k in s))s[k]=b[k]}return s}
function save(){state.cur=cur;try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]})}
function clientName(){return (state.client||"").trim()||"the client"}
function clientTitle(){return (state.client||"").trim()||"K9 Startup Client"}
function qtext(s){return s.question.split("{C}").join(clientName())}
function updateBrand(){var el=document.getElementById("brandClient");if(el)el.textContent=(state.client||"").trim()?" \u00b7 "+state.client.trim():""}
function status(i){var id=STEPS[i].id;var a=(state.answers[id]||"").trim();if(a)return"answered";if(state.skipped[id])return"skipped";return"open"}
var LABEL={answered:"Answered",skipped:"Skipped",open:"Unanswered"};
function norm(s){return String(s||"").toLowerCase().replace(/[^a-z ]/g," ").replace(/\b(county|city|of|the|va|virginia)\b/g," ").replace(/\s+/g," ").trim()}
function lev(a,b){var m=a.length,n=b.length,d=[],i,j;for(i=0;i<=m;i++){d[i]=[i]}for(j=1;j<=n;j++)d[0][j]=j;for(i=1;i<=m;i++)for(j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}
function matchLocality(text){
  var raw=String(text||"").toLowerCase(); var q=norm(text); if(!q)return null;
  var L=window.VA_LOCALITIES, best=null, bestScore=0;
  L.forEach(function(loc){
    var keys=[norm(loc.name)].concat(loc.aliases.map(norm));
    keys.forEach(function(k){
      var s=0;
      if(q===k)s=100;
      else if((" "+q+" ").indexOf(" "+k+" ")>=0)s=80+k.length/10;
      else if(k.length>=4&&q.length>=3&&k.indexOf(q)===0)s=60+q.length/10;
      else{var words=q.split(" ");for(var w=0;w<words.length;w++){var ww=words[w];if(ww.length>=5&&k.indexOf(" ")<0&&lev(ww,k)<=Math.max(1,Math.floor(k.length/5)))s=Math.max(s,50)}if(q.length>=5&&lev(q,k)<=Math.max(1,Math.floor(k.length/5)))s=Math.max(s,55)}
      // disambiguate county vs city
      if(s>0&&/county/.test(raw)&&/^County|County$/.test(loc.name))s+=5;
      if(s>0&&/city/.test(raw)&&/^City/.test(loc.name))s+=5;
      if(s>bestScore){bestScore=s;best=loc}
    });
  });
  return bestScore>=50?best:null;
}
function suggestions(text){var q=norm(text);if(!q)return[];return window.VA_LOCALITIES.filter(function(l){var ks=[norm(l.name)].concat(l.aliases.map(norm));return ks.some(function(k){return k.indexOf(q)>=0||(q.length>=4&&lev(q,k.slice(0,q.length))<=1)})}).slice(0,8)}
function portalHTML(p,detected){return '<div class="portal" id="portal"><div class="ptext"><span class="pname" id="portalName">'+esc(p.label)+'</span><span class="plabel" hidden>Official portal'+(detected?' · auto-detected':'')+'</span><span class="purl" id="portalUrl" hidden>'+esc(p.url)+'</span></div><a class="btn secondary" id="portalLink" href="'+esc(p.url)+'" target="_blank" rel="noopener noreferrer">Open portal<span class="sr-only"> (opens in a new tab)</span><span aria-hidden="true"> ↗</span></a></div>'}
function countyPortal(){var loc=matchLocality(state.county||state.answers.county);var f=window.VA_LOCALITY_FALLBACK;if(loc)return{label:loc.name+" · "+loc.office,url:loc.url,note:loc.note,loc:loc};return{label:f.office,url:f.url,note:f.note,loc:null}}
function renderNav(){
  var ol=document.getElementById("stepList");var h="";
  STEPS.forEach(function(s,i){var st=status(i);var mark=st==="answered"?'<span class="mark ok" aria-hidden="true">✓</span>':(st==="skipped"?'<span class="mark dash" aria-hidden="true">–</span>':'<span class="mark" aria-hidden="true"></span>');
    h+='<li class="st-'+st+'"><button type="button" data-go="'+i+'"'+(i===cur?' aria-current="step"':'')+'><span class="num" aria-hidden="true">'+(i+1)+'</span><span class="lbl">'+esc(s.htitle)+'</span>'+mark+'<span class="sr-only">, '+LABEL[st]+'</span></button></li>'});
  h+='<li class="sep" role="presentation"></li><li><button type="button" data-go="'+STEPS.length+'"'+(cur===STEPS.length?' aria-current="step"':'')+'><span class="num" aria-hidden="true"></span><span class="lbl">Summary &amp; review</span><span class="mark" aria-hidden="true"></span></button></li>';
  ol.innerHTML=h;
  var rb=document.getElementById("returnBtn");if(rb){var n=openCount();rb.textContent=n?"Unanswered ("+n+")":"All answered";rb.disabled=!n}
}
function openCount(){return STEPS.filter(function(_,i){return status(i)!=="answered"}).length}
function render(focus){
  renderNav(); var v=document.getElementById("view");
  if(cur>=STEPS.length){v.innerHTML=summaryHTML();bindSummary();}
  else{
    var s=STEPS[cur],id=s.id;
    var p=s.county?countyPortal():s.portal;
    var h='<article class="step" aria-labelledby="stepTitle"><p class="kicker">Step '+(cur+1)+' of '+STEPS.length+'</p><h1 id="stepTitle">'+esc(s.htitle)+'</h1>';
    h+='<p class="question" data-q="'+id+'" id="q-'+id+'">'+esc(qtext(s))+'</p>';
    h+='<div class="form">';
    if(s.county){h+='<label for="countyInput">County or independent city</label><div class="ac"><input type="text" id="countyInput" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="acList" aria-describedby="detect" autocomplete="off" placeholder="Start typing, e.g. Isle of Wight" value="'+esc(state.county)+'"><ul id="acList" role="listbox" hidden></ul></div><p class="detect" id="detect" aria-live="polite"></p>'}
    h+='<label for="answer">Answer</label><textarea id="answer" rows="4" aria-describedby="q-'+id+'">'+esc(state.answers[id])+'</textarea>';
    h+='</div>';
    h+='<ul class="glance" aria-label="At a glance">'+s.glance.map(function(g){return '<li>'+esc(g)+'</li>'}).join("")+'</ul>';
    h+=portalHTML(p,s.county&&p.loc);
    h+='<details class="more"><summary>More details and notes</summary><div class="morebody">';
    h+='<label for="notes">Quick notes <span class="opt">(optional)</span></label><input type="text" id="notes" value="'+esc(state.notes[id])+'">';
    h+=(s.county?'<p id="countyNote" class="detect"></p>':'')+'<dl class="facts">';
    s.facts.forEach(function(f){h+='<dt>'+esc(f[0])+'</dt><dd>'+esc(f[1])+'</dd>'});
    h+='</dl>'+(s.advice?'<p>'+esc(s.advice)+'</p>':'');
    if(s.links.length){h+='<ul class="srclinks">';s.links.forEach(function(l){h+='<li><a href="'+esc(l[1])+'" target="_blank" rel="noopener noreferrer">'+esc(l[0])+'</a></li>'});h+='</ul>'}
    h+='<p class="caveat">Confirm licensing, tax, and contract questions with a Virginia or Florida attorney or CPA.</p></div></details>';
    h+='<div class="navrow"><button type="button" class="btn text" id="prevBtn"'+(cur===0?' disabled':'')+'>Previous</button><div class="right"><button type="button" class="btn text" id="skipBtn">Skip for now</button><button type="button" class="btn primary" id="nextBtn">'+(cur===STEPS.length-1?"Review summary":"Next")+'</button></div></div></article>';
    v.innerHTML=h; bindStep(s);
  }
  if(focus){var t=document.getElementById("stepTitle")||document.getElementById("sumTitle");if(t){t.setAttribute("tabindex","-1");t.focus({preventScroll:true});window.scrollTo({top:0})}}
  save();
}
function updateCounty(){
  var p=countyPortal();var a=document.getElementById("portalLink");if(!a)return;
  a.href=p.url;document.getElementById("portalName").textContent=p.label;document.getElementById("portalUrl").textContent=p.url;
  var d=document.getElementById("detect");var typed=(state.county||"").trim();
  if(p.loc){d.className="detect ok";d.textContent="Detected: "+p.loc.name}else if(typed){d.className="detect fallback";d.textContent="Not in the list. Opens the Virginia.gov local government directory."}else{d.className="detect";d.textContent=""}
  var n=document.getElementById("countyNote");if(n){n.className="detect"+(p.note?" ok":"");n.textContent=p.note?(p.loc?p.loc.name+": ":"")+p.note:""}
}
function bindStep(s){
  var id=s.id;
  document.getElementById("answer").addEventListener("input",function(e){state.answers[id]=e.target.value;if(e.target.value.trim())delete state.skipped[id];if(s.county&&!(state.county||"").trim())updateCounty();save();renderNav()});
  document.getElementById("notes").addEventListener("input",function(e){state.notes[id]=e.target.value;save()});
  document.getElementById("prevBtn").onclick=function(){go(cur-1)};
  document.getElementById("nextBtn").onclick=function(){go(cur+1)};
  document.getElementById("skipBtn").onclick=function(){if(!(state.answers[id]||"").trim())state.skipped[id]=true;go(cur+1)};
  if(s.county){
    var inp=document.getElementById("countyInput"),list=document.getElementById("acList"),act=-1;
    var close=function(){list.hidden=true;inp.setAttribute("aria-expanded","false");inp.removeAttribute("aria-activedescendant");act=-1};
    var pick=function(loc){inp.value=loc.name;state.county=loc.name;close();updateCounty();save()};
    var show=function(){var sg=suggestions(inp.value);if(!sg.length||norm(inp.value)===norm(sg[0].name)&&sg.length===1){close();return}list.innerHTML=sg.map(function(l,i){return'<li role="option" id="ac'+i+'" aria-selected="false" data-i="'+i+'">'+esc(l.name)+'</li>'}).join("");list.hidden=false;inp.setAttribute("aria-expanded","true");list._sg=sg};
    inp.addEventListener("input",function(){state.county=inp.value;updateCounty();show();save()});
    inp.addEventListener("keydown",function(e){var items=list.querySelectorAll("li");if(list.hidden||!items.length)return;if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();act=(act+(e.key==="ArrowDown"?1:-1)+items.length)%items.length;items.forEach(function(li,i){li.setAttribute("aria-selected",i===act?"true":"false")});inp.setAttribute("aria-activedescendant","ac"+act)}else if(e.key==="Enter"&&act>=0){e.preventDefault();pick(list._sg[act])}else if(e.key==="Escape"){close()}});
    list.addEventListener("mousedown",function(e){var li=e.target.closest("li");if(li){e.preventDefault();pick(list._sg[+li.dataset.i])}});
    inp.addEventListener("blur",function(){setTimeout(close,120)});
    updateCounty();
  }
}
function summaryHTML(){
  var n=openCount();
  var h='<article class="step summary"><h1 id="sumTitle">Meeting notes for '+esc(clientTitle())+'</h1><p class="sub">'+(n?n+' step'+(n>1?'s':'')+' still open.':'All steps answered.')+'</p><div class="navrow noprint" style="justify-content:flex-start"><button type="button" class="btn primary" id="copyBtn">Copy meeting notes</button><button type="button" class="btn secondary" id="printBtn">Print / Save PDF</button>'+(n?'<button type="button" class="btn text" id="returnBtn2">Unanswered ('+n+')</button>':'<button type="button" id="returnBtn2" hidden></button>')+'</div>';
  h+='<dl class="sumlist">';
  STEPS.forEach(function(s,i){var st=status(i);var mark=st==="answered"?'<span class="mark ok" aria-label="Answered">✓</span>':(st==="skipped"?'<span class="mark dash" aria-label="Skipped">–</span>':'<span class="mark open" aria-label="Unanswered"></span>');
    var extra=s.county&&state.county?'<p class="loc">'+esc(state.county)+' · <a href="'+esc(countyPortal().url)+'" target="_blank" rel="noopener noreferrer">local portal</a></p>':'';
    h+='<div class="sumrow"><dt><span class="num">'+(i+1)+'</span>'+esc(s.htitle)+mark+'</dt><dd>'+extra+'<p class="ans'+(state.answers[s.id]?'':' empty')+'">'+(state.answers[s.id]?esc(state.answers[s.id]):'No answer yet')+'</p>'+(state.notes[s.id]?'<p class="loc">Notes: '+esc(state.notes[s.id])+'</p>':'')+'<button type="button" class="btn text small noprint" data-go="'+i+'">Edit</button></dd></div>'});
  h+='</dl>';
  h+='<details class="more"><summary>Government fees</summary><div class="morebody"><div class="costs-wrap"><table class="costs"><thead><tr><th scope="col">Item</th><th scope="col">Cost</th><th scope="col">Timing</th></tr></thead><tbody>'+
  [["Virginia Articles of Organization","$100","First step"],["IRS EIN","Free","After SCC approval"],["Virginia Tax registration","No fee found","After the EIN"],["Local business license / zoning","Varies","Before first day of business"],["Virginia annual registration","$50 / year","Anniversary month, from next year"],["VA Certificate of Fact of Existence","$6","For Florida; ≤ 90 days old"],["Florida foreign LLC","$125","Before transacting business in FL"],["Florida annual report","$138.75 / year","Jan 1 – May 1, from next year"],["SAM.gov","Free","Only if contracting directly"]].map(function(r){return"<tr><td>"+r[0]+"</td><td>"+r[1]+"</td><td>"+r[2]+"</td></tr>"}).join("")+
  '</tbody></table></div><p class="caveat">About $231 in government filing fees with Florida registration, or $100 without. Annual: $50 Virginia + $138.75 Florida.</p></div></details></article>';
  return h;
}
function notesText(){var t="Virginia LLC & Florida Working K9 Setup — "+clientTitle()+"\nPrepared by Accel Analysis\n\n";STEPS.forEach(function(s,i){t+=(i+1)+". "+s.short+" ["+LABEL[status(i)]+"]\nQ: "+qtext(s)+"\n";if(s.county&&state.county)t+="Locality: "+state.county+" — "+countyPortal().url+"\n";t+="A: "+(state.answers[s.id]||"(no answer yet)")+"\n";if(state.notes[s.id])t+="Notes: "+state.notes[s.id]+"\n";t+="\n"});t+="Business and operational guidance, not legal or tax advice.";return t}
function bindSummary(){
  document.getElementById("copyBtn").onclick=function(){var t=notesText();var done=function(){toast("Meeting notes copied")};if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(done,function(){fallbackCopy(t);done()})}else{fallbackCopy(t);done()}};
  document.getElementById("printBtn").onclick=function(){window.print()};
  var r2=document.getElementById("returnBtn2");if(r2)r2.onclick=returnUnanswered;
}
function fallbackCopy(t){var ta=document.createElement("textarea");ta.value=t;ta.setAttribute("readonly","");ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy")}catch(e){}document.body.removeChild(ta)}
function go(i){cur=Math.max(0,Math.min(STEPS.length,i));render(true)}
function returnUnanswered(){var n=STEPS.length,i;for(i=0;i<n;i++){if(status(i)==="skipped"){go(i);toast("Returned to "+STEPS[i].short);return}}for(i=0;i<n;i++){if(status(i)==="open"){go(i);toast("Returned to "+STEPS[i].short);return}}toast("All steps are answered");go(n)}
var tt;function toast(m){var el=document.getElementById("toast");el.textContent=m;el.classList.add("show");clearTimeout(tt);tt=setTimeout(function(){el.classList.remove("show")},2200)}
document.addEventListener("click",function(e){var b=e.target.closest("[data-go]");if(b){go(+b.dataset.go)}});
document.getElementById("returnBtn").onclick=returnUnanswered;
var ch=document.getElementById("clientHdr");
function setClient(v,src){state.client=v;save();updateBrand();if(ch&&src!==ch)ch.value=v;var qs=document.querySelectorAll("[data-q]");for(var i=0;i<qs.length;i++){var s=STEPS.filter(function(x){return x.id===qs[i].getAttribute("data-q")})[0];if(s)qs[i].textContent=qtext(s)}var h=document.getElementById("sumTitle");if(h)h.textContent="Meeting notes for "+clientTitle()}
if(ch){ch.value=state.client||"";ch.addEventListener("input",function(e){setClient(e.target.value,ch)})}
window.K9APP={matchLocality:matchLocality,state:function(){return state}};
updateBrand();
render(false);
})();
