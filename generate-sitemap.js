const fs = require('fs');

const BASE = 'https://www.jobway.co.za';
const TODAY = new Date().toISOString().split('T')[0];

const provinces = [
  ["gauteng","Gauteng"], ["limpopo","Limpopo"], ["western-cape","Western Cape"],
  ["mpumalanga","Mpumalanga"], ["kwazulu-natal","KwaZulu-Natal"],
  ["northern-cape","Northern Cape"], ["eastern-cape","Eastern Cape"],
  ["north-west","North West"], ["free-state","Free State"],
];

const categories = [
  "security","cleaning","retail","hospitality-tourism","receptionist",
  "call-center","customer-care","administration","sales","engineering",
  "mining","manager","accountant","construction","general-worker",
  "driver","cashier","it","education","healthcare",
  "learnership","internship","no-experience"
];

// 1. Main pages - highest priority
const urls = [];
function add(loc, priority, changefreq) {
  urls.push({ loc, priority, changefreq });
}

add(`${BASE}/`, '1.0', 'daily');
add(`${BASE}/jobs.html`, '0.9', 'daily');
add(`${BASE}/pricing.html`, '0.8', 'weekly');
add(`${BASE}/privacy.html`, '0.3', 'monthly');
add(`${BASE}/terms.html`, '0.3', 'monthly');
add(`${BASE}/paia.html`, '0.3', 'monthly');
add(`${BASE}/refund.html`, '0.3', 'monthly');

// 2. Province hub pages - /jobs/gauteng/
provinces.forEach(([pSlug]) => {
  add(`${BASE}/jobs/${pSlug}/`, '0.8', 'daily');
});

// 3. All 207 SEO pages - /jobs/gauteng/security/
provinces.forEach(([pSlug]) => {
  categories.forEach((cSlug) => {
    add(`${BASE}/jobs/${pSlug}/${cSlug}/`, '0.7', 'daily');
  });
});

// 4. Build XML
let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
urls.forEach(u => {
  xml += `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>\n`;
});
xml += `</urlset>\n`;

fs.writeFileSync('sitemap.xml', xml);
console.log(`DONE - sitemap.xml created with ${urls.length} URLs`);
console.log(`Main: 7 + Provinces: 9 + SEO pages: 207 = ${urls.length} total`);
console.log(`Now submit: ${BASE}/sitemap.xml in Google Search Console`);
