(function(){
  if (window.__cltAgentLoaded) return; window.__cltAgentLoaded = true;
  var endpoint = location.hostname === "careerlunchteam.netlify.app"
    ? "/.netlify/functions/chat"
    : "https://careerlunchteam.netlify.app/.netlify/functions/chat";
  var css = document.createElement("style");
  css.textContent = `
  #clt-agent-btn{position:fixed;right:18px;bottom:18px;z-index:99999;border:0;border-radius:999px;padding:14px 20px;background:linear-gradient(135deg,#0f766e,#7c3aed);color:#fff;font:700 15px system-ui,sans-serif;box-shadow:0 12px 32px rgba(0,0,0,.28);cursor:pointer}
  #clt-agent-box{position:fixed;right:18px;bottom:82px;z-index:99999;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100dvh - 110px));display:none;flex-direction:column;background:#fff;color:#17202a;border-radius:20px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.32);font-family:system-ui,sans-serif}
  #clt-agent-box.open{display:flex}
  .clt-head{background:linear-gradient(135deg,#0f766e,#7c3aed);color:#fff;padding:16px 18px}
  .clt-head b{font-size:17px}.clt-head span{display:block;font-size:13px;opacity:.92;margin-top:2px}
  #clt-agent-msgs{flex:1;overflow:auto;padding:14px;background:#f6f7fb;display:flex;flex-direction:column;gap:10px}
  .clt-msg{max-width:86%;padding:10px 12px;border-radius:16px;line-height:1.45;font-size:14px;white-space:pre-wrap;word-break:break-word}
  .clt-bot{background:#fff;align-self:flex-start;border:1px solid #e5e7eb}.clt-user{background:#0f766e;color:#fff;align-self:flex-end}
  .clt-quick{display:flex;gap:8px;flex-wrap:wrap;padding:10px 14px 0;background:#f6f7fb}
  .clt-quick button{border:1px solid #0f766e;color:#0f766e;background:#fff;border-radius:999px;padding:7px 11px;cursor:pointer;font-weight:650}
  .clt-form{display:flex;gap:8px;padding:12px;background:#fff;border-top:1px solid #e5e7eb}
  .clt-form input{flex:1;border:1px solid #d1d5db;border-radius:999px;padding:11px 14px;font-size:14px;min-width:0}
  .clt-form button{border:0;border-radius:999px;padding:11px 16px;background:#7c3aed;color:#fff;font-weight:750;cursor:pointer}
  .clt-note{font-size:11px;color:#6b7280;padding:0 14px 10px;background:#fff}
  @media(max-width:520px){#clt-agent-box{right:12px;bottom:76px}#clt-agent-btn{right:12px;bottom:12px}}`;
  document.head.appendChild(css);
  var btn=document.createElement("button"); btn.id="clt-agent-btn"; btn.type="button"; btn.textContent="Chat with us"; btn.setAttribute("aria-label","Open careerlaunchteam chat");
  var box=document.createElement("section"); box.id="clt-agent-box"; box.setAttribute("aria-label","careerlaunchteam assistant");
  box.innerHTML='<div class="clt-head"><b>careerlaunchteam</b><span>Resume, LinkedIn and board CV help</span></div><div id="clt-agent-msgs"></div><div class="clt-quick"><button type="button">See prices</button><button type="button">Free first look</button><button type="button">I want to start</button></div><form class="clt-form"><input aria-label="Your message" placeholder="Ask about prices or services..." maxlength="1000" autocomplete="off"><button type="submit">Send</button></form><div class="clt-note">Please do not paste your full CV, password or payment details here. Email your CV instead.</div>';
  document.body.appendChild(box); document.body.appendChild(btn);
  var msgs=box.querySelector("#clt-agent-msgs"), form=box.querySelector("form"), input=box.querySelector("input");
  var history=[];
  function add(text, who){ var d=document.createElement("div"); d.className="clt-msg "+(who==="user"?"clt-user":"clt-bot"); d.textContent=text; msgs.appendChild(d); msgs.scrollTop=msgs.scrollHeight; return d; }
  function greet(){ if(history.length) return; var t="Hello, welcome to careerlaunchteam. Tell me your current role and the role you want next, and I will point you to the right service and price."; history.push({role:"assistant",content:t}); add(t,"assistant"); }
  btn.addEventListener("click",function(){ box.classList.toggle("open"); if(box.classList.contains("open")){ greet(); input.focus(); }});
  box.querySelectorAll(".clt-quick button").forEach(function(b){ b.addEventListener("click",function(){ send(b.textContent); }); });
  form.addEventListener("submit",function(e){ e.preventDefault(); send(input.value); });

  function localFallback(text){
    var q=(text||"").toLowerCase();
    var prices="Resume prices by level: Entry $50, Manager $80, Senior $120, Executive $150, Director $200, VP $250. LinkedIn optimisation is from $100, and a cover letter add-on is +$15.";
    if(/guarantee|guaranteed job|get me a job/.test(q)) return "I cannot guarantee a job or interviews. What careerlaunchteam does is rewrite your experience with target-role keywords, achievement focused bullet points and clean ATS friendly formatting. Tell me your current role and target role, and I will point you to the right service.";
    if(/board/.test(q)) return "A board CV focuses on governance, strategy, risk oversight and boardroom judgement. Board CV pricing is confirmed on enquiry before you pay, so I will not guess a price here. Email abdulrasheedcareerlunchteam@gmail.com with your current role and target board opportunity.";
    if(/linkedin/.test(q)) return "LinkedIn Profile Optimisation is from $100, higher for director and executive levels. What is your current role, and what role do you want next?";
    if(/career change|changing career|new industry/.test(q)) return "The Career Change Resume repositions your transferable skills for a new industry or role. Pricing is confirmed on enquiry. What do you do now, and what field do you want to move into?";
    if(/cover letter/.test(q)) return "A tailored cover letter can be added to a resume order for +$15. Which resume level are you ordering: Entry, Manager, Senior, Executive, Director or VP?";
    if(/entry|graduate/.test(q)) return "Entry Level resume is $50. What role are you targeting?";
    if(/manager/.test(q)) return "Manager resume is $80. What is your current role and target role, so I can confirm Manager is the right level?";
    if(/senior/.test(q)) return "Senior resume is $120. What is your current role and target role?";
    if(/director/.test(q)) return "Director resume is $200. What director role are you targeting?";
    if(/vp|vice president/.test(q)) return "VP resume is $250. What VP role are you targeting?";
    if(/executive|c-suite|chief/.test(q)) return "Executive resume is $150. For board CVs and executive bundles, pricing is confirmed on enquiry. What is your current role and target role?";
    if(/price|cost|how much|charge/.test(q)) return prices+" Which level are you: Entry, Manager, Senior, Executive, Director or VP?";
    if(/free|first look|review my|check my/.test(q)) return "Yes, there is a free first look. Email your current resume and target role to abdulrasheedcareerlunchteam@gmail.com for honest first feedback before you spend anything. Please do not paste your full CV in this chat.";
    if(/how long|delivery|deadline|turnaround/.test(q)) return "Delivery time depends on the service and package, and the timeline is agreed before work begins. If you have a deadline, tell me the date and target role.";
    if(/start|order|hire|begin|enquir|interested/.test(q)) return "Great. Let us prepare your enquiry one step at a time. First, what is your name?";
    if(/process|how does it work|what do you need|get started/.test(q)) return "Send your current CV, share your target role and any job descriptions, Abdulrasheed writes and optimises it, then you review and request revisions. You receive an editable Word file plus a polished PDF. What is your current role and target role?";
    return "I can help with ATS resumes, executive and board CVs, LinkedIn optimisation, career change resumes and cover letters. "+prices+" Tell me your current role and the role you want next.";
  }
  async function send(text){
    text=(text||"").trim(); if(!text) return; input.value=""; add(text,"user"); history.push({role:"user",content:text});
    var wait=add("Typing...","assistant");
    try{
      var res=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:history.slice(-12)})});
      var data=await res.json(); if(!res.ok||!data.reply) throw new Error("chat failed");
      wait.textContent=data.reply; history.push({role:"assistant",content:data.reply});
    }catch(e){
      wait.textContent=localFallback(text); history.push({role:"assistant",content:wait.textContent});
    }
    msgs.scrollTop=msgs.scrollHeight;
  }
})();
