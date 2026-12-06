const fs = require('fs');

// 27 CITIES - FINAL LIST - PRIVATE COMPANIES ONLY, NO GOVERNMENT
// [province-slug, Province Name, city-slug, City Name]
const cities = [
  // 1-9 - YOUR NEW LIST
  ["gauteng","Gauteng","johannesburg","Johannesburg"],
  ["gauteng","Gauteng","pretoria","Pretoria"],
  ["gauteng","Gauteng","ekurhuleni","Ekurhuleni"],
  ["gauteng","Gauteng","midrand","Midrand"],
  ["gauteng","Gauteng","vereeniging","Vereeniging"],
  ["limpopo","Limpopo","polokwane","Polokwane"],
  ["limpopo","Limpopo","tzaneen","Tzaneen"],
  ["limpopo","Limpopo","thohoyandou","Thohoyandou"],
  ["limpopo","Limpopo","mokopane","Mokopane"],
  // 10-27 - YOUR PREVIOUS LIST
  ["mpumalanga","Mpumalanga","mbombela","Mbombela"],
  ["mpumalanga","Mpumalanga","emalahleni","Emalahleni"],
  ["mpumalanga","Mpumalanga","secunda","Secunda"],
  ["north-west","North West","rustenburg","Rustenburg"],
  ["north-west","North West","mahikeng","Mahikeng"],
  ["north-west","North West","potchefstroom","Potchefstroom"],
  ["free-state","Free State","bloemfontein","Bloemfontein"],
  ["free-state","Free State","welkom","Welkom"],
  ["kwazulu-natal","KwaZulu-Natal","durban","Durban"],
  ["kwazulu-natal","KwaZulu-Natal","pietermaritzburg","Pietermaritzburg"],
  ["kwazulu-natal","KwaZulu-Natal","richards-bay","Richards Bay"],
  ["eastern-cape","Eastern Cape","gqeberha","Gqeberha"],
  ["eastern-cape","Eastern Cape","east-london","East London"],
  ["eastern-cape","Eastern Cape","mthatha","Mthatha"],
  ["western-cape","Western Cape","cape-town","Cape Town"],
  ["western-cape","Western Cape","george","George"],
  ["northern-cape","Northern Cape","kimberley","Kimberley"],
  ["northern-cape","Northern Cape","upington","Upington"],
];

const categories = [
  ["security","Security Jobs"],["cleaning","Cleaning Jobs"],["retail","Retail Jobs"],
  ["hospitality-tourism","Hospitality & Tourism Jobs"],["receptionist","Receptionist Jobs"],
  ["call-center","Call Centre Jobs"],["customer-care","Customer Care Jobs"],
  ["administration","Administration Jobs"],["sales","Sales Jobs"],["engineering","Engineering Jobs"],
  ["mining","Mining Jobs"],["manager","Manager Jobs"],["accountant","Accountant Jobs"],
  ["construction","Construction Jobs"],["general-worker","General Worker Jobs"],
  ["driver","Driver Jobs"],["cashier","Cashier Jobs"],["it","IT & Tech Jobs"],
  ["education","Teaching & Education Jobs"],["healthcare","Healthcare & Nursing Jobs"],
  ["learnership","Learnerships"],["internship","Internships"],["no-experience","No Experience Jobs"],
];

