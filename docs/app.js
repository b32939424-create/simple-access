const $ = (s) => document.querySelector(s);
const state = { plan: null, lang: "ar", large: false, contrast: false };
const translations = {
  ar: {
    skip:"تخطَّ إلى المحتوى",brandSub:"وصول بسيط",contrast:"تباين عالٍ",eyebrow:"مساعدك للمهام الرقمية اليومية",
    heroTitle:'خلّي التكنولوجيا<br><em>أسهل خطوة بخطوة.</em>',heroText:"اكتب ما تريد إنجازه، وسنحوّله إلى خطوات واضحة وهادئة، بلغة بسيطة تناسب خبرتك.",
    point1:"خطوات قصيرة",point2:"شرح بدون تعقيد",point3:"تقدّم محفوظ على جهازك",simple:"ببساطة",yourPace:"على راحتك",startHere:"ابدأ من هنا",whatTask:"ماذا تريد أن تنجز اليوم؟",
    taskLabel:"اكتب المهمة التي تريد تنفيذها",taskPlaceholder:"مثال: أريد إرسال بريد إلكتروني وإرفاق ملف...",privacyShort:"لا تكتب كلمات مرور أو رموز تحقق أو بيانات شخصية.",
    level:"مستوى الشرح",easy:"بسيط جدًا",normal:"قياسي",detail:"تفصيلي",stepsLang:"لغة الخطوات",tryExample:"أو جرّب مثالًا جاهزًا",
    exEmail:"إرسال بريد إلكتروني",exDownload:"تحميل ملف",exMeeting:"الانضمام لاجتماع فيديو",exAppointment:"حجز موعد",makePlan:"أنشئ خطواتي",
    localEngine:"يعمل هذا الإصدار بمحرك إرشادي محلي، ولا يتصل حاليًا بنموذج ذكاء اصطناعي خارجي.",privacyTitle:"خصوصيتك أولًا",
    privacyText:"اكتب وصف المهمة فقط. لا تشارك كلمات المرور أو أرقام البطاقات أو رموز التحقق أو أي معلومات حساسة.",
    localSave:"الحفظ على هذا الجهاز",noAccount:"لا تحتاج إلى إنشاء حساب",yourPlan:"خطتك جاهزة",savePlan:"حفظ الخطة",print:"طباعة",progress:"تقدّمك",
    needMore:"هل تريد توضيح خطوة؟",askText:"اكتب رقم الخطوة أو اسأل عن جزء لم يكن واضحًا.",ask:"اسأل",library:"مكتبتك",savedTitle:"خططك المحفوظة",
    emptyTitle:"لا توجد خطط محفوظة بعد",emptyText:"عندما تحفظ خطة، ستجدها هنا لتعود إليها وقتما تشاء.",
    disclaimer:"الإرشادات عامة وقد تختلف أسماء الأزرار أو أماكنها حسب الجهاز والتطبيق الذي تستخدمه.",footerText:"التكنولوجيا للجميع، خطوة بخطوة."
  },
  en: {
    skip:"Skip to content",brandSub:"Simple access",contrast:"High contrast",eyebrow:"Your everyday digital task companion",
    heroTitle:'Make technology<br><em>easier, one step at a time.</em>',heroText:"Describe what you want to do. We’ll turn it into clear, calm steps written in plain language.",
    point1:"Short steps",point2:"Clear explanations",point3:"Progress saved on your device",simple:"Simply",yourPace:"At your pace",startHere:"START HERE",whatTask:"What would you like to do today?",
    taskLabel:"Describe the task you want to complete",taskPlaceholder:"Example: I want to send an email and attach a file...",privacyShort:"Never enter passwords, verification codes, or personal details.",
    level:"Explanation level",easy:"Very simple",normal:"Standard",detail:"Detailed",stepsLang:"Steps language",tryExample:"Or try a ready-made example",
    exEmail:"Send an email",exDownload:"Download a file",exMeeting:"Join a video meeting",exAppointment:"Book an appointment",makePlan:"Create my steps",
    localEngine:"This version uses a local guidance engine. It is not currently connected to an external AI model.",privacyTitle:"Your privacy comes first",
    privacyText:"Describe the task only. Do not share passwords, card numbers, verification codes, or sensitive information.",
    localSave:"Saved on this device",noAccount:"No account required",yourPlan:"YOUR PLAN IS READY",savePlan:"Save plan",print:"Print",progress:"Your progress",
    needMore:"Need a step explained?",askText:"Enter a step number or ask about something that is unclear.",ask:"Ask",library:"YOUR LIBRARY",savedTitle:"Saved plans",
    emptyTitle:"No saved plans yet",emptyText:"When you save a plan, it will appear here so you can return to it anytime.",
    disclaimer:"Guidance is general. Button names and locations may differ depending on your device or app.",footerText:"Technology for everyone, one step at a time."
  }
};

