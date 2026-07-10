# 2.2 — صفحة من نحن `/about`

---

## الوصف العام

صفحة تروي قصة ثروة كابيتال بشكل إنساني وحضاري، تُعرّف الزائر بهوية المنصة وقيمها وفريقها وتاريخها. مصممة لتبني الثقة العاطفية مع الزائر وتجعله يشعر أنه يتعامل مع مؤسسة راسخة وليس مجرد موقع استثماري.

---

## الهيكل العام

```
┌─────────────────────────────────────────┐
│         2.2.1  Hero من نحن             │
├─────────────────────────────────────────┤
│         2.2.2  قسم القيم الجوهرية       │
├─────────────────────────────────────────┤
│         2.2.3  الخط الزمني للشركة       │
├─────────────────────────────────────────┤
│         2.2.4  قسم الفريق القيادي       │
├─────────────────────────────────────────┤
│         2.2.5  الشركاء والاعتمادات      │
├─────────────────────────────────────────┤
│         2.2.6  قسم CTA الختامي         │
└─────────────────────────────────────────┘
```

---

# 2.2.1 — Hero قسم من نحن

---

## الإطار العام

- الخلفية: `gradient-hero-light` في النهاري — `gradient-hero-dark` في الليلي
- الشبكة الهندسية الخلفية: نفس تصميم Hero الرئيسية
- الـ padding العمودي: `space-32`
- overflow: hidden

---

## التخطيط — عمودان

```
┌──────────────────────┬──────────────────────┐
│   المحتوى النصي      │   بطاقة الإحصائيات   │
│   (يمين — 55%)      │   (يسار — 45%)       │
└──────────────────────┴──────────────────────┘
```

---

## العمود النصي — يمين

**التسمية:**
- العربي: "قصتنا"
- الإنجليزي: "OUR STORY"
- نفس تنسيق التسميات — `gold-deep`

**العنوان H1:**
- العربي: "خمسة عشر عاماً من الثقة والنتائج"
- الإنجليزي: "Fifteen Years of Trust and Results"
- Cairo Black 900 — 52px (موبايل: 36px)
- `text-primary`

**فقرة الوصف الأولى:**
- العربي: "بدأت ثروة كابيتال عام 2010 برؤية واضحة: جعل عالم الاستثمار المؤسسي متاحاً للمستثمر العربي الفرد بنفس المستوى من الاحترافية والشفافية التي تحظى بها المؤسسات الكبرى"
- الإنجليزي: "Tharwah Capital began in 2010 with a clear vision: making the world of institutional investment accessible to individual Arab investors with the same level of professionalism and transparency enjoyed by large institutions"
- Cairo Regular 400 — 17px — `text-secondary`
- المسافة بين السطور: 1.8

**فقرة الوصف الثانية:**
- العربي: "اليوم نُدير أكثر من $2 مليار من أصول عملائنا في 15 سوقاً مالياً عالمياً، مع فريق يضم أكثر من 50 خبيراً مالياً وتقنياً معتمداً يعملون بشغف واحد — مضاعفة ثروتك بأمان"
- الإنجليزي: "Today we manage more than $2 billion in client assets across 15 global financial markets, with a team of over 50 certified financial and technical experts working with a single passion — multiplying your wealth safely"
- Cairo Regular 400 — 17px — `text-secondary`
- المسافة بين السطور: 1.8

**شريط الأزرار:**

زر رئيسي:
- النص العربي: "تعرف على فريقنا"
- النص الإنجليزي: "Meet Our Team"
- `gradient-gold` + `shadow-gold-md`
- أيقونة `Users`
- وجهة: قسم الفريق في نفس الصفحة (anchor)

زر ثانوي:
- النص العربي: "تحميل ملف الشركة PDF"
- النص الإنجليزي: "Download Company Profile PDF"
- حدود ذهبية + نص `gold-deep`
- أيقونة `Download`

---

## العمود الأيسر — بطاقة الإحصائيات

بطاقة شبكة 2×2:

