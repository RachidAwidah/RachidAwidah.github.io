document.getElementById("year").textContent = new Date().getFullYear();
  const translations = {
  "About": "عني",
  "Contact": "التواصل",
  "Rachid": "رشيد",
  "Awidah.": "عويضة",
  "Download CV": "تحميل السيرة الذاتية",
  "Full Stack Developer": "مطوّر ويب متكامل",
  "Frontend": "الواجهات الأمامية",
  "Backend": "تطوير الخلفية",
  "Data & tools": "البيانات والأدوات",
  "Selected work": "أعمال مختارة",
  "Full-stack web application · Personal project": "تطبيق ويب متكامل · مشروع شخصي",
  "POS & Business Management System": "نظام نقاط البيع وإدارة الأعمال",
  "Core modules": "الوظائف الأساسية",
  "Sales & POS": "المبيعات ونقاط البيع",
  "Sales processing, barcode support, tax calculation, returns and payment integration.": "معالجة المبيعات، ودعم الباركود، وحساب الضرائب، والمرتجعات، وتكامل الدفع.",
  "Products & inventory": "المنتجات والمخزون",
  "Products, categories, warehouses, stock balances, adjustments and stock movements.": "إدارة المنتجات والتصنيفات والمستودعات وأرصدة المخزون وتسوياته وحركاته.",
  "Purchasing & partners": "المشتريات والعملاء والموردون",
  "Purchase orders, goods receipts, supplier records, customer records and account payments.": "أوامر الشراء واستلام البضائع وسجلات الموردين والعملاء ودفعات الحسابات.",
  "Operations & insights": "التشغيل والتقارير",
  "Cash shifts, role-based permissions, audit logs, and sales, product and profit reports.": "ورديات الصندوق والصلاحيات حسب الدور وسجلات التدقيق وتقارير المبيعات والمنتجات والأرباح.",
  "Explore source code on GitHub": "استعرض الكود على GitHub",
  "Graduation project · Two-person team · 2026": "مشروع تخرّج · فريق من شخصين · 2026",
  "Intelligent School Quality Analytics Platform": "نظام ذكي لتقييم المدارس وتحليل بياناتها",
  "Data preparation & analysis": "تجهيز البيانات وتحليلها",
  "Data cleaning, descriptive statistics, correlation analysis and dimensionality reduction with PCA.": "تنظيف البيانات والإحصاءات الوصفية وتحليل الارتباط وتقليص الأبعاد باستخدام PCA.",
  "School comparison & evaluation": "مقارنة المدارس وتقييمها",
  "K-means clustering and an interpretable composite score to support comparison between schools.": "التجميع باستخدام K-means ودرجة مركّبة قابلة للتفسير لدعم المقارنة بين المدارس.",
  "Email Me": "راسلني",
  "Rachid Awidah. Built with care.": "رشيد عويضة. صُنع بعناية.",
  "Rachid Awidah": "رشيد عويضة",
  "Work": "الأعمال",
  "View projects": "استعرض المشاريع",
  "School Quality Analytics": "تحليل جودة المدارس",
  "Personal project": "مشروع شخصي",
  "Graduation project": "مشروع تخرّج",
  "About & skills": "نبذة ومهارات",
  "Computer Engineering · University of Aleppo · 2026": "هندسة الحاسوب · جامعة حلب · 2026",
  "Let’s talk.": "لنتواصل.",
  "Project details": "تفاصيل المشاريع",
  "Back to selected work": "العودة إلى الأعمال المختارة",
  "Skip to content": "انتقل إلى المحتوى",
  "to inventory.": "إلى حركة المخزون.",
  "How I work": "كيف أعمل",
  "I start with the task someone needs to finish. For a cashier, that means scanning an item and seeing the total. For a school administrator, it means understanding which indicators shaped a school’s score.": "أبدأ بالمهمة التي يريد المستخدم إنجازها. يحتاج أمين الصندوق إلى مسح الباركود ومعرفة المجموع، بينما يحتاج مدير المدرسة إلى فهم المؤشرات التي أثّرت في تقييم مدرسته.",
  "Sample data": "بيانات تجريبية",
  "Coffee mug": "كوب قهوة",
  "Total": "المجموع",
  "Stock after sale": "المخزون بعد البيع",
  "Explore the POS project": "تفاصيل نظام نقاط البيع",
  "My contributions": "مساهماتي",
  "Catalogue & product pricing": "الكتالوج وتسعير المنتجات",
  "Contributed to catalogue APIs, product variants and prices by currency and pricing tier.": "ساهمت في واجهات كتالوج المنتجات وتنويعاتها وأسعارها حسب العملة وفئة التسعير.",
  "Multilingual product data": "بيانات المنتجات متعددة اللغات",
  "Implemented JSON-based product translations with locale selection and per-language slugs.": "نفّذت ترجمة بيانات المنتجات باستخدام حقول JSON، مع اختيار اللغة وروابط تعريفية بحسب اللغة.",
  "Permissions & client separation": "الصلاحيات وفصل أنواع العملاء",
  "Contributed to catalogue write permissions and separation of web and mobile authentication routes.": "ساهمت في صلاحيات تعديل الكتالوج وفصل مسارات المصادقة الخاصة بالويب والموبايل.",
  "Storefront SEO": "تهيئة المتجر لمحركات البحث",
  "Contributed backend SEO metadata, canonical and language-alternate URLs, sitemap and robots.txt support.": "ساهمت في بيانات SEO من جهة الخادم، والروابط الأساسية والبدائل اللغوية، ودعم sitemap وrobots.txt.",
  "Documentation & API testing": "التوثيق واختبار الـAPI",
  "Maintained OpenAPI and Postman documentation and requests, with contributions to automated API tests using Pest.": "حدّثت توثيق OpenAPI وطلبات Postman، وساهمت في اختبارات API الآلية باستخدام Pest.",
  "Team contribution": "المساهمة ضمن الفريق",
  "Worked across e-commerce, accounting and other backend areas within the three-person team.": "عملت على التجارة الإلكترونية والمحاسبة وأقسام أخرى من الباك إند ضمن الفريق المؤلف من ثلاثة أشخاص.",
  "INGCO Syria — E-commerce Backend": "INGCO سوريا — تطوير الخلفية للتجارة الإلكترونية",
  "One-month training · Spica Agency · Aleppo": "تدريب لمدة شهر · Spica Agency · حلب",
  "A backend project for a website serving an INGCO agent in Syria, developed during a one-month training programme at Spica Agency in Al-Aziziyah, Aleppo. I worked as part of a three-person backend team.": "مشروع باك إند لموقع لوكيل INGCO في سوريا، طُوّر خلال تدريب لمدة شهر بشركة Spica Agency في العزيزية، حلب. عملت ضمن فريق باك إند مؤلف من ثلاثة أشخاص.",
  "My contribution": "مساهمتي",
  "How it works": "كيف يعمل النظام؟",
  "The system turns school datasets into a clearer basis for comparison. It cleans and explores the data, uses PCA to reduce its dimensions, and applies K-means to group schools with similar characteristics. A composite quality score brings multiple indicators together to help interpret differences between schools.": "يحوّل النظام بيانات المدارس إلى أساس أوضح للمقارنة. يبدأ بتنظيف البيانات واستكشافها، ثم يستخدم PCA لتقليص أبعادها، وK-means لتجميع المدارس ذات الخصائص المتشابهة. وتجمع درجة جودة مركّبة عدة مؤشرات للمساعدة على فهم الفروقات بين المدارس.",
  "POS & Business": "نقاط البيع",
  "Management System": "وإدارة الأعمال",
  "School Quality": "تحليل جودة",
  "Analytics": "المدارس",
  "Web apps for": "أطوّر تطبيقات ويب",
  "everyday work.": "للعمل اليومي.",
  "I’m Rachid Awidah. I build sales systems, analytics dashboards and e-commerce APIs with Angular and Laravel.": "أنا رشيد عويضة. أبني أنظمة مبيعات ولوحات تحليل بيانات وواجهات برمجية للمتاجر باستخدام Angular وLaravel.",
  "Email me": "راسلني",
  "Try the checkout": "جرّب عملية البيع",
  "Actual interface · Sample data": "واجهة المشروع ببيانات تجريبية",
  "Full size ↗": "الحجم الكامل ↗",
  "Point of sale": "نظام نقاط البيع",
  "Track sales, purchases and stock in one place.": "إدارة المبيعات والمشتريات والمخزون من مكان واحد.",
  "School quality analytics": "تحليل جودة المدارس",
  "Compare 882 schools using 20 indicators across seven criteria.": "مقارنة ٨٨٢ مدرسة باستخدام ٢٠ مؤشراً ضمن سبعة معايير.",
  "INGCO Syria · E-commerce API": "واجهات متجر INGCO سوريا",
  "I worked on product variants, translations and pricing by currency and customer tier.": "شاركت في تطوير خيارات المنتجات وترجمتها وتسعيرها حسب العملة وفئة العميل.",
  "Pricing example · Illustrative data": "مثال تسعير ببيانات توضيحية",
  "A drill has two prices in the same currency. The store shows the price that matches the customer’s tier.": "للمثقاب سعران بالعملة نفسها. يعرض المتجر السعر المناسب لفئة العميل.",
  "Retail": "مفرّق",
  "Wholesale": "جملة",
  "Thamer and I shared the frontend, backend and data analysis work at the University of Aleppo.": "تشاركت مع ثامر في تطوير الواجهات والخلفية وتحليل البيانات في جامعة حلب.",
  "Tell me what you need to build, who will use it and what they should be able to do.": "احكي لي عن مشروعك، مين رح يستخدمه، وشو المهمة اللي بدك تسهّلها عليهم.",
  "Have a project in mind?": "عندك فكرة مشروع؟",
  "The interface supports Arabic and English, multiple currencies and local deployment with Docker.": "يدعم النظام العربية والإنجليزية وعدة عملات، ويمكن تشغيله محلياً باستخدام Docker.",
  "I built a checkout that ties each sale to inventory. A store owner can review the latest invoices, see what sold and decide what to reorder.": "بنيت نظاماً يربط كل عملية بيع بالمخزون. يستطيع صاحب المتجر مراجعة آخر الفواتير ومعرفة المنتجات الأكثر مبيعاً وتحديد ما يحتاج إلى إعادة طلبه.",
  "Which indicators explain a school’s score? We built a platform to compare schools across seven criteria. We tested the scoring method on data from 882 schools.": "ما المؤشرات التي تفسّر نتيجة المدرسة؟ بنينا منصة لمقارنة المدارس وفق سبعة معايير، واختبرنا طريقة التقييم على بيانات ٨٨٢ مدرسة."
};
  const languageButton = document.getElementById("language-switch");
  const textNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest("script, style, #language-switch, .architecture-visual")) continue;
    const original = node.textContent;
    if (Object.prototype.hasOwnProperty.call(translations, original.trim())) textNodes.push({ node, original });
  }
  function setLanguage(language) {
    const arabic = language === "ar";
    document.documentElement.lang = arabic ? "ar" : "en";
    document.documentElement.dir = arabic ? "rtl" : "ltr";
    for (const { node, original } of textNodes) {
      node.textContent = arabic ? original.replace(original.trim(), translations[original.trim()]) : original;
    }
    document.getElementById('less').setAttribute('aria-label',arabic?'إنقاص الكمية':'Decrease quantity');
    document.getElementById('more').setAttribute('aria-label',arabic?'زيادة الكمية':'Increase quantity');
    document.querySelectorAll('[data-alt]').forEach(img=>{
      img.dataset.en ||= img.alt;
      img.alt=arabic ? img.dataset.alt : img.dataset.en;
    });
    document.querySelector('.avatar').alt = arabic ? 'رشيد عويضة' : 'Rachid Awidah';
    mainLandmark('#main-navigation','التنقل الرئيسي','Main navigation');
    mainLandmark('.project-details','تفاصيل المشاريع','Project details');
    function mainLandmark(selector,ar,en){document.querySelector(selector).setAttribute('aria-label',arabic?ar:en)}
    languageButton.textContent = arabic ? "English" : "العربية";
    document.querySelector(".menu-toggle").setAttribute("aria-label", arabic ? "القائمة الرئيسية" : "Main navigation");
    languageButton.setAttribute("aria-label", arabic ? "التبديل إلى الإنجليزية" : "Switch to Arabic");
    document.title = arabic ? "رشيد عويضة | مطوّر ويب متكامل" : "Rachid Awidah | Full Stack Developer";
    const descriptions = {
      en: "Rachid Awidah — Full Stack Developer focused on Angular and Laravel.",
      ar: "رشيد عويضة، مطوّر ويب متكامل يعمل باستخدام Angular وLaravel."
    };
    document.querySelector('meta[name="description"]').content = descriptions[arabic ? "ar" : "en"];
    try { localStorage.setItem("portfolio-language", language); } catch {}
  }
  let savedLanguage = "en";
  try { savedLanguage = localStorage.getItem("portfolio-language") || "en"; } catch {}
  setLanguage(savedLanguage === "ar" ? "ar" : "en");
  languageButton.addEventListener("click", () => setLanguage(document.documentElement.lang === "ar" ? "en" : "ar"));