const examples = {
  email: {ar:"إرسال بريد إلكتروني",en:"Send an email"},
  download: {ar:"تحميل ملف من الإنترنت",en:"Download a file from the internet"},
  meeting: {ar:"الانضمام إلى اجتماع فيديو",en:"Join a video meeting"},
  appointment: {ar:"حجز موعد عبر موقع إلكتروني",en:"Book an appointment on a website"}
};

const planLibrary = {
  email: [
    ["افتح تطبيق البريد الإلكتروني","ابحث عن تطبيق مثل Gmail أو Outlook وافتحه.","هذا هو المكان الذي تكتب منه الرسائل."],
    ["ابدأ رسالة جديدة","اضغط على زر «إنشاء» أو «رسالة جديدة».","ستظهر لك مساحة لكتابة رسالة."],
    ["اكتب عنوان المستلم","اكتب البريد الإلكتروني للشخص في خانة «إلى».","العنوان يحدد الشخص الذي ستصل إليه الرسالة."],
    ["اكتب موضوع الرسالة","اكتب عنوانًا قصيرًا يوضح سبب الرسالة.","يساعد الموضوع المستلم على فهم محتوى الرسالة."],
    ["اكتب رسالتك","اكتب ما تريد قوله في المساحة الكبيرة.","اجعل الرسالة واضحة ومباشرة."],
    ["راجع الرسالة ثم أرسلها","تأكد من العنوان والموضوع والنص، ثم اضغط «إرسال».","المراجعة تقلل احتمال إرسال الرسالة إلى الشخص الخطأ."]
  ],
  download: [
    ["افتح الموقع الذي يحتوي على الملف","استخدم المتصفح وانتقل إلى الموقع المعروف الذي تريد تنزيل الملف منه.","تأكد أنك تستخدم موقعًا موثوقًا."],
    ["ابحث عن الملف المطلوب","ابحث عن اسم الملف أو القسم الذي يحتوي عليه.","قد يكون الملف في صفحة أو قائمة تنزيلات."],
    ["اضغط على زر التنزيل","ابحث عن زر «تنزيل» أو «Download» واضغط عليه.","قد يبدأ التنزيل مباشرة أو تظهر نافذة تأكيد."],
    ["اختر مكان الحفظ إذا طُلب منك","اختر مجلدًا يسهل عليك العثور عليه، مثل «التنزيلات».","اختيار مكان واضح يسهل الوصول للملف لاحقًا."],
    ["انتظر اكتمال التنزيل","انتظر حتى ينتهي شريط التقدم أو تظهر رسالة الاكتمال.","لا تغلق نافذة التنزيل قبل انتهائه."],
    ["افتح الملف من التنزيلات","افتح قائمة التنزيلات في المتصفح أو مجلد «التنزيلات».","تأكد أن الملف هو الذي كنت تبحث عنه."]
  ],
  meeting: [
    ["افتح رابط الاجتماع","اضغط على الرابط الذي أرسله منظم الاجتماع.","تأكد أن الرابط جاء من شخص أو جهة تعرفها."],
    ["اسمح بفتح تطبيق الاجتماع","إذا ظهرت رسالة لفتح Zoom أو Teams أو المتصفح، اختر الفتح المناسب.","الاجتماع يحتاج إلى تطبيق أو صفحة متوافقة."],
    ["راجع إعدادات الصوت والكاميرا","اختر الميكروفون والكاميرا المناسبين، ويمكنك إيقاف الكاميرا إذا رغبت.","يساعدك ذلك على التأكد من الإعدادات قبل الدخول."],
    ["اكتب اسم العرض إذا طُلب","اكتب الاسم الذي تريد أن يظهر للمشاركين.","هذا الاسم يساعد الآخرين على التعرف عليك."],
    ["اضغط انضمام","اختر «انضم الآن» أو «Join meeting».","قد تنتظر موافقة المنظم قبل الدخول."],
    ["تحقق من أنك داخل الاجتماع","ستظهر شاشة الاجتماع وأسماء المشاركين أو أدوات التحكم.","يمكنك استخدام زر الميكروفون لكتم الصوت أو تشغيله."]
  ],
  appointment: [
    ["افتح الموقع الرسمي للجهة","اكتب عنوان الموقع الرسمي في المتصفح أو استخدم الرابط الموثوق.","تجنب الروابط المجهولة التي تطلب بيانات غير ضرورية."],
    ["ابحث عن خدمة حجز المواعيد","ابحث عن «حجز موعد» أو «المواعيد» في الصفحة.","قد تجدها في القائمة الرئيسية."],
    ["اختر نوع الخدمة","حدد الخدمة التي تحتاج إليها من الخيارات المتاحة.","اختيار الخدمة الصحيحة يوجهك إلى المواعيد المناسبة."],
    ["اختر التاريخ والوقت","راجع الأوقات المتاحة واختر ما يناسبك.","تأكد من اليوم والساعة قبل المتابعة."],
    ["راجع تفاصيل الحجز","تحقق من اسم الخدمة والتاريخ والوقت والبيانات المطلوبة.","لا تدخل بيانات حساسة إلا في الموقع الرسمي وعند الضرورة."],
    ["أكد الحجز واحتفظ بالتأكيد","اضغط تأكيد، ثم احتفظ برقم الحجز أو رسالة التأكيد إن ظهرت.","قد تحتاج إلى هذه المعلومات عند الحضور."]
  ]
};

