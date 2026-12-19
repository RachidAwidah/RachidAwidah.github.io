document.getElementById("year").textContent = new Date().getFullYear();
  const translations = {
  "About": "عني",
  "Skills": "المهارات",
  "Projects": "المشاريع",
  "Contact": "التواصل",
  "Rachid": "رشيد",
  "Awidah.": "عويضة",
  "Explore my work": "استعرض أعمالي",
  "Get in touch": "تواصل معي",
  "Download CV": "تحميل السيرة الذاتية",
  "Full Stack Developer": "مطوّر ويب متكامل",
  "Computer Engineering Graduate": "خريج هندسة الحاسوب",
  "Open to learning and opportunities": "أتطلع للتعلّم والفرص المهنية",
  "A little about me": "نبذة عني",
  "Building useful things": "أبني تطبيقات مفيدة",
  "with code.": "بالبرمجة.",
  "My toolkit": "أدواتي",
  "Technologies & skills": "التقنيات والمهارات",
  "Frontend": "الواجهات الأمامية",
  "Backend": "تطوير الخلفية",
  "Data & tools": "البيانات والأدوات",
  "Selected work": "أعمال مختارة",
  "Full-stack web application · Personal project": "تطبيق ويب متكامل · مشروع شخصي",
  "POS & Business Management System": "نظام نقاط البيع وإدارة الأعمال",
  "A full-stack point-of-sale application designed to bring daily retail operations into one system, connecting sales workflows with inventory, purchasing, customer and supplier records, and business reporting.": "تطبيق نقاط بيع متكامل يجمع عمليات المتجر اليومية، ويربط المبيعات بالمخزون والمشتريات وسجلات العملاء والموردين وتقارير الأعمال.",
  "Core modules": "الوظائف الأساسية",
  "Sales & POS": "المبيعات ونقاط البيع",
  "Sales processing, barcode support, tax calculation, returns and payment integration.": "معالجة المبيعات، ودعم الباركود، وحساب الضرائب، والمرتجعات، وتكامل الدفع.",
  "Products & inventory": "المنتجات والمخزون",
  "Products, categories, warehouses, stock balances, adjustments and stock movements.": "إدارة المنتجات والتصنيفات والمستودعات وأرصدة المخزون وتسوياته وحركاته.",
  "Purchasing & partners": "المشتريات والعملاء والموردون",
  "Purchase orders, goods receipts, supplier records, customer records and account payments.": "أوامر الشراء واستلام البضائع وسجلات الموردين والعملاء ودفعات الحسابات.",
  "Operations & insights": "التشغيل والتقارير",
  "Cash shifts, role-based permissions, audit logs, and sales, product and profit reports.": "ورديات الصندوق والصلاحيات حسب الدور وسجلات التدقيق وتقارير المبيعات والمنتجات والأرباح.",
  "The application also documents Arabic and English interface support and multi-currency handling. It is packaged with Docker for local deployment.": "يوثّق التطبيق أيضاً دعم الواجهات بالعربية والإنجليزية والتعامل مع عدة عملات، وهو مجهّز باستخدام Docker للتشغيل محلياً.",
  "Explore source code on GitHub": "استعرض الكود على GitHub",
  "Graduation project · Two-person team · 2026": "مشروع تخرّج · فريق من شخصين · 2026",
  "Intelligent School Quality Analytics Platform": "نظام ذكي لتقييم المدارس وتحليل بياناتها",
  "A platform for analysing school data and producing interpretable quality scores. The project report documents validation on 882 schools, with a composite evaluation based on 20 indicators across seven criteria.": "منصة لتحليل بيانات المدارس وإنتاج درجات جودة قابلة للتفسير. يوثّق تقرير المشروع التحقق على بيانات 882 مدرسة، بتقييم مركّب يعتمد على 20 مؤشراً ضمن سبعة معايير.",
  "Shared development": "تطوير مشترك",
  "Co-developed with Thamer at the University of Aleppo. We worked together across the frontend, backend and data analysis, sharing responsibility throughout the project.": "طوّرت المشروع بالتعاون مع ثامر في جامعة حلب. عملنا معاً على الواجهات والخلفية وتحليل البيانات، وتشاركنا المسؤولية طوال مراحل المشروع.",
  "Data preparation & analysis": "تجهيز البيانات وتحليلها",
  "Data cleaning, descriptive statistics, correlation analysis and dimensionality reduction with PCA.": "تنظيف البيانات والإحصاءات الوصفية وتحليل الارتباط وتقليص الأبعاد باستخدام PCA.",
  "School comparison & evaluation": "مقارنة المدارس وتقييمها",
  "K-means clustering and an interpretable composite score to support comparison between schools.": "التجميع باستخدام K-means ودرجة مركّبة قابلة للتفسير لدعم المقارنة بين المدارس.",
  "Let's connect": "لنتواصل",
  "Find me online.": "تواصل معي عبر",
  "Email Me": "راسلني",
  "Rachid Awidah. Built with care.": "رشيد عويضة. صُنع بعناية.",
  "Project interface previews": "معاينات واجهات المشروع",
  "Home and data upload": "الرئيسية ورفع البيانات",
  "Dataset management": "إدارة مجموعات البيانات",
  "Screenshots extracted from the project report. Image detail is limited by PDF compression.": "صور مستخرجة من تقرير المشروع. تفاصيل الصور محدودة بسبب ضغط ملف PDF.",
  "Rachid Awidah": "رشيد عويضة",
  "Work": "الأعمال",
  "View projects": "استعرض المشاريع",
  "School Quality Analytics": "تحليل جودة المدارس",
  "Personal project": "مشروع شخصي",
  "Graduation project": "مشروع تخرّج",
  "View project details": "عرض تفاصيل المشروع",
  "About & skills": "نبذة ومهارات",
  "Computer Engineering · University of Aleppo · 2026": "هندسة الحاسوب · جامعة حلب · 2026",
  "Have an opportunity in mind?": "عندك فرصة مناسبة؟",
  "Let’s talk.": "لنتواصل.",
  "Database": "قاعدة البيانات",
  "Project details": "تفاصيل المشاريع",
  "Back to selected work": "العودة إلى الأعمال المختارة",
  "Skip to content": "انتقل إلى المحتوى",
  "From checkout": "من فاتورة البيع",
  "to inventory.": "إلى حركة المخزون.",
  "I’m Rachid Awidah. I build web apps with Angular and Laravel. My point-of-sale system connects each sale to stock levels, purchasing and reports.": "أنا رشيد عويضة. أطوّر تطبيقات ويب باستخدام Angular وLaravel. في نظام نقاط البيع الذي بنيته، ترتبط كل عملية بيع بالمخزون والمشتريات والتقارير.",
  "How I work": "كيف أعمل",
  "I start with the task someone needs to finish. For a cashier, that means scanning an item and seeing the total. For a school administrator, it means understanding which indicators shaped a school’s score.": "أبدأ بالمهمة التي يريد المستخدم إنجازها. يحتاج أمين الصندوق إلى مسح الباركود ومعرفة المجموع، بينما يحتاج مدير المدرسة إلى فهم المؤشرات التي أثّرت في تقييم مدرسته.",
  "Have a web app in mind or a full-stack role to discuss? Email me about the project and your team.": "عندك فكرة تطبيق أو فرصة عمل في تطوير الويب؟ راسلني عن المشروع وفريق العمل.",
  "POS demo": "جرّب نقطة البيع",
  "Sample data": "بيانات تجريبية",
  "Coffee mug": "كوب قهوة",
  "Total": "المجموع",
  "Stock after sale": "المخزون بعد البيع",
  "Explore the POS project": "تفاصيل نظام نقاط البيع",
  "View POS code on GitHub ↗": "كود المشروع على GitHub ↗"
};
  Object.assign(translations, {"My contributions": "مساهماتي", "Catalogue & product pricing": "الكتالوج وتسعير المنتجات", "Contributed to catalogue APIs, product variants and prices by currency and pricing tier.": "ساهمت في واجهات كتالوج المنتجات وتنويعاتها وأسعارها حسب العملة وفئة التسعير.", "Multilingual product data": "بيانات المنتجات متعددة اللغات", "Implemented JSON-based product translations with locale selection and per-language slugs.": "نفّذت ترجمة بيانات المنتجات باستخدام حقول JSON، مع اختيار اللغة وروابط تعريفية بحسب اللغة.", "Permissions & client separation": "الصلاحيات وفصل أنواع العملاء", "Contributed to catalogue write permissions and separation of web and mobile authentication routes.": "ساهمت في صلاحيات تعديل الكتالوج وفصل مسارات المصادقة الخاصة بالويب والموبايل.", "Storefront SEO": "تهيئة المتجر لمحركات البحث", "Contributed backend SEO metadata, canonical and language-alternate URLs, sitemap and robots.txt support.": "ساهمت في بيانات SEO من جهة الخادم، والروابط الأساسية والبدائل اللغوية، ودعم sitemap وrobots.txt.", "Documentation & API testing": "التوثيق واختبار الـAPI", "Maintained OpenAPI and Postman documentation and requests, with contributions to automated API tests using Pest.": "حدّثت توثيق OpenAPI وطلبات Postman، وساهمت في اختبارات API الآلية باستخدام Pest.", "Team contribution": "المساهمة ضمن الفريق", "Worked across e-commerce, accounting and other backend areas within the three-person team.": "عملت على التجارة الإلكترونية والمحاسبة وأقسام أخرى من الباك إند ضمن الفريق المؤلف من ثلاثة أشخاص.", "INGCO Syria — E-commerce Backend": "INGCO سوريا — تطوير الخلفية للتجارة الإلكترونية", "Training project · Spica Agency": "مشروع تدريب · Spica Agency", "One-month training · Spica Agency · Aleppo": "تدريب لمدة شهر · Spica Agency · حلب", "A backend project for a website serving an INGCO agent in Syria, developed during a one-month training programme at Spica Agency in Al-Aziziyah, Aleppo. I worked as part of a three-person backend team.": "مشروع باك إند لموقع لوكيل INGCO في سوريا، طُوّر خلال تدريب لمدة شهر بشركة Spica Agency في العزيزية، حلب. عملت ضمن فريق باك إند مؤلف من ثلاثة أشخاص.", "E-commerce operations": "عمليات التجارة الإلكترونية", "The backend includes product catalogue, cart, checkout and order-management APIs, alongside customer and inventory modules.": "يتضمن الباك إند واجهات API لكتالوج المنتجات والسلة وإتمام الطلب وإدارة الطلبات، إلى جانب أقسام العملاء والمخزون.", "Accounting & access control": "المحاسبة والصلاحيات", "The project includes accounting modules and role-based permissions for back-office operations.": "يتضمن المشروع أقساماً للمحاسبة وصلاحيات حسب الأدوار للعمليات الإدارية.", "My contribution": "مساهمتي", "I contributed across the e-commerce and accounting modules, as well as several other backend areas, working with the team on the shared codebase.": "ساهمت في أقسام التجارة الإلكترونية والمحاسبة وعدة أقسام أخرى من الباك إند، بالتعاون مع الفريق على الكود المشترك.", "API documentation & testing": "توثيق الـAPI واختباره", "I also contributed to API documentation and tested API requests and responses using Postman.": "ساهمت أيضاً في توثيق الـAPI واختبار الطلبات والاستجابات باستخدام Postman.", "Graduation project · 2026": "مشروع تخرّج · 2026", "How it works": "كيف يعمل النظام؟", "The system turns school datasets into a clearer basis for comparison. It cleans and explores the data, uses PCA to reduce its dimensions, and applies K-means to group schools with similar characteristics. A composite quality score brings multiple indicators together to help interpret differences between schools.": "يحوّل النظام بيانات المدارس إلى أساس أوضح للمقارنة. يبدأ بتنظيف البيانات واستكشافها، ثم يستخدم PCA لتقليص أبعادها، وK-means لتجميع المدارس ذات الخصائص المتشابهة. وتجمع درجة جودة مركّبة عدة مؤشرات للمساعدة على فهم الفروقات بين المدارس.", "Core parts of a web application":"أجزاء أساسية لتطبيق ويب", "POS & Business":"نقاط البيع", "Management System":"وإدارة الأعمال", "School Quality":"تحليل جودة", "Analytics":"المدارس"});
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

