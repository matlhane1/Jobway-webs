const fs = require('fs');

const provinces = [
  ["gauteng","Gauteng", ["Pretoria","Johannesburg","Centurion"]],
  ["limpopo","Limpopo", ["Polokwane","Mankweng","Tzaneen"]],
  ["western-cape","Western Cape", ["Cape Town","Stellenbosch","Paarl"]],
  ["mpumalanga","Mpumalanga", ["Mbombela","Witbank","Middelburg"]],
  ["kwazulu-natal","KwaZulu-Natal", ["Durban","Pietermaritzburg","Newcastle"]],
  ["northern-cape","Northern Cape", ["Kimberley","Upington"]],
  ["eastern-cape","Eastern Cape", ["Gqeberha","East London","Mthatha"]],
  ["north-west","North West", ["Mahikeng","Rustenburg","Potchefstroom"]],
  ["free-state","Free State", ["Bloemfontein","Welkom","Sasolburg"]],
];

// slug, display name, keywords to match jobs in Supabase
const categories = [
  ["security","Security Jobs", "security guard"],
  ["cleaning","Cleaning Jobs", "clean"],
  ["retail","Retail Jobs", "retail shop store"],
  ["hospitality-tourism","Hospitality & Tourism Jobs", "hospitality waiter waitress hotel"],
  ["receptionist","Receptionist Jobs", "receptionist reception"],
  ["call-center","Call Centre Jobs", "call centre center customer"],
  ["customer-care","Customer Care Jobs", "customer care support"],
  ["administration","Administration Jobs", "admin administration office clerk"],
  ["sales","Sales Jobs", "sales"],
  ["engineering","Engineering Jobs", "engineering engineer technician"],
  ["mining","Mining Jobs", "mining mine"],
  ["manager","Manager Jobs", "manager supervisor"],
  ["accountant","Accountant Jobs", "accountant accounting finance"],
  ["construction","Construction Jobs", "construction builder bricklayer"],
  ["general-worker","General Worker Jobs", "general worker labourer warehouse"],
  ["driver","Driver Jobs", "driver driving"],
  ["cashier","Cashier Jobs", "cashier checkout"],
  ["it","IT & Tech Jobs", "it developer tech software"],
  ["education","Teaching & Education Jobs", "teacher teaching education"],
  ["healthcare","Healthcare & Nursing Jobs", "nurse healthcare caregiver"],
  ["learnership","Learnerships", "learnership learner"],
  ["internship","Internships", "internship intern graduate"],
  ["no-experience","No Experience Jobs", "no experience entry"],
];

const SUPABASE_URL = 'https://dmxumcjeetphwzvgzzuk.supabase.co';
const SUPABASE_KEY = 'sb_publishable_AU4KIOG0oHh5NLK7hv1iEg_oYIrIM3-';