function genericSteps(task, level, lang) {
  const ar = [
    ["حدّد المكان المناسب","افتح التطبيق أو الموقع الرسمي المرتبط بالمهمة التي تريد تنفيذها.","ابدأ من مصدر موثوق حتى لا تستخدم صفحة غير صحيحة."],
    ["ابحث عن الخيار المطلوب","انظر إلى القائمة الرئيسية وابحث عن كلمة قريبة من هدفك.","أسماء الخيارات تختلف من تطبيق لآخر."],
    ["نفّذ خطوة واحدة في كل مرة","اضغط الخيار المناسب، ثم اقرأ ما يظهر أمامك قبل الانتقال.","التدرج يقلل الأخطاء ويجعل المهمة أسهل."],
    ["أدخل المعلومات المطلوبة فقط","اكتب المعلومات الضرورية لإكمال المهمة، وتجنب مشاركة أي بيانات حساسة.","لا تشارك كلمات المرور أو رموز التحقق أو بيانات الدفع."],
    ["راجع ما أدخلته","تأكد من صحة الاختيارات والمعلومات قبل التأكيد.","المراجعة تمنحك فرصة لتصحيح أي خطأ."],
    ["أكمل واحفظ التأكيد","اضغط الزر النهائي المناسب، ثم احتفظ برسالة التأكيد إن ظهرت.","التأكيد يساعدك على معرفة أن المهمة اكتملت."]
  ];
  const en = [
    ["Open the right service","Open the official app or website related to your task.","Start from a trusted source."],
    ["Find the relevant option","Look through the main menu for an option related to your goal.","Labels can differ between apps."],
    ["Do one step at a time","Choose the relevant option and read the next screen before continuing.","Taking it slowly helps avoid mistakes."],
    ["Enter only the required information","Provide only what is needed to complete the task.","Never share passwords or verification codes."],
    ["Review your choices","Check the details before confirming.","This gives you a chance to correct mistakes."],
    ["Finish and keep the confirmation","Select the final action and save any confirmation shown.","A confirmation helps you know the task is complete."]
  ];
  const list = lang === "en" ? en : ar;
  if (level === "easy") return list.slice(0,5);
  if (level === "detail") return list.concat(lang === "en" ? [["Check the result","Return to the relevant page and confirm the change or result is visible.","This final check can catch an incomplete action."]] : [["تحقق من النتيجة","ارجع إلى الصفحة المرتبطة بالمهمة وتأكد أن النتيجة ظهرت.","هذه المراجعة الأخيرة تساعدك على اكتشاف أي خطوة لم تكتمل."]]);
  return list;
}