### الإطار
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-gold` شفاف
- الزوايا: `radius-2xl`
- الظل: `shadow-gold-sm`
- الـ padding: `space-6`

### الإحصائيات الأربع

**خانة 1 — التأسيس:**
- الإيموجي: 🏢
- الرقم: "2010"
- JetBrains Mono Black — 36px — `gold-deep`
- العربي: "عام التأسيس في دبي"
- الإنجليزي: "Year of Founding in Dubai"
- Cairo Regular 400 — 13px — `text-muted`

**خانة 2 — الأسواق:**
- الإيموجي: 🌍
- الرقم: "15+"
- العربي: "سوقاً مالياً عالمياً"
- الإنجليزي: "Global Financial Markets"

**خانة 3 — الفريق:**
- الإيموجي: 👥
- الرقم: "50+"
- العربي: "خبير مالي وتقني معتمد"
- الإنجليزي: "Certified Financial & Tech Experts"

**خانة 4 — الجوائز:**
- الإيموجي: 🏆
- الرقم: "12+"
- العربي: "جائزة دولية في الاستثمار"
- الإنجليزي: "International Investment Awards"

### الفواصل
- خطوط أفقية وعمودية: 1px solid `border-light`
- تقسم البطاقة لأربع خانات متساوية

### شريط الاعتماد أسفل البطاقة
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-lg`
- الـ padding: `space-3` عمودي — `space-4` أفقي
- أيقونة `ShieldCheck` — `gold-deep`
- العربي: "مرخصون ومنظمون من هيئة الأوراق المالية — دبي"
- الإنجليزي: "Licensed & Regulated by Securities Authority — Dubai"
- Cairo SemiBold 600 — 12px — `gold-deep`

---

# 2.2.2 — قسم القيم الجوهرية

---

## الإطار العام