function pageTemplate(pSlug, pName, cities, cSlug, cName, keyword) {
  const title = `${cName} in ${pName} | Apply Now | JobWay.co.za`;
  const desc = `Find latest ${cName.toLowerCase()} in ${pName} - ${cities.join(', ')}. Hiring now, verified employers, no fees to apply. Upload your CV once and apply on JobWay.co.za`;
  const canonical = `https://www.jobway.co.za/jobs/${pSlug}/${cSlug}/`;
  const cityLinks = cities.map(city => `<a class="chip" href="/jobs.html?loc=${encodeURIComponent(city)}">${cName} in ${city}</a>`).join('');
  const otherCats = categories.slice(0, 8).map(([s, n]) => `<a class="chip" href="/jobs/${pSlug}/${s}/">${n} in ${pName}</a>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${canonical}" />
<meta name="robots" content="index,follow,max-image-preview:large" />
<meta property="og:type" content="website" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${desc}" />
<meta property="og:url" content="${canonical}" />
<!-- Google tag (gtag.js) - JobWay GA4 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-49G5E50780"><\/script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-49G5E50780');<\/script>
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "${title}",
  "url": "${canonical}",
  "description": "${desc}",
  "inLanguage": "en-ZA",
  "isPartOf": { "@type": "WebSite", "name": "JobWay", "url": "https://www.jobway.co.za/" },
  "about": { "@type": "ItemList", "name": "${cName} in ${pName}" }
}
</script>
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Arial,sans-serif;background:#0F2835;color:#fff}
.header{background:#0A1F2E;padding:12px 14px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1a3a4a;position:sticky;top:0;z-index:10}
.logo{font-weight:900;color:#01F9C6;font-size:20px;cursor:pointer;text-decoration:none}
.btn{border:0;border-radius:20px;padding:10px 14px;font-weight:800;font-size:12px;cursor:pointer;text-decoration:none;display:inline-block}
.btn-dark{background:#1A3E52;color:#A8C8D0}.btn-green{background:#01F9C6;color:#0A1F2E}
.container{max-width:650px;margin:0 auto;padding:12px}
.hero{background:#11283A;border:1px solid rgba(1,249,198,.25);border-radius:12px;padding:16px;margin:10px 0}
.hero h1{font-size:22px;line-height:1.3}.hero p{color:#A8C8D0;font-size:13px;line-height:1.6;margin-top:8px}
.chip{display:inline-block;background:#0F2230;border:1px solid #25475A;color:#A8C8D0;padding:7px 11px;border-radius:20px;font-size:12px;margin:4px 4px 0 0;text-decoration:none}
.chip:hover{border-color:#01F9C6;color:#fff}
.card{background:#11283A;border:1px solid #1e4a4a;border-radius:14px;padding:14px;margin:10px 0}
.card h3{font-size:16px;line-height:1.3}.card p{color:#8DB0BF;font-size:12px;margin:5px 0}
.badge{display:inline-block;background:#0F2230;color:#A8C8D0;padding:5px 9px;border-radius:20px;font-size:11px;margin:3px 2px}
.badge-green{color:#01F9C6}
.btn-apply{background:#01F9C6;color:#08231C;border:0;border-radius:20px;padding:12px;font-weight:900;width:100%;font-size:13px;margin-top:8px;cursor:pointer}
.section{margin:16px 0}.section h2{font-size:16px;margin-bottom:8px}
.footer{color:#8DB0BF;font-size:12px;text-align:center;padding:20px;line-height:1.8}
.footer a{color:#01F9C6;text-decoration:none}
</style>
</head>
<body>
<div class="header"><a class="logo" href="/index.html">JobWay</a><div><a class="btn btn-dark" href="/index.html">Home</a> <a class="btn btn-green" href="/jobs.html">All Jobs</a></div></div>
<div class="container">
<div class="hero">
<h1>${cName} in ${pName}</h1>
<p>Find ${cName.toLowerCase()} in ${pName} hiring now in ${cities.join(', ')}. Verified employers, never pay to apply. Upload your CV once and apply in 60 seconds on JobWay.</p>
<div style="margin-top:10px"><a class="btn btn-green" href="/jobs.html">Browse All Jobs →</a> <a class="btn btn-dark" href="/track-applications.html">Track My Applications</a></div>
</div>

<div class="section"><h2>Latest ${cName} in ${pName}</h2><div id="count" style="font-size:12px;color:#8DB0BF">Loading jobs...</div><div id="list"></div></div>

<div class="section"><h2>Popular Cities</h2>${cityLinks}</div>
<div class="section"><h2>More Jobs in ${pName}</h2>${otherCats}</div>
<div class="section"><p style="font-size:13px;color:#A8C8D0;line-height:1.6">Looking for ${cName.toLowerCase()} in ${pName}? JobWay lists new vacancies daily from verified employers in ${cities.join(', ')} and across ${pName}. No agency fees. No scam jobs asking for money.</p><p style="margin-top:10px"><a href="/jobs/${pSlug}/" style="color:#01F9C6">← Back to all jobs in ${pName}</a> &nbsp;|&nbsp; <a href="/jobs.html" style="color:#01F9C6">All Jobs in South Africa →</a></p></div>
</div>
<div class="footer">© 2026 JobWay.co.za • Made for Mzansi • <a href="/privacy.html">Privacy</a> • <a href="/terms.html">Terms</a></div>

<script>
var PROVINCE = "${pName}";
var KEYWORD = "${keyword}";
var SUPABASE_URL = "${SUPABASE_URL}";
var SUPABASE_KEY = "${SUPABASE_KEY}";
function esc(v){return String(v||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function load(){
  var xhr = new XMLHttpRequest();
  xhr.open('GET', SUPABASE_URL + '/rest/v1/jobs?select=*&order=created_at.desc&limit=200', true);
  xhr.setRequestHeader('apikey', SUPABASE_KEY);
  xhr.setRequestHeader('Authorization','Bearer '+SUPABASE_KEY);
  xhr.onreadystatechange = function(){
    if(xhr.readyState!==4) return;
    var list = document.getElementById('list');
    var count = document.getElementById('count');
    if(xhr.status!==200){ list.innerHTML='<div class="card">Could not load jobs. <a href="/jobs.html" style="color:#01F9C6">Browse all jobs →</a></div>'; return; }
    try{
      var rows = JSON.parse(xhr.responseText);
      var words = KEYWORD.toLowerCase().split(' ');
      var filtered = rows.filter(function(j){
        var hay = ((j.title||'')+' '+(j.company_name||j.company||'')+' '+(j.category||'')+' '+(j.description||'')).toLowerCase();
        var loc = ((j.location||'')+' '+(j.province||'')).toLowerCase();
        if(loc.indexOf(PROVINCE.toLowerCase())===-1 && loc.indexOf('${pSlug}')===-1) return false;
        return words.some(function(w){ return hay.indexOf(w)>-1; });
      });
      if(!filtered.length){
        count.textContent = 'No live '+KEYWORD+' jobs in '+PROVINCE+' right now — new jobs added daily.';
        list.innerHTML = '<div class="card"><p>Be first to apply when new jobs drop.</p><a class="btn btn-green" href="/jobs.html" style="display:block;text-align:center;margin-top:8px">Browse All Jobs in SA →</a></div>';
        return;
      }
      count.textContent = filtered.length + ' ${cName.toLowerCase()} found in ' + PROVINCE;
      var html='';
      filtered.slice(0,20).forEach(function(j){
        html += '<div class="card"><h3>'+esc(j.title||'Job')+'</h3><p>'+esc(j.company_name||j.company||'')+' • '+esc(j.location||j.province||'')+'</p><div><span class="badge badge-green">Verified</span><span class="badge">'+esc(j.job_type||j.type||'Full-time')+'</span></div><button class="btn-apply" onclick="location.href=\\'/jobs.html\\'">Apply Now →</button></div>';
      });
      list.innerHTML = html;
    }catch(e){ list.innerHTML='<div class="card">Could not load jobs. <a href="/jobs.html" style="color:#01F9C6">Browse all jobs →</a></div>'; }
  };
  xhr.send();
}
load();
<\/script>
</body>
</html>`;
}

// 1. Generate 207 province x category pages
provinces.forEach(([pSlug,pName,cities]) => {
  categories.forEach(([cSlug,cName,keyword]) => {
    const dir = `jobs/${pSlug}/${cSlug}`;
    fs.mkdirSync(dir, {recursive:true});
    fs.writeFileSync(`${dir}/index.html`, pageTemplate(pSlug,pName,cities,cSlug,cName,keyword));
  });
});

// 2. Generate 9 province hub pages (fixes the broken /jobs/gauteng/ links)
provinces.forEach(([pSlug,pName,cities]) => {
  const links = categories.map(([s,n]) => `<a class="chip" href="/jobs/${pSlug}/${s}/">${n} in ${pName}</a>`).join('');
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Jobs in ${pName} | JobWay.co.za</title><meta name="description" content="Find jobs in ${pName} - ${cities.join(', ')}. Hiring now on JobWay.co.za"><link rel="canonical" href="https://www.jobway.co.za/jobs/${pSlug}/" /><style>body{font-family:Arial;background:#0F2835;color:#fff;padding:20px;max-width:650px;margin:0 auto}a{color:#01F9C6}.chip{display:inline-block;background:#11283A;border:1px solid #25475A;padding:8px 12px;border-radius:20px;margin:4px;text-decoration:none;color:#fff;font-size:13px}</style></head><body><h1>Jobs in ${pName}</h1><p style="color:#A8C8D0">Browse jobs in ${cities.join(', ')} and across ${pName}.</p><div>${links}</div><p style="margin-top:20px"><a href="/jobs.html">← All Jobs in South Africa</a></p></body></html>`;
  fs.mkdirSync(`jobs/${pSlug}`, {recursive:true});
  fs.writeFileSync(`jobs/${pSlug}/index.html`, html);
});

console.log("DONE - 207 job pages + 9 province pages = 216 pages created!");