function detectType(task) {
  const t = task.toLowerCase();
  if (/بريد|ايميل|إيميل|email|gmail|outlook/.test(t)) return "email";
  if (/تحميل|تنزيل|download|file/.test(t)) return "download";
  if (/اجتماع|اجتماع فيديو|فيديو|zoom|teams|meeting/.test(t)) return "meeting";
  if (/حجز|موعد|appointment|booking/.test(t)) return "appointment";
  return "generic";
}

function makePlan(task, level, lang) {
  const type = detectType(task);
  let steps;
  if (type === "generic") steps = genericSteps(task, level, lang);
  else {
    steps = planLibrary[type].map(s => lang === "en" ? translateKnownStep(s) : s);
    if (level === "easy") steps = steps.slice(0,5);
    if (level === "detail") steps = steps.concat(lang === "en" ? [["Check the outcome","Make sure the expected result is visible.","A final check helps confirm the task is complete."]] : [["تحقق من النتيجة","تأكد من ظهور النتيجة التي كنت تتوقعها.","المراجعة الأخيرة تؤكد اكتمال المهمة."]]);
  }
  return {id:Date.now().toString(36), title:task, type, lang, level, steps, done:[], created:new Date().toISOString()};
}
function translateKnownStep(s) {
  const map = {
    "افتح تطبيق البريد الإلكتروني":["Open your email app","Open an app such as Gmail or Outlook.","This is where you create and send messages."],
    "ابدأ رسالة جديدة":["Start a new message","Choose “Compose” or “New message”.","A blank message will appear."],
    "اكتب عنوان المستلم":["Enter the recipient’s email address","Type the person’s email address in the “To” field.","This tells the service who should receive the message."],
    "اكتب موضوع الرسالة":["Add a subject","Write a short title that describes your message.","A subject helps the recipient understand the email."],
    "اكتب رسالتك":["Write your message","Type what you want to say in the main message area.","Keep your message clear and direct."],
    "راجع الرسالة ثم أرسلها":["Review and send","Check the address, subject, and message, then choose “Send”.","Reviewing helps prevent sending to the wrong person."],
    "افتح الموقع الذي يحتوي على الملف":["Open the website with the file","Use your browser to visit the trusted website where the file is located.","Make sure the website is trustworthy."],
    "ابحث عن الملف المطلوب":["Find the file","Look for the file name or the section containing it.","The file may be on a page or in a downloads list."],
    "اضغط على زر التنزيل":["Choose the download button","Look for “Download” and select it.","The download may start or ask you to confirm."],
    "اختر مكان الحفظ إذا طُلب منك":["Choose where to save it","If asked, choose a folder that is easy to find, such as Downloads.","A clear location makes the file easier to find."],
    "انتظر اكتمال التنزيل":["Wait for the download to finish","Wait until the progress indicator finishes.","Do not close the download before it completes."],
    "افتح الملف من التنزيلات":["Open the file from Downloads","Open your browser’s downloads list or the Downloads folder.","Check that it is the file you wanted."],
    "افتح رابط الاجتماع":["Open the meeting link","Select the link sent by the meeting organizer.","Make sure it came from someone or an organization you know."],
    "اسمح بفتح تطبيق الاجتماع":["Open the meeting app","If asked to open Zoom, Teams, or a browser page, choose the appropriate option.","The meeting needs a compatible app or page."],
    "راجع إعدادات الصوت والكاميرا":["Check your audio and camera","Choose the microphone and camera you want to use.","You can check these settings before joining."],
    "اكتب اسم العرض إذا طُلب":["Enter a display name if asked","Type the name you want other participants to see.","This helps others recognize you."],
    "اضغط انضمام":["Select Join","Choose “Join now” or “Join meeting”.","The organizer may need to let you in."],
    "تحقق من أنك داخل الاجتماع":["Check that you joined","You should see the meeting screen and its controls.","You can use the microphone button to mute or unmute."],
    "افتح الموقع الرسمي للجهة":["Open the official website","Enter the organization’s official address in your browser.","Avoid unknown links that request unnecessary details."],
    "ابحث عن خدمة حجز المواعيد":["Find appointment booking","Look for “Book an appointment” or “Appointments”.","It may be in the main menu."],
    "اختر نوع الخدمة":["Choose the service type","Select the service you need from the available options.","This helps show relevant appointments."],
    "اختر التاريخ والوقت":["Choose a date and time","Review the available times and select one that works for you.","Check the date and time before continuing."],
    "راجع تفاصيل الحجز":["Review the appointment details","Check the service, date, time, and required information.","Only enter sensitive details on the official site when necessary."],
    "أكد الحجز واحتفظ بالتأكيد":["Confirm and keep the confirmation","Select Confirm and save the booking number or confirmation message if shown.","You may need it later."]
  };
  return map[s[0]] || s;
}

