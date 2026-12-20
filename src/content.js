export function skills(ar) {
  const t = (en, arabic) => (ar ? arabic : en)
  return [
    [
      'ui',
      t('Frontend', 'الواجهات الأمامية'),
      t(
        'I turn complex datasets into searchable tables, charts and forms that work in either reading direction.',
        'أحوّل البيانات المعقّدة إلى جداول قابلة للبحث ومخططات ونماذج تراعي اتجاه القراءة باللغتين.'
      ),
      ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
    ],
    [
      'server',
      t('Backend', 'الواجهات الخلفية'),
      t(
        'I model business rules in Laravel and expose Python analysis through FastAPI.',
        'أطبّق قواعد العمل باستخدام Laravel وأتيح نتائج تحليل البيانات بلغة Python عبر FastAPI.'
      ),
      ['Laravel', 'PHP', 'Python', 'FastAPI', 'REST'],
    ],
    [
      'database',
      t('Databases', 'قواعد البيانات'),
      t(
        'I design relational tables around the questions a report must answer, from a single movement to a full inventory history.',
        'أصمّم العلاقات بين الجداول انطلاقًا من أسئلة التقارير، من تفاصيل حركة واحدة إلى السجلّ الكامل للمخزون.'
      ),
      ['MySQL', 'SQL', 'Eloquent ORM'],
    ],
    [
      'layers',
      t('Architecture & DevOps', 'المعمارية وعمليات التطوير'),
      t(
        'I document API contracts, test requests and package services for repeatable local setups.',
        'أوثّق واجهات البرمجة وأختبر الطلبات وأجهّز الخدمات لتعمل على بيئات تطوير محلية متطابقة.'
      ),
      ['Docker', 'Git', 'GitHub', 'OpenAPI', 'Postman'],
    ],
  ]
}