// Compact navigation retains normal links and keyboard access.
const menuButton = document.querySelector('.menu-toggle');
const mainNavigation = document.getElementById('main-navigation');
function closeMenu() { menuButton.setAttribute('aria-expanded', 'false'); }
menuButton.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', String(menuButton.getAttribute('aria-expanded') !== 'true'));
});
mainNavigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeMenu(); if (mainNavigation.contains(document.activeElement)) menuButton.focus(); } });
document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });

const less = document.getElementById('less');
const more = document.getElementById('more');
let quantity = 2;
function updateSale(delta) {
  quantity = Math.min(12, Math.max(1, quantity + delta));
  document.getElementById('units').textContent = quantity;
  document.getElementById('total').textContent = '$' + (quantity * 8).toFixed(2);
  document.getElementById('stock').textContent = (12 - quantity) + ' / 12';
  document.querySelector('.meter').style.setProperty('--stock', (12 - quantity) * 100 / 12 + '%');
  if(delta) document.dispatchEvent(new CustomEvent('checkout-change',{detail:delta}));
  less.disabled = quantity === 1;
  more.disabled = quantity === 12;
}
less.addEventListener('click', () => updateSale(-1));
more.addEventListener('click', () => updateSale(1));
updateSale(0);

if(!navigator.connection?.saveData && !matchMedia('(prefers-reduced-motion: reduce)').matches && window.WebGL2RenderingContext){
  const scene=document.createElement('script');
  scene.src='assets/checkout.js?v=2';
  scene.async=true;
  document.head.append(scene);
}