function renderPlan(plan) {
  state.plan = plan;
  $("#resultsSection").classList.remove("hidden");
  $("#resultTitle").textContent = plan.title;
  $("#resultIntro").textContent = plan.lang === "en" ? "Follow the steps in order. You can mark each one when it is complete." : "اتبع الخطوات بالترتيب، ويمكنك تحديد كل خطوة بعد الانتهاء منها.";
  $("#stepsList").innerHTML = "";
  plan.steps.forEach((s,i) => {
    const done = plan.done.includes(i);
    const card = document.createElement("article");
    card.className = "step-card" + (done ? " done" : "");
    card.innerHTML = `<div class="step-number">${done ? "✓" : String(i+1).padStart(2,"0")}</div><div class="step-main"><h3></h3><p></p><div class="step-why"></div></div><input class="step-check" type="checkbox" aria-label="${plan.lang==="en"?"Mark step complete":"تحديد الخطوة كمكتملة"}" ${done?"checked":""}></input>`;
    card.querySelector("h3").textContent = s[0];
    card.querySelector("p").textContent = s[1];
    card.querySelector(".step-why").textContent = (plan.lang === "en" ? "Why this matters: " : "لماذا هذه الخطوة؟ ") + s[2];
    card.querySelector("input").addEventListener("change", e => {
      if(e.target.checked && !plan.done.includes(i)) plan.done.push(i);
      if(!e.target.checked) plan.done = plan.done.filter(x=>x!==i);
      renderPlan(plan);
    });
    $("#stepsList").appendChild(card);
  });
  updateProgress();
  $("#answerBox").classList.add("hidden");
  $("#resultsSection").scrollIntoView({behavior:"smooth",block:"start"});
}
function updateProgress() {
  const p=state.plan;if(!p)return;
  const total=p.steps.length,done=p.done.length;
  $("#progressText").textContent=p.lang==="en"?`${done} of ${total} completed`:`${done} من ${total}`;
  $("#progressBar").style.width=(total?done/total*100:0)+"%";
}
function getSaved(){try{return JSON.parse(localStorage.getItem("simpleAccessPlans")||"[]")}catch{return []}}
function setSaved(list){localStorage.setItem("simpleAccessPlans",JSON.stringify(list))}
function renderSaved(){
  const list=getSaved();$("#savedCount").textContent=list.length;const host=$("#savedList");host.innerHTML="";
  if(!list.length){host.innerHTML=`<div class="empty-state"><span>▤</span><strong>${state.lang==="en"?"No saved plans yet":"لا توجد خطط محفوظة بعد"}</strong><p>${state.lang==="en"?"Saved plans will appear here.":"عندما تحفظ خطة، ستجدها هنا لتعود إليها وقتما تشاء."}</p></div>`;return}
  list.forEach((p,i)=>{
    const el=document.createElement("div");el.className="saved-item";
    const info=document.createElement("div");const title=document.createElement("strong");title.textContent=p.title;const small=document.createElement("small");small.textContent=new Date(p.created).toLocaleDateString(p.lang==="en"?"en":"ar-EG");info.append(title,small);
    const actions=document.createElement("div");actions.className="saved-actions";
    const open=document.createElement("button");open.textContent=state.lang==="en"?"Open":"فتح";open.onclick=()=>renderPlan(p);
    const del=document.createElement("button");del.textContent=state.lang==="en"?"Delete":"حذف";del.onclick=()=>{const now=getSaved();now.splice(i,1);setSaved(now);renderSaved()};
    actions.append(open,del);el.append(info,actions);host.append(el);
  });
}
function generate(){
  const task=$("#taskInput").value.trim();
  if(!task){$("#taskInput").focus();$("#taskInput").setCustomValidity(state.lang==="en"?"Please describe a task first.":"اكتب وصف المهمة أولًا.");$("#taskInput").reportValidity();return}
  $("#taskInput").setCustomValidity("");
  renderPlan(makePlan(task,$("#levelSelect").value,$("#outputLang").value));
}
function answerQuestion(){
  const q=$("#questionInput").value.trim();if(!q||!state.plan)return;
  const n=Number((q.match(/\d+/)||[])[0]);
  let answer;
  if(n>=1&&n<=state.plan.steps.length){const s=state.plan.steps[n-1];answer=state.plan.lang==="en"?`Step ${n}: ${s[0]}. ${s[1]} Why: ${s[2]}`:`الخطوة ${n}: ${s[0]}. ${s[1]} والسبب: ${s[2]}`;}
  else if(/يعني|معنى|what|mean|explain|توضيح|أفهم|افهم/i.test(q)){answer=state.plan.lang==="en"?"Try reading the step slowly, then do only the action described in it. If a button has a different name on your screen, look for the option with the closest meaning.":"اقرأ الخطوة بهدوء، ونفّذ المطلوب منها فقط. إذا كان اسم الزر مختلفًا عندك، فابحث عن خيار يحمل معنى قريبًا.";}
  else {answer=state.plan.lang==="en"?"I can explain a numbered step. Try entering its number, such as 2. This local demo cannot inspect your screen or a specific website.":"أستطيع توضيح خطوة محددة. جرّب كتابة رقمها مثل 2. هذا الإصدار المحلي لا يستطيع رؤية شاشتك أو فحص موقع بعينه.";}
  $("#answerBox").textContent=answer;$("#answerBox").classList.remove("hidden");
}
function setLanguage(lang){
  state.lang=lang;document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.innerHTML=translations[lang][key]});
  document.querySelectorAll("[data-placeholder]").forEach(el=>el.placeholder=translations[lang][el.dataset.placeholder]);
  $("#languageBtn").textContent=lang==="ar"?"English":"العربية";
  $("#outputLang").value=lang;renderSaved();
  if(state.plan) renderPlan(state.plan);
}
$("#generateBtn").addEventListener("click",generate);
$("#taskInput").addEventListener("input",()=>{$("#charCount").textContent=`${$("#taskInput").value.length} / 500`});
document.querySelectorAll("[data-example]").forEach(b=>b.addEventListener("click",()=>{$("#taskInput").value=examples[b.dataset.example][state.lang];$("#charCount").textContent=`${$("#taskInput").value.length} / 500`;$("#taskInput").focus()}));
$("#saveBtn").addEventListener("click",()=>{if(!state.plan)return;const list=getSaved();list.unshift({...state.plan,done:[...state.plan.done]});setSaved(list.slice(0,30));renderSaved();$("#saveBtn").textContent=state.lang==="en"?"✓ Saved":"✓ تم الحفظ"});
$("#printBtn").addEventListener("click",()=>window.print());
$("#askBtn").addEventListener("click",answerQuestion);
$("#questionInput").addEventListener("keydown",e=>{if(e.key==="Enter")answerQuestion()});
$("#languageBtn").addEventListener("click",()=>setLanguage(state.lang==="ar"?"en":"ar"));
$("#contrastBtn").addEventListener("click",()=>{state.contrast=!state.contrast;document.body.classList.toggle("high-contrast",state.contrast);$("#contrastBtn").setAttribute("aria-pressed",String(state.contrast))});
$("#fontBtn").addEventListener("click",()=>{state.large=!state.large;document.body.classList.toggle("large-text",state.large);$("#fontBtn").textContent=state.large?"A−":"A+"});
renderSaved();