- الخلفية النهارية: `bg-secondary` (#FFFBF0)
- الخلفية الليلية: `bg-secondary` (#13132A)
- الحدود العلوية والسفلية: 1px solid `border-gold` شفاف
- الـ padding العمودي: `space-24`

---

## رأس القسم — متمركز

**التسمية:**
- العربي: "ما نؤمن به"
- الإنجليزي: "WHAT WE BELIEVE IN"

**العنوان H2:**
- العربي: "قيمنا التي لا نساوم عليها"
- الإنجليزي: "Our Non-Negotiable Values"
- Cairo Black 900 — 42px — `text-primary`

**فقرة الوصف:**
- العربي: "هذه القيم ليست مجرد كلمات على ورق — هي الأساس الذي بنينا عليه كل قرار، كل علاقة، وكل نتيجة حققناها لعملائنا على مدار خمسة عشر عاماً"
- الإنجليزي: "These values are not just words on paper — they are the foundation upon which we built every decision, every relationship, and every result we achieved for our clients over fifteen years"
- Cairo Regular 400 — 17px — `text-secondary`
- العرض الأقصى: 620px

---

## شبكة القيم — 4 بطاقات

شبكة 4 أعمدة على الديسكتوب — 2 على التابلت — 1 على الموبايل

---

### القيمة الأولى — الثقة والشفافية

**الأيقونة:**
- `Shield` داخل مربع `radius-lg`
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- `gold-deep` — 28px

**العنوان:**
- العربي: "الثقة والشفافية الكاملة"
- الإنجليزي: "Trust & Full Transparency"
- Cairo Bold 700 — 18px — `text-primary`

**الوصف:**
- العربي: "نُقدم تقارير شهرية مفصلة تُوضح كل معاملة وكل قرار استثماري. لا رسوم مخفية، لا مفاجآت، لا غموض — شفافية كاملة في كل خطوة"
- الإنجليزي: "We provide detailed monthly reports clarifying every transaction and every investment decision. No hidden fees, no surprises, no ambiguity — complete transparency at every step"
- Cairo Regular 400 — 14px — `text-secondary`
- المسافة بين السطور: 1.7

**تصميم البطاقة:**
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- الـ padding: `space-8`
- نص مركزي
- عند hover: الحدود `border-gold` + `translateY(-4px)` + `shadow-gold-sm`

---

### القيمة الثانية — التميز المهني

**الأيقونة:** `Award` — `gold-deep`

**العنوان:**
- العربي: "التميز المهني الدائم"
- الإنجليزي: "Perpetual Professional Excellence"

**الوصف:**
- العربي: "فريقنا يضم حاملي شهادات CFA وCFP وFRM من أفضل مؤسسات العالم، ويلتزم بالتطوير المستمر لمواكبة أحدث أدوات وأساليب الاستثمار العالمي"
- الإنجليزي: "Our team includes holders of CFA, CFP, and FRM certifications from the world's best institutions, committed to continuous development to keep pace with the latest global investment tools and methods"

---

### القيمة الثالثة — خدمة شخصية

**الأيقونة:** `Users` — `gold-deep`

**العنوان:**
- العربي: "خدمة شخصية لكل عميل"
- الإنجليزي: "Personalized Service for Every Client"

**الوصف:**
- العربي: "نرفض النماذج الجاهزة — كل خطة استثمارية نصممها مخصصة بالكامل لشخص واحد: أنت. لأن أهدافك وظروفك المالية فريدة ولا تتشابه مع أي شخص آخر"
- الإنجليزي: "We reject ready-made templates — every investment plan we design is fully customized for one person: you. Because your goals and financial circumstances are unique and unlike anyone else"

---

### القيمة الرابعة — وصول عالمي

**الأيقونة:** `Globe` — `gold-deep`

**العنوان:**
- العربي: "وصول عالمي بفهم محلي"
- الإنجليزي: "Global Access with Local Understanding"

**الوصف:**
- العربي: "شراكات استراتيجية مع أبرز البنوك والمؤسسات المالية في أكثر من 30 دولة، مع الفهم العميق لخصوصيات ومتطلبات المستثمر العربي وثقافته"
- الإنجليزي: "Strategic partnerships with leading banks and financial institutions in more than 30 countries, with deep understanding of the specificities and requirements of Arab investors and their culture"

---

# 2.2.3 — الخط الزمني للشركة

---

## الإطار العام

- الخلفية النهارية: `bg-primary` (#FFFFFF)
- الخلفية الليلية: `bg-primary` (#0D0D1A)
- الـ padding العمودي: `space-24`

---

## رأس القسم — متمركز

**التسمية:**
- العربي: "رحلتنا عبر السنين"
- الإنجليزي: "OUR JOURNEY THROUGH THE YEARS"

**العنوان H2:**
- العربي: "خمسة عشر عاماً من الإنجازات"
- الإنجليزي: "Fifteen Years of Achievements"
- Cairo Black 900 — 42px — `text-primary`

---

## هيكل الخط الزمني

تصميم Zigzag — البطاقات تتناوب يميناً ويساراً على الديسكتوب.

**الخط الزمني المركزي:**
- خط عمودي في المنتصف
- عرض: 2px
- `gradient-gold`
- يمتد من أعلى أول حدث لأسفل آخر حدث

---

## أحداث الخط الزمني الستة

---

### الحدث الأول — 2010

**البطاقة — يمين:**

إطار البطاقة:
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- الظل: `shadow-sm`
- الـ padding: `space-6`
- عند hover: الحدود `border-gold` + `shadow-gold-sm`

المحتوى:
- السنة: "2010" — JetBrains Mono Black — 12px — حروف كبيرة — تباعد واسع — `gold-deep`
- العنوان العربي: "التأسيس في دبي"
- العنوان الإنجليزي: "Founded in Dubai"
- Cairo Bold 700 — 18px — `text-primary`
- الوصف العربي: "تأسست ثروة كابيتال في دبي برأس مال أولي قدره 50 مليون دولار وفريق من 12 خبيراً مالياً جمعتهم رؤية واحدة: ديمقراطية الاستثمار المؤسسي للمستثمر العربي"
- الوصف الإنجليزي: "Tharwah Capital was founded in Dubai with initial capital of $50 million and a team of 12 financial experts united by one vision: democratizing institutional investment for Arab investors"
- Cairo Regular 400 — 14px — `text-secondary`

**الدائرة المحورية:**
- دائرة `radius-full`
- الخلفية: `gradient-gold`
- الظل: `shadow-gold-sm`
- الحدود: 4px solid `bg-primary`
- المحتوى: "10" — JetBrains Mono Black — 14px — أبيض
- (آخر رقمين من السنة)

**المساحة الفارغة — يسار**

---

### الحدث الثاني — 2013

**البطاقة — يسار:**

المحتوى:
- السنة: "2013"
- العنوان العربي: "التوسع الإقليمي"
- العنوان الإنجليزي: "Regional Expansion"
- الوصف العربي: "افتتاح فروع في الرياض والكويت والقاهرة، ووصول الأصول المُدارة لأكثر من 500 مليون دولار لأول مرة، وتوسع الفريق لـ 35 خبيراً من 12 جنسية مختلفة"
- الوصف الإنجليزي: "Opening branches in Riyadh, Kuwait, and Cairo, with assets under management exceeding $500 million for the first time, and the team expanding to 35 experts from 12 different nationalities"

**الدائرة:** "13"

**المساحة الفارغة — يمين**

---

### الحدث الثالث — 2016

**البطاقة — يمين:**

المحتوى:
- السنة: "2016"
- العنوان العربي: "الاعتراف الدولي"
- العنوان الإنجليزي: "International Recognition"
- الوصف العربي: "فوز ثروة كابيتال بجائزة أفضل شركة استثمار في الشرق الأوسط من مجلة Bloomberg Markets، وإطلاق أول صندوق إسلامي متوافق مع الشريعة يستهدف الأسواق الناشئة"
- الوصف الإنجليزي: "Tharwah Capital wins the Best Investment Firm in the Middle East award from Bloomberg Markets magazine, and launches its first Islamic Shariah-compliant fund targeting emerging markets"

**الدائرة:** "16"

---

### الحدث الرابع — 2019

**البطاقة — يسار:**

المحتوى:
- السنة: "2019"
- العنوان العربي: "ثورة الذكاء الاصطناعي"
- العنوان الإنجليزي: "The AI Revolution"
- الوصف العربي: "إطلاق منصة التحليل الذكي المدعومة بالذكاء الاصطناعي التي تخدم أكثر من 2000 عميل مؤسسي، وتقليص وقت تنفيذ الصفقات بنسبة 85% مقارنة بالطرق التقليدية"
- الوصف الإنجليزي: "Launch of the AI-powered intelligent analytics platform serving over 2,000 institutional clients, reducing trade execution time by 85% compared to traditional methods"

**الدائرة:** "19"

---

### الحدث الخامس — 2022

**البطاقة — يمين:**

المحتوى:
- السنة: "2022"
- العنوان العربي: "التوسع العالمي"
- العنوان الإنجليزي: "Global Expansion"
- الوصف العربي: "افتتاح مكاتب في لندن وسنغافورة، والوصول لـ 15 سوقاً مالياً عالمياً، وتجاوز حاجز المليار دولار في الأصول المُدارة لأول مرة في تاريخ الشركة"
- الوصف الإنجليزي: "Opening offices in London and Singapore, reaching 15 global financial markets, and surpassing the $1 billion barrier in assets under management for the first time in the company's history"

**الدائرة:** "22"

---

### الحدث السادس — 2025

**البطاقة — يسار:**
- لها تصميم خاص: حدود ذهبية صلبة + Badge "الآن" / "Now"

المحتوى:
- السنة: "2025"
- Badge:
  - الخلفية: `gradient-gold`
  - الزوايا: `radius-sm`
  - العربي: "⚡ اليوم"
  - الإنجليزي: "⚡ Today"
  - Cairo Bold 700 — 10px — أبيض
- العنوان العربي: "رقمي أولاً ومستقبل أعمق"
- العنوان الإنجليزي: "Digital First and a Deeper Future"
- الوصف العربي: "إطلاق منصة الاستثمار الرقمية الكاملة ومحافظ العملات المشفرة المؤسسية وتجاوز $2 مليار في الأصول المُدارة، مع التخطيط لدخول 5 أسواق جديدة بحلول 2026"
- الوصف الإنجليزي: "Launch of the complete digital investment platform and institutional crypto portfolios, surpassing $2 billion in assets under management, with plans to enter 5 new markets by 2026"

**الدائرة:** "25" — مع نقطة خضراء تنبض تدل على الحاضر

---

## حركات الخط الزمني

عند دخول القسم للشاشة:
- الخط العمودي يمتد تدريجياً من الأعلى للأسفل: `progress-bar` — 1500ms
- البطاقات تظهر بـ `fade-up` + `slide-in` متتالية — تأخير 200ms لكل بطاقة
- الدوائر تظهر بـ `scale-in` مع الخط

---

# 2.2.4 — قسم الفريق القيادي

---

## الإطار العام

- الخلفية النهارية: `bg-tertiary` (#FFF8E1)
- الخلفية الليلية: `bg-tertiary` (#1A1A3A)
- الحدود العلوية والسفلية: 1px solid `border-gold` شفاف
- الـ padding العمودي: `space-24`

---

## رأس القسم — متمركز

**التسمية:**
- العربي: "العقول خلف النجاح"
- الإنجليزي: "THE MINDS BEHIND THE SUCCESS"

**العنوان H2:**
- العربي: "فريق قيادي من الأفضل عالمياً"
- الإنجليزي: "A Leadership Team Among the Global Best"
- Cairo Black 900 — 42px — `text-primary`

**فقرة الوصف:**
- العربي: "خبراؤنا ليسوا مجرد موظفين — هم شركاء حقيقيون يضعون مصلحة عملائنا فوق كل اعتبار، جمعهم شغف مشترك بجعل عالم الاستثمار أكثر عدالة وشفافية للجميع"
- الإنجليزي: "Our experts are not just employees — they are true partners who put our clients' interests above all else, united by a shared passion for making the world of investing more fair and transparent for everyone"
- Cairo Regular 400 — 17px — `text-secondary`
- العرض الأقصى: 620px

---

## شبكة الفريق — 6 بطاقات

شبكة 3 أعمدة على الديسكتوب — 2 على التابلت — 1 على الموبايل

---

### عضو الفريق 1

**تصميم البطاقة:**
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- الـ padding: `space-8`
- نص مركزي
- عند hover: الحدود `border-gold` + `translateY(-4px)` + `shadow-gold-sm`

**Avatar:**
- دائرة `radius-full`
- الخلفية: `gradient-gold`
- الظل: `shadow-gold-sm`
- الحرف العربي الأول: "خ" / الحرف الإنجليزي: "K"
- Cairo Black 900 — 28px — أبيض

**الاسم:**
- العربي: "م. خالد الحربي"
- الإنجليزي: "Khalid Al-Harbi"
- Cairo Bold 700 — 18px — `text-primary`

**المسمى الوظيفي:**
- العربي: "الرئيس التنفيذي ومؤسس مشارك"
- الإنجليزي: "CEO & Co-Founder"
- Cairo SemiBold 600 — 13px — `gold-deep`

**النبذة:**
- العربي: "25 عاماً من الخبرة في الأسواق المالية الخليجية والعالمية. حاصل على CFA وماجستير إدارة الأعمال من Wharton School. أشرف شخصياً على إدارة محافظ تجاوزت $5 مليار خلال مسيرته المهنية"
- الإنجليزي: "25 years of experience in Gulf and global financial markets. Holds CFA and MBA from Wharton School. Has personally overseen management of portfolios exceeding $5 billion throughout his career"
- Cairo Regular 400 — 13px — `text-secondary`
- المسافة بين السطور: 1.6

**أيقونات التواصل الاجتماعي:**
- `Linkedin` + `Twitter`
- أيقونات صغيرة — `text-muted`
- عند hover: `gold-deep`
- روابط خارجية

---

### عضو الفريق 2

**Avatar:** "س" / "S"

**الاسم:**
- العربي: "د. سارة المطيري"
- الإنجليزي: "Dr. Sara Al-Mutairi"

**المسمى:**
- العربي: "مديرة الاستثمار والمحافظ"
- الإنجليزي: "Director of Investment & Portfolios"

**النبذة:**
- العربي: "دكتوراه في الاقتصاد المالي من MIT، متخصصة في الأسواق الناشئة وتحليل المخاطر. أشرفت على تأسيس قسم البحث والتحليل وتطوير نماذج الـ AI الخاصة بالمنصة"
- الإنجليزي: "PhD in Financial Economics from MIT, specializing in emerging markets and risk analysis. Oversaw the establishment of the research and analysis department and development of the platform's proprietary AI models"

---

### عضو الفريق 3

**Avatar:** "ف" / "F"

**الاسم:**
- العربي: "م. فيصل العمري"
- الإنجليزي: "Faisal Al-Omari"

**المسمى:**
- العربي: "رئيس قسم البحث والتحليل"
- الإنجليزي: "Head of Research & Analysis"

**النبذة:**
- العربي: "محلل مالي CFA معتمد بخبرة 18 عاماً في أسواق وول ستريت وبورصات الخليج. مؤلف كتاب 'الاستثمار الذكي للمستثمر العربي' الذي بيع أكثر من 50,000 نسخة في العالم العربي"
- الإنجليزي: "Certified CFA financial analyst with 18 years of experience in Wall Street markets and Gulf exchanges. Author of 'Smart Investing for the Arab Investor' which sold over 50,000 copies in the Arab world"

---

### عضو الفريق 4

**Avatar:** "ل" / "L"

**الاسم:**
- العربي: "أ. ليلى السعيد"
- الإنجليزي: "Layla Al-Saeed"

**المسمى:**
- العربي: "مديرة خدمة العملاء والعلاقات"
- الإنجليزي: "Director of Client Services & Relations"

**النبذة:**
- العربي: "متخصصة في إدارة علاقات كبار المستثمرين وبناء المحافظ المخصصة. خبرة 14 عاماً في مؤسسات مالية دولية كبرى شملت HSBC Private Banking وCredit Suisse"
- الإنجليزي: "Specialist in managing key investor relationships and building customized portfolios. 14 years of experience in major international financial institutions including HSBC Private Banking and Credit Suisse"

---

### عضو الفريق 5

**Avatar:** "أ" / "A"

**الاسم:**
- العربي: "م. أحمد الزهراني"
- الإنجليزي: "Ahmed Al-Zahrani"

**المسمى:**
- العربي: "رئيس التكنولوجيا والذكاء الاصطناعي"
- الإنجليزي: "Chief Technology & AI Officer"

**النبذة:**
- العربي: "مهندس برمجيات وخبير في أنظمة التداول الآلي والذكاء الاصطناعي. خريج MIT في هندسة الحاسب. قاد تطوير منصة التداول الخاصة بثروة كابيتال التي تُعالج آلاف الصفقات يومياً"
- الإنجليزي: "Software engineer and expert in automated trading systems and AI. MIT graduate in Computer Engineering. Led the development of Tharwah Capital's proprietary trading platform that processes thousands of transactions daily"

---

### عضو الفريق 6

**Avatar:** "ه" / "H"

**الاسم:**
- العربي: "م. هند القحطاني"
- الإنجليزي: "Hind Al-Qahtani"

**المسمى:**
- العربي: "مديرة إدارة المخاطر والامتثال"
- الإنجليزي: "Director of Risk Management & Compliance"

**النبذة:**
- العربي: "خبيرة معتمدة في إدارة المخاطر المالية FRM بخبرة 15 عاماً. مسؤولة عن ضمان الامتثال الكامل لمتطلبات الجهات التنظيمية وتطوير أطر إدارة المخاطر وفق أعلى المعايير الدولية"
- الإنجليزي: "Certified Financial Risk Manager (FRM) with 15 years of experience. Responsible for ensuring full compliance with regulatory requirements and developing risk management frameworks according to the highest international standards"

---

## رابط الانضمام للفريق

أسفل الشبكة في المنتصف:
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-xl`
- الـ padding: `space-6`
- العرض الأقصى: 560px
- محتوى متمركز:
  - أيقونة 💼
  - العنوان العربي: "انضم إلى فريق ثروة كابيتال"
  - العنوان الإنجليزي: "Join the Tharwah Capital Team"
  - Cairo Bold 700 — 18px — `text-primary`
  - الوصف العربي: "نبحث دائماً عن المواهب المتميزة التي تشاركنا شغف بناء ثروات العملاء"
  - الوصف الإنجليزي: "We are always looking for exceptional talents who share our passion for building client wealth"
  - زر: "عرض فرص العمل" / "View Career Opportunities"
  - `gradient-gold` + `shadow-gold-sm`

---

# 2.2.5 — الشركاء والاعتمادات

---

## الإطار العام

- الخلفية النهارية: `bg-secondary` (#FFFBF0)
- الخلفية الليلية: `bg-secondary` (#13132A)
- الحدود العلوية والسفلية: 1px solid `border-gold` شفاف
- الـ padding العمودي: `space-16`

---

## رأس القسم — متمركز

**العنوان H3:**
- العربي: "شركاؤنا وشهاداتنا الدولية"
- الإنجليزي: "Our Partners & International Certifications"
- Cairo Bold 700 — 26px — `text-primary`

---

## التخطيط — عمودان

---

### القسم الأول — الاعتمادات والتراخيص

**العنوان الفرعي:**
- العربي: "تراخيص ومعايير دولية"
- الإنجليزي: "International Licenses & Standards"
- Cairo Bold 700 — 16px — `gold-deep`

**شبكة بطاقات 3 أعمدة:**

كل بطاقة:
- الخلفية: `bg-primary` في النهاري
- الحدود: 1px solid `border-light`
- الزوايا: `radius-lg`
- الـ padding: `space-4`
- نص مركزي
- عند hover: الحدود `border-gold`

| الاعتماد | التفاصيل |
|---|---|
| هيئة الأوراق المالية | ترخيص الإمارات |
| CFA Institute | معتمد دولياً |
| ISO 27001 | أمن المعلومات |
| FRM Certified | إدارة المخاطر |
| CISI | معهد الأوراق المالية |
| Shariah Compliant | توافق شرعي |

---

### القسم الثاني — الشركاء الاستراتيجيون

**العنوان الفرعي:**
- العربي: "شركاؤنا حول العالم"
- الإنجليزي: "Our Partners Around the World"
- Cairo Bold 700 — 16px — `gold-deep`

**شريط الشركاء المتحرك:**

الشركاء المعروضون:

| المؤسسة | النوع |
|---|---|
| Goldman Sachs | شراكة استثمارية |
| Bloomberg | بيانات مالية |
| MSCI | مؤشرات عالمية |
| SWIFT | تحويلات بنكية |
| Refinitiv | بيانات السوق |
| Fitch Ratings | تصنيف ائتماني |

تصميم كل شريك:
- اسم المؤسسة — Cairo Bold 700 — 15px — `text-muted`
- عند hover: `text-primary`
- الشريط يتحرك بشكل مستمر بنفس آلية LiveTicker

---

# 2.2.6 — قسم CTA الختامي

---

## الإطار العام

- الخلفية: `gradient-gold`
- الـ padding العمودي: `space-20`
- نفس الزخارف والعناصر الديكورية لقسم CTA الرئيسي

---

## المحتوى — متمركز

**أيقونة:**
- 🤝 — 48px — حركة `float`

**العنوان H2:**
- العربي: "هل أنت مستعد لبدء رحلتك الاستثمارية معنا؟"
- الإنجليزي: "Are You Ready to Begin Your Investment Journey With Us?"
- Cairo Black 900 — 42px — أبيض

**الوصف:**
- العربي: "استشارتك الأولى مجانية تماماً بلا أي التزامات. تحدث مع أحد خبرائنا الماليين المعتمدين واكتشف كيف يمكننا تحويل أهدافك المالية إلى واقع ملموس"
- الإنجليزي: "Your first consultation is completely free with no obligations whatsoever. Speak with one of our certified financial experts and discover how we can transform your financial goals into tangible reality"
- Cairo Regular 400 — 18px — أبيض بشفافية 85%
- العرض الأقصى: 600px

**الزران:**

زر رئيسي:
- الخلفية: `#FFFFFF`
- النص العربي: "احجز استشارتك المجانية الآن"
- النص الإنجليزي: "Book Your Free Consultation Now"
- Cairo Black 900 — 16px — `gold-deep`
- أيقونة `Calendar`
- وجهة: `/contact`
- عند hover: `translateY(-3px)` + ظل يكبر

زر ثانوي:
- حدود بيضاء شفافة
- النص العربي: "أو اتصل بنا مباشرة: +971 4 123 4567"
- النص الإنجليزي: "Or Call Us Directly: +971 4 123 4567"
- Cairo Bold 700 — 15px — أبيض
- أيقونة `Phone`
- رابط `tel:`

---

## السلوكيات التقنية للصفحة كاملة

| الميزة | التفاصيل |
|---|---|
| **Anchor Links** | زر "تعرف على فريقنا" يتمرر سلساً لقسم الفريق |
| **الخط الزمني** | `IntersectionObserver` يُشغل الحركة عند الدخول للشاشة |
| **CountUp** | الإحصائيات في Hero تعمل بـ CountUp عند الظهور |
| **الفريق hover** | كل بطاقة مستقلة في تأثير hover |
| **PDF Download** | رابط لملف PDF مخزن في الإعدادات |
| **SEO** | `meta description` + `og:image` + structured data |
| **الاستجابة** | الخط الزمني يتحول لعمود واحد على الموبايل |

---

> ✅ انتهت **2.2 صفحة من نحن**
>
> التالي: **2.3 صفحة الخدمات `/services`** — هل أكمل؟ 🎯
