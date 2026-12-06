const fs = require('fs');

const industries = [
  // Your original 13 - FIXED
  ["engineering", "Engineering Companies", "engineers, technicians, artisans, electricians", "Manufacturing, construction & plant"],
  ["accounting", "Accounting & Finance Firms", "accountants, bookkeepers, auditors, payroll", "Audit, tax, payroll & bookkeeping"],
  ["banking", "Banks & Financial Services", "bank tellers, loan officers, credit analysts", "Banking, insurance, fintech"],
  ["mining", "Mining Companies", "miners, blasters, safety officers, geologists", "Platinum, coal, gold, chrome mines"],
  ["retail-wholesale", "Retail & Wholesale Shops", "cashiers, store managers, merchandisers", "Supermarkets, clothing, hardware"],
  ["logistics-warehouse", "Logistics & Warehouse Companies", "drivers, forklift, warehouse, courier", "Transport, warehousing, delivery"],
  ["manufacturing-fmcg", "Manufacturing & FMCG", "packers, machine operators, QA, sales reps", "Food, beverage, FMCG factories"],
  ["construction", "Construction Companies", "builders, plumbers, general workers, site managers", "Building, civils, renovations"],
  ["bpo-call-centers", "BPO & Call Centers", "call centre agents, customer care, sales", "BPO, outbound, customer support"],
  ["hospitality-tourism", "Hospitality & Tourism", "waiters, chefs, housekeeping, front desk", "Hotels, restaurants, lodges"],
  ["administration", "Administration & Professional Services", "admin, receptionist, PA, office manager", "Offices, law firms, consultancies"],
  ["insurance", "Insurance Companies", "insurance brokers, claims, underwriters", "Life, short-term, medical insurance"],
  ["security-cleaning", "Security & Cleaning Companies", "security guards, cleaners, supervisors", "Guarding, cleaning, facilities"],

  // 12 NEW - The ones you missed
  ["information-technology", "Information Technology Companies", "developers, IT support, network engineers, data analysts", "Software, IT support, cybersecurity, data"],
  ["telecommunications", "Telecommunications Companies", "field technicians, fibre installers, sales agents, network engineers", "Fibre, mobile, ISP, call centre support"],
  ["healthcare", "Healthcare & Medical", "nurses, caregivers, pharmacists, receptionists", "Clinics, hospitals, pharmacies, home care"],
  ["education", "Education & Training", "teachers, tutors, facilitators, admin staff", "Schools, colleges, ECD, training centres"],
  ["government-ngo", "Government & NGO", "field workers, admin, project coordinators, drivers", "Municipalities, NPOs, community projects"],
  ["agriculture", "Agriculture & Farming", "farm workers, packers, drivers, farm managers", "Farms, packhouses, agri-processing"],
  ["automotive", "Automotive & Motor Industry", "mechanics, panel beaters, sales executives, drivers", "Dealerships, workshops, fitment centres"],
  ["real-estate", "Real Estate Agencies", "agents, admin, property managers, receptionists", "Rentals, sales, property management"],
  ["legal", "Legal Firms", "paralegals, legal secretaries, attorneys, receptionists", "Law firms, conveyancing, litigation"],
  ["marketing-media", "Marketing & Media", "designers, social media managers, sales reps, content creators", "Agencies, radio, print, digital"],
  ["energy", "Energy & Renewable Energy", "solar installers, electricians, technicians, sales reps", "Solar, electrical, renewable projects"],
  ["cleaning", "Cleaning Companies", "cleaners, supervisors, housekeeping, window cleaners", "Office cleaning, domestic, industrial cleaning"],
];