export function projects(ar) {
  const t = (en, arabic) => (ar ? arabic : en)
  return [
    {
      id: 'school',
      title: t('School analytics', 'تحليل جودة المدارس'),
      image: 'assets/school-data.png',
      caption: t('School dataset screen with sample data', 'واجهة بيانات المدارس مع بيانات تجريبية'),
      kind: t('Graduation project', 'مشروع تخرّج'),
      intro: t(
        'A school quality dashboard that compares 882 schools across 20 indicators.',
        'لوحة تحلّل جودة التعليم وتقارن أداء ٨٨٢ مدرسة وفق ٢٠ مؤشرًا.'
      ),
      role: t(
        'I developed the platform with a teammate for our computer engineering graduation project at the University of Aleppo. We connected the analysis service to a dashboard for exploring school data.',
        'طوّرت المنصة مع زميلي كمشروع تخرّج في هندسة الحواسيب بجامعة حلب. ربطنا خدمة التحليل بلوحة تتيح استكشاف بيانات المدارس.'
      ),
      features: [
        t('Browse data for each school.', 'استعراض بيانات كل مدرسة.'),
        t('Compare composite scores across 20 indicators.', 'مقارنة النتائج المجمّعة من ٢٠ مؤشرًا.'),
        t(
          'Identify groups of schools with similar characteristics.',
          'تمييز مجموعات المدارس المتشابهة في خصائصها.'
        ),
      ],
      flow: [
        [
          'ui',
          'Angular',
          t(
            'The dashboard gathers school data in one view for comparison.',
            'تجمع لوحة التحكم بيانات المدارس في واجهة واحدة للمقارنة.'
          ),
        ],
        [
          'server',
          'FastAPI',
          t(
            'The web application sends school records to the Python analysis service and reads the results through its API.',
            'تتبادل الواجهة سجلات المدارس ونتائج التحليل مع خدمة Python عبر واجهة برمجية.'
          ),
        ],
        [
          'layers',
          'PCA + K-means',
          t(
            'PCA reduces the number of dimensions. K-means groups similar profiles, helping distinguish schools with similar scores but different needs.',
            'يختزل تحليل المكوّنات الرئيسية أبعاد البيانات، ثم تجمع خوارزمية K-means المدارس ذات الخصائص المتقاربة لفهم الفروق التي قد تخفيها الدرجة الإجمالية.'
          ),
        ],
      ],
      challenge: t(
        'A single score can hide differences between schools. How can we compare performance and still see what makes each school distinct?',
        'قد تتساوى مدرستان في النتيجة الإجمالية وتختلفان في مؤشرات الأداء. كيف نُظهر هذه الفروق عند المقارنة؟'
      ),
      solution: t(
        'We paired a composite score with PCA and K-means analysis to show which schools share a similar profile.',
        'جمعنا بين التقييم المركّب وتحليل البيانات باستخدام PCA وK-means لإظهار المدارس المتشابهة في مؤشرات الأداء.'
      ),
      stack: ['Angular', 'Python', 'FastAPI'],
    },
    {
      id: 'ingco',
      title: t('INGCO Syria API', 'خدمات INGCO سوريا'),
      image: 'assets/ingco-catalog.svg',
      caption: t(
        'Catalog concept for this portfolio. My role on the project was backend development.',
        'تصميم توضيحي لكتالوج المنتجات. كان دوري في المشروع تطوير النظام الخلفي.'
      ),
      kind: t('Spica Agency', 'وكالة سبيكا'),
      intro: t(
        'A multilingual product catalog and accounting services for an INGCO distributor in Syria.',
        'خدمات خلفية لكتالوج متعدّد اللغات ونظام محاسبي لوكيل INGCO في سوريا.'
      ),
      role: t(
        'I worked on the full backend with two other developers at Spica Agency. My work covered product variants, localization, accounting, API documentation and testing.',
        'طوّرت النظام الخلفي كاملًا مع زميلين في وكالة سبيكا. شمل عملي خيارات المنتجات وتعدّد اللغات والمحاسبة وتوثيق الواجهات البرمجية واختبارها.'
      ),
      features: [
        t('Group multiple variants under a single product.', 'تنظيم الخيارات المتعدّدة تحت منتج واحد.'),
        t(
          'Serve product information in the requested language.',
          'عرض معلومات المنتج باللغة المطلوبة.'
        ),
        t(
          'Connect product records to accounting workflows.',
          'ربط سجلات المنتجات بالعمليات المحاسبية.'
        ),
      ],
      flow: [
        [
          'ui',
          t('Catalog', 'الكتالوج'),
          t(
            'A catalog can present the same item in different languages and list the available variants. The illustration shows how the data could appear.',
            'يمكن للكتالوج عرض المنتج نفسه بلغات مختلفة مع خياراته المتاحة. توضح الصورة طريقة ممكنة لعرض هذه البيانات.'
          ),
        ],
        [
          'server',
          'Laravel',
          t(
            'The backend applies business rules for products and accounting, then returns structured data through REST endpoints.',
            'يطبّق النظام الخلفي قواعد المنتجات والمحاسبة، ثم يعيد البيانات المنظّمة عبر واجهات REST.'
          ),
        ],
        [
          'layers',
          'OpenAPI + Postman',
          t(
            'I documented the requests and responses with OpenAPI and used Postman to check the behavior of the endpoints.',
            'وثّقت الطلبات والاستجابات باستخدام OpenAPI واختبرت سلوك الواجهات عبر Postman.'
          ),
        ],
      ],
      challenge: t(
        'Product variants had to stay consistent across languages and accounting records.',
        'كان علينا توحيد خيارات المنتجات بين اللغات والسجلّات المحاسبية.'
      ),
      solution: t(
        'We built Laravel services for the catalog and accounting workflows, documented how clients should use them and tested requests across variants and languages.',
        'طوّرنا خدمات الكتالوج والمحاسبة باستخدام Laravel ووثّقنا آلية استخدامها واختبرنا الطلبات مع اختلاف خيارات المنتجات واللغة.'
      ),
      stack: ['Laravel', 'PHP', 'OpenAPI'],
    },
    {
      id: 'pos',
      title: t('Inventory & POS', 'المخزون ونقاط البيع'),
      image: 'assets/pos-dashboard.png',
      caption: t('Reporting dashboard with sample data', 'لوحة التقارير مع بيانات تجريبية'),
      extra: { image: 'assets/pos-login.png', caption: t('Sign-in screen', 'شاشة تسجيل الدخول') },
      kind: t('Personal project', 'مشروع شخصي'),
      intro: t(
        'An inventory system that traces each stock movement back to its transaction.',
        'نظام لإدارة المخزون يتيح تتبّع كل حركة وصولًا إلى العملية التي أدّت إليها.'
      ),
      role: t(
        'I built the application end to end, including the Angular interface, Laravel services and relational data model. I packaged the stack with Docker for local deployment.',
        'بنيت التطبيق كاملًا بدءًا من واجهة Angular وخدمات Laravel وصولًا إلى تصميم قاعدة البيانات العلائقية. جهّزت بيئة تشغيل محلية باستخدام Docker.'
      ),
      features: [
        t('Track incoming stock, sales and returns.', 'تتبّع الوارد والمبيعات والمرتجعات.'),
        t('Scan barcodes and manage cash shifts.', 'قراءة الباركود وإدارة الورديات.'),
        t('Control access by role and generate reports.', 'تحديد الصلاحيات حسب الدور وإعداد التقارير.'),
      ],
      flow: [
        [
          'ui',
          'Angular',
          t(
            'The interface captures a barcode or a product selection and shows the items in the current transaction.',
            'تستقبل الواجهة الباركود أو اختيار المنتج وتعرض الأصناف المرتبطة بالعملية الحالية.'
          ),
        ],
        [
          'server',
          'Laravel',
          t(
            'The application checks user permissions and applies the inventory rules for that operation.',
            'يتحقق التطبيق من صلاحية المستخدم ويطبّق قواعد المخزون المناسبة لنوع العملية.'
          ),
        ],
        [
          'database',
          'MySQL',
          t(
            'Relational records connect each movement to its source, so a report can be traced back to the original transaction.',
            'تربط جداول قاعدة البيانات الحركة بمصدرها لتسهيل الرجوع من التقرير إلى تفاصيل العملية الأصلية.'
          ),
        ],
      ],
      repo: 'https://github.com/RachidAwidah/pos_system',
      challenge: t(
        'Every stock change needed a traceable source, from purchasing to checkout.',
        'كان من الضروري تتبّع مصدر كل تغيّر في المخزون، من الشراء حتى البيع.'
      ),
      solution: t(
        'I linked purchases, sales and inventory in one MySQL database, with role-based access and an Angular reporting dashboard.',
        'ربطت المشتريات والمبيعات والمخزون بقاعدة MySQL واحدة، وأضفت صلاحيات حسب الدور ولوحة تقارير باستخدام Angular.'
      ),
      stack: ['Angular', 'Laravel', 'MySQL', 'Docker'],
    },
  ]
}
