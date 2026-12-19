const matches = [
  {league:"egypt", competition:"الدوري المصري", home:"الأهلي", away:"الزمالك", homeIcon:"🔴", awayIcon:"⚪", score:"— : —", time:"20:00", status:"upcoming", statusAr:"قادمة", statusEn:"UPCOMING"},
  {league:"england", competition:"الدوري الإنجليزي", home:"ليفربول", away:"مانشستر سيتي", homeIcon:"🔴", awayIcon:"🔵", score:"— : —", time:"18:30", status:"upcoming", statusAr:"قادمة", statusEn:"UPCOMING"},
  {league:"europe", competition:"دوري أبطال أوروبا", home:"ريال مدريد", away:"بايرن ميونخ", homeIcon:"⚪", awayIcon:"🔴", score:"— : —", time:"22:00", status:"upcoming", statusAr:"قادمة", statusEn:"UPCOMING"},
  {league:"england", competition:"الدوري الإنجليزي", home:"أرسنال", away:"تشيلسي", homeIcon:"🔴", awayIcon:"🔵", score:"2 : 1", time:"75'", status:"live", statusAr:"مباشر", statusEn:"LIVE"}
];
let language = "ar";
let selectedLeague = "all";

const translations = {
  ar:{nav_matches:"المباريات",nav_leagues:"البطولات",nav_news:"الأخبار",contact:"تواصل معنا",hero_tag:"كل الكورة في مكان واحد",hero_title_1:"عيش أجواء",hero_desc:"تابع جدول المباريات والنتائج وأهم أخبار كرة القدم، بتجربة سريعة وواضحة على كل أجهزتك.",hero_cta:"شوف مباريات اليوم",today_kicker:"على مدار اليوم",today_title:"مباريات اليوم",all:"الكل",egypt:"مصر",england:"إنجلترا",europe:"أوروبا",demo_note:"بيانات تجريبية قابلة للتعديل",leagues_kicker:"تابع منافساتك المفضلة",leagues_title:"أبرز البطولات",premier_egypt:"الدوري المصري",premier_england:"الدوري الإنجليزي",la_liga:"الدوري الإسباني",champions:"دوري أبطال أوروبا",news_kicker:"من عالم المستديرة",news_title:"آخر الأخبار",news_empty_title:"مساحتك للأخبار الرياضية",news_empty_desc:"أضف هنا أخبارًا أصلية من إعدادك أو روابط لمصادر مرخصة مع ذكر المصدر.",footer_text:"منصة رياضية لمتابعة النتائج والأخبار. لا نقدم بثًا غير مرخص للمباريات.",league:"البطولة",time:"التوقيت"},
  en:{nav_matches:"Matches",nav_leagues:"Leagues",nav_news:"News",contact:"Contact",hero_tag:"ALL FOOTBALL IN ONE PLACE",hero_title_1:"FEEL THE",hero_desc:"Follow fixtures, scores and the biggest football stories in a fast, clear experience on every device.",hero_cta:"View today's matches",today_kicker:"FOLLOW THE ACTION",today_title:"Today's Matches",all:"All",egypt:"Egypt",england:"England",europe:"Europe",demo_note:"Sample data — edit before launch",leagues_kicker:"FOLLOW YOUR FAVORITES",leagues_title:"Featured Leagues",premier_egypt:"Egyptian Premier League",premier_england:"Premier League",la_liga:"La Liga",champions:"UEFA Champions League",news_kicker:"FROM THE FOOTBALL WORLD",news_title:"Latest News",news_empty_title:"Your sports news space",news_empty_desc:"Publish original reporting or link to licensed sources and credit them.",footer_text:"A sports platform for scores and news. We do not provide unauthorized match streams.",league:"Competition",time:"Kick-off"}
};

function renderMatches(){
  const list=document.getElementById("matchList");
  const visible=matches.filter(m=>selectedLeague==="all"||m.league===selectedLeague);
  list.innerHTML=visible.map(m=>`
    <article class="match-card">
      <div class="match-meta"><span>${language==="ar"?m.competition:({egypt:"Egyptian Premier League",england:"Premier League",europe:"UEFA Champions League"}[m.league])}</span><span class="status ${m.status==="live"?"":"upcoming"}">${m.status==="live"?(language==="ar"?"● "+m.statusAr:"● "+m.statusEn):(language==="ar"?m.statusAr:m.statusEn)}</span></div>
      <div class="teams">
        <div><div class="team-badge">${m.homeIcon}</div><div class="team-name">${m.home}</div></div>
        <div>${m.status==="live"?`<div class="score">${m.score}</div>`:`<div class="match-time">${m.time}</div>`}</div>
        <div><div class="team-badge">${m.awayIcon}</div><div class="team-name">${m.away}</div></div>
      </div>
      <div class="match-foot"><span>${language==="ar"?"المصدر: بيانات تجريبية":"Source: sample data"}</span><span>${language==="ar"?"تفاصيل المباراة قريبًا":"Match details coming soon"}</span></div>
    </article>`).join("");
  if(!visible.length) list.innerHTML=`<p class="small-note">${language==="ar"?"لا توجد مباريات في هذا القسم حاليًا.":"No matches in this category yet."}</p>`;
}
function setLanguage(next){
  language=next;
  document.documentElement.lang=next;
  document.documentElement.dir=next==="ar"?"rtl":"ltr";
  document.getElementById("langToggle").textContent=next==="ar"?"EN":"عربي";
  document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[next][key])el.textContent=translations[next][key]});
  renderMatches();
}
document.getElementById("langToggle").addEventListener("click",()=>setLanguage(language==="ar"?"en":"ar"));
document.getElementById("leagueFilters").addEventListener("click",e=>{
  const btn=e.target.closest("button[data-league]");if(!btn)return;
  selectedLeague=btn.dataset.league;
  document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));
  renderMatches();
});
const now=new Date();
document.getElementById("todayDate").textContent=new Intl.DateTimeFormat("ar-EG",{weekday:"short",day:"numeric",month:"short"}).format(now);
document.getElementById("year").textContent=now.getFullYear();
renderMatches();