industries.forEach(([slug, title, roles, examples]) => {
  const path = `employers/${slug}`;
  fs.mkdirSync(path, {recursive:true});
  const shortTitle = title.replace(' Companies','').replace(' Firms','').replace(' Shops','').replace(' & Medical','').replace(' & Training','');
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hire ${shortTitle} Staff from R299 | JobWay.co.za</title>
<meta name="description" content="Are you a ${title.toLowerCase()} looking to hire ${roles}? Post jobs from R299. Get CVs on WhatsApp in 24h. Branded company page. POPIA compliant. JobWay.co.za">
<link rel="canonical" href="https://www.jobway.co.za/employers/${slug}/" />
<style>body{background:#0a1a2a;color:#fff;font-family:Inter,Arial;margin:0;padding:20px;max-width:700px;margin:0 auto}.badge{display:inline-block;background:#132a3d;color:#8aa0b5;padding:6px 12px;border-radius:20px;font-size:12px;margin:4px}.card{background:#112233;border:1px solid #1e3a4f;border-radius:16px;padding:20px;margin:16px 0}.card.popular{border:1px solid #00e6b0}.teal{color:#00e6b0;font-size:12px;font-weight:700}.price{font-size:28px;font-weight:800}.btn{display:block;text-align:center;padding:14px;border-radius:30px;font-weight:700;text-decoration:none;margin-top:16px}.btn-teal{background:#00e6b0;color:#0a1a2a}.btn-white{background:#fff;color:#0a1a2a}.check{color:#00e6b0}a{color:#00e6b0}</style>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
{"@type":"ListItem","position":1,"name":"Home","item":"https://www.jobway.co.za/"},
{"@type":"ListItem","position":2,"name":"For Employers","item":"https://www.jobway.co.za/pricing.html"},
{"@type":"ListItem","position":3,"name":"${title}","item":"https://www.jobway.co.za/employers/${slug}/"}
]}
</script>
</head>
<body>
<nav><a href="/index.html">Home</a> / <a href="/pricing.html">Employers</a> / ${title}</nav>
<h1>Hire ${title} Staff Fast</h1>
<p style="color:#8aa0b5">Looking to hire ${roles}? JobWay delivers verified candidates in 24 hours. ${examples}. POPIA Compliant, Secure EFT Payment.</p>

<div class="card popular">
<div style="background:#00e6b0;color:#0a1a2a;display:inline-block;padding:4px 12px;border-radius:20px;font-size:10px;font-weight:800">MOST CHOSEN FOR ${title.toUpperCase()}</div>
<div class="teal">GROWTH - ${title}</div>
<div class="price">R2,500 <span style="font-size:14px;color:#8aa0b5">/ month - 20 jobs</span></div>
<p><span class="check">✓</span> Post ${roles} - 20 active posts</p>
<p><span class="check">✓</span> Branded ${title} company page</p>
<p><span class="check">✓</span> Featured listings + priority support for ${slug}</p>
<a href="/pricing.html" class="btn btn-teal">Hire ${title} - R2,500</a>
</div>

<div class="card">
<div class="teal">SMALL BUSINESS - ONE HIRE</div>
<div class="price">R299 <span style="font-size:14px;color:#8aa0b5">/ 30 days</span></div>
<p><span class="check">✓</span> 1 job post for ${roles}</p>
<p><span class="check">✓</span> Branded company page + WhatsApp CVs</p>
<a href="/pricing.html" class="btn btn-white">Post 1 Job — R299</a>
</div>

<h2>Why ${title} Choose JobWay?</h2>
<ul style="color:#8aa0b5">
<li>PNet charges R1,999 for 1 job - we charge R299</li>
<li>CVs delivered to your WhatsApp instantly</li>
<li>Rank in Google for "Jobs in Polokwane, Pretoria, Durban" - 216 SEO pages</li>
<li>Perfect for ${examples}</li>
</ul>

<p><a href="/pricing.html">← All Employer Solutions</a> | <a href="/pricing.html">See Pricing</a> | <a href="/jobs.html">Browse Jobs</a></p>
</body>
</html>`;
  fs.writeFileSync(`${path}/index.html`, html);
});

console.log("DONE - 25 employer industry pages created!");
`;

**After you run it, you MUST also do this — or Google will 404 all 25 pages:**

Your `sitemap.xml` currently only has job pages. Add these 25 employer pages to it, or Google won't find them. Want me to give you the updated `sitemap.xml` with the 25 employer pages added (223 + 25 = 248 URLs total)?