cities.forEach(([pSlug,pName,cSlug,cName]) => {
  const dir = `jobs/${pSlug}/${cSlug}`;
  fs.mkdirSync(dir, {recursive:true});
  const catLinks = categories.map(([s,n]) => `<a class="chip" href="/jobs/${pSlug}/${s}/">${n} in ${pName}</a>`).join('');
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Jobs in ${cName}, ${pName} | Private Companies Only | JobWay.co.za</title>
<meta name="description" content="Find jobs in ${cName}, ${pName} from private companies only. No government jobs. Hiring now in ${cName}. Apply in 60 seconds on JobWay.co.za">
<link rel="canonical" href="https://www.jobway.co.za/jobs/${pSlug}/${cSlug}/" />
<style>body{font-family:Arial;background:#0F2835;color:#fff;margin:0;padding:0}.top{background:#0A1F2E;padding:12px 14px;display:flex;justify-content:space-between}.logo{color:#01F9C6;font-weight:900;text-decoration:none}.wrap{max-width:650px;margin:0 auto;padding:14px}.hero{background:#11283A;border:1px solid rgba(1,249,198,.25);border-radius:12px;padding:16px}.hero h1{font-size:22px}.hero p{color:#A8C8D0;font-size:13px;line-height:1.6;margin-top:8px}.chip{display:inline-block;background:#0F2230;border:1px solid #25475A;color:#A8C8D0;padding:7px 11px;border-radius:20px;font-size:12px;margin:4px 4px 0 0;text-decoration:none}.btn{background:#01F9C6;color:#0A1F2E;padding:10px 14px;border-radius:20px;font-weight:800;font-size:12px;text-decoration:none;display:inline-block}.card{background:#11283A;border:1px solid #1e4a4a;border-radius:14px;padding:14px;margin:10px 0}.card h3{font-size:15px}.card p{color:#8DB0BF;font-size:12px}.btn-apply{background:#01F9C6;color:#08231C;border:0;border-radius:20px;padding:12px;font-weight:900;width:100%;margin-top:8px;cursor:pointer}</style>
</head><body>
<div class="top"><a class="logo" href="/index.html">JobWay</a><a class="btn" href="/jobs.html">All Jobs</a></div>
<div class="wrap"><div class="hero"><h1>Jobs in ${cName}, ${pName}</h1><p>Find jobs in ${cName} from private companies only. No government jobs. Verified employers, no fees to apply. Upload your CV once and apply in 60 seconds.</p><div style="margin-top:10px"><a class="btn" href="/jobs.html?loc=${encodeURIComponent(cName)}">Browse Jobs in ${cName} →</a></div></div>
<div style="margin:16px 0"><h2 style="font-size:16px">Latest Jobs in ${cName}</h2><div id="count" style="font-size:12px;color:#8DB0BF">Loading...</div><div id="list"></div></div>
<div><h2 style="font-size:16px">Browse by Category in ${pName}</h2>${catLinks}</div>
<p style="margin-top:16px"><a href="/jobs/${pSlug}/" style="color:#01F9C6">← All jobs in ${pName}</a> | <a href="/jobs.html" style="color:#01F9C6">All Jobs in SA →</a></p></div>
<script>
var CITY="${cName}";var SUPABASE_URL='https://dmxumcjeetphwzvgzzuk.supabase.co';var SUPABASE_KEY='sb_publishable_AU4KIOG0oHh5NLK7hv1iEg_oYIrIM3-';
function esc(v){return String(v||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
var xhr=new XMLHttpRequest();xhr.open('GET',SUPABASE_URL+'/rest/v1/jobs?select=*&order=created_at.desc&limit=200',true);xhr.setRequestHeader('apikey',SUPABASE_KEY);xhr.setRequestHeader('Authorization','Bearer '+SUPABASE_KEY);
xhr.onreadystatechange=function(){if(xhr.readyState!==4)return;var list=document.getElementById('list');var count=document.getElementById('count');if(xhr.status!==200){list.innerHTML='<div class="card">Could not load jobs. <a href="/jobs.html" style="color:#01F9C6">Browse all →</a></div>';return;}
try{var rows=JSON.parse(xhr.responseText);var filtered=rows.filter(function(j){var loc=((j.location||'')+' '+(j.province||'')).toLowerCase();return loc.indexOf(CITY.toLowerCase())>-1;});
if(!filtered.length){count.textContent='No live jobs in '+CITY+' right now - new jobs added daily.';list.innerHTML='<div class="card"><p>Be first when new jobs drop in '+CITY+'.</p></div>';return;}
count.textContent=filtered.length+' jobs found in '+CITY;var h='';filtered.slice(0,20).forEach(function(j){h+='<div class="card"><h3>'+esc(j.title||'Job')+'</h3><p>'+esc(j.company_name||j.company||'')+' • '+esc(j.location||'')+'</p><button class="btn-apply" onclick="location.href=\\'/jobs.html\\'">Apply Now →</button></div>';});list.innerHTML=h;}catch(e){list.innerHTML='<div class="card">Could not load jobs.</div>';}};
xhr.send();
</script></body></html>`;
  fs.writeFileSync(`${dir}/index.html`, html);
});

console.log("DONE - 27 city pages created - Private companies only, NO government!");