// Reveal content once as it enters the viewport; the hero stays immediately visible.
(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;
  const targets = [...document.querySelectorAll('.selected-work .section-heading, .project-card, .about-section .section-heading, .about-layout > div, .project-detail > :not(.grid):not(.project-previews), .project-detail .tile, .project-previews figure, .contact-section > *')];
  const show = element => {
    element.classList.remove('reveal-pending');
    element.classList.add('reveal-visible');
    observer.unobserve(element);
  };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) show(entry.target); });
  }, { threshold: 0, rootMargin: '0px 0px -55px 0px' });
  targets.forEach(element => {
    element.classList.add('reveal-pending');
    if (element.matches('.project-card:nth-child(2)')) element.style.setProperty('--reveal-delay', '160ms');
    observer.observe(element);
  });
  const revealTarget = target => {
    targets.forEach(element => {
      if (element === target || element.contains(target) || target.contains(element)) show(element);
    });
  };
  document.addEventListener('focusin', event => revealTarget(event.target));
  const revealHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = document.getElementById(id);
    if (target) revealTarget(target);
  };
  window.addEventListener('hashchange', revealHash);
  revealHash();
  motion.addEventListener('change', event => {
    if (event.matches) { targets.forEach(show); observer.disconnect(); }
  });
})();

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
  less.disabled = quantity === 1;
  more.disabled = quantity === 12;
}
less.addEventListener('click', () => updateSale(-1));
more.addEventListener('click', () => updateSale(1));
updateSale(0);
