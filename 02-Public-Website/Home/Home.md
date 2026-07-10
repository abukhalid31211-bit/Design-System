# 2.1 — الصفحة الرئيسية `/`

---

## الوصف العام

الصفحة الرئيسية هي واجهة ثروة كابيتال الأولى أمام الزائر، مصممة لتحقيق هدف واحد: تحويل الزائر المهتم إلى عميل يحجز استشارة. تتدفق الصفحة بشكل طبيعي من قسم لآخر، كل قسم يبني على الذي قبله ويقود للذي بعده.

---

## الهيكل العام

```
┌─────────────────────────────────────────┐
│         AnnouncementBar (اختياري)        │
├─────────────────────────────────────────┤
│              SiteHeader                 │
├─────────────────────────────────────────┤
│          2.1.1  Hero                    │
├─────────────────────────────────────────┤
│          2.1.2  LiveTicker              │
├─────────────────────────────────────────┤
│          2.1.3  TrustBadges             │
├─────────────────────────────────────────┤
│          2.1.4  ServicesSection         │
├─────────────────────────────────────────┤
│          2.1.5  StatsSection            │
├─────────────────────────────────────────┤
│          2.1.6  HowItWorks              │
├─────────────────────────────────────────┤
│          2.1.7  MarketsPreview          │
├─────────────────────────────────────────┤
│          2.1.8  WhyChooseUs             │
├─────────────────────────────────────────┤
│          2.1.9  Testimonials            │
├─────────────────────────────────────────┤
│          2.1.10 LatestNews              │
├─────────────────────────────────────────┤
│          2.1.11 CtaSection              │
├─────────────────────────────────────────┤
│              SiteFooter                 │
└─────────────────────────────────────────┘
```

---

# 2.1.1 — `Hero` قسم الترحيب الرئيسي

---

## الوصف العام

القسم الأضخم والأهم في الموقع، يشغل ارتفاع الشاشة الكاملة تقريباً. يجمع بين العنوان الرئيسي الجذاب وعناصر بصرية تعكس طبيعة المنصة المالية مع دعوة واضحة للتسجيل.

---

## الخلفية والزخرفة

### المظهر النهاري
- الخلفية الأساسية: `gradient-hero-light` — تدرج من أبيض لكريمي دافئ
- شبكة هندسية خفيفة جداً:
  - خطوط رأسية وأفقية متقاطعة
  - لون الخطوط: `border-gold` شفاف جداً — opacity 6%
  - المسافة بين الخطوط: 60px

### المظهر الليلي
- الخلفية: `gradient-hero-dark`
- الشبكة: نفس التصميم بألوان أفتح قليلاً

### العناصر الزخرفية
- كرة ضوئية كبيرة في الزاوية العلوية اليسرى:
  - تدرج دائري: `gold-primary` شفاف 15% → شفاف
  - blur: 80px
  - حركة: `float` بطيئة جداً
- كرة ضوئية متوسطة في الزاوية السفلية اليمنى:
  - تدرج دائري: `gold-deep` شفاف 10% → شفاف
  - blur: 60px
  - حركة: `float` بتأخير 2 ثانية

---

## التخطيط الداخلي — عمودان

الحاوية: `max-width: 1280px` — `padding: space-32` عمودي

```
┌──────────────────────┬──────────────────────┐
│   العمود النصي       │   العمود المرئي      │
│   (يمين — 55%)      │   (يسار — 45%)       │
└──────────────────────┴──────────────────────┘
```

---

## العمود النصي — يمين

### Badge الترحيب
بطاقة صغيرة دائرية الزوايا:
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-full`
- الـ padding: `space-2` عمودي — `space-4` أفقي

المحتوى:
- نقطة خضراء تنبض: `success` — 8px
- النص العربي: "شركة استثمارية مرخصة رسمياً • منذ عام 2010"
- النص الإنجليزي: "Officially Licensed Investment Firm • Since 2010"
- Cairo SemiBold 600 — 13px — `gold-deep`

حركة الظهور: `fade-up` — 200ms

---

### العنوان الرئيسي H1

**السطر الأول — تأثير الكتابة التلقائي:**
- النص العربي: "**استثماراتك**"
- النص الإنجليزي: "**Your Investments**"
- يُكتب حرفاً بحرف عند تحميل الصفحة — 80ms لكل حرف
- اللون: `gradient-gold` — تدرج على النص نفسه
- مؤشر وامض `|` بلون `gold-primary` يختفي بعد اكتمال الكتابة
- Cairo Black 900 — 64px (تابلت: 48px، موبايل: 36px)

**السطر الثاني:**
- النص العربي: "بأيدي خبراء موثوقين"
- النص الإنجليزي: "In the Hands of Trusted Experts"
- Cairo Black 900 — 64px (تابلت: 48px، موبايل: 36px)
- `text-primary`

**السطر الثالث:**
- النص العربي: "نحو مستقبل مالي أكثر ثباتاً وازدهاراً"
- النص الإنجليزي: "Toward a More Stable and Prosperous Financial Future"
- Cairo Bold 700 — 32px (تابلت: 24px، موبايل: 20px)
- `text-secondary`

حركة الظهور: `fade-up` — 300ms — تأخير 200ms

---

### فقرة الوصف

النص العربي:
> "نُدير استثماراتك في أسواق الأسهم العربية والعالمية، العملات الرقمية، المعادن النفيسة والطاقة، بخبرة احترافية تمتد لأكثر من خمسة عشر عاماً وفريق من أفضل المحللين الماليين المعتمدين"

النص الإنجليزي:
> "We manage your investments across Arab and global stock markets, cryptocurrencies, precious metals, and energy, with professional expertise spanning over fifteen years and a team of the best certified financial analysts"

- Cairo Regular 400 — 18px — `text-secondary`
- المسافة بين السطور: 1.8
- العرض الأقصى: 540px
- حركة الظهور: `fade-up` — 300ms — تأخير 400ms

---

### شريط الأزرار

**زر رئيسي:**
- الخلفية: `gradient-gold`
- الظل: `shadow-gold-md`
- الزوايا: `radius-md`
- الـ padding: `space-4` عمودي — `space-8` أفقي
- أيقونة `ArrowLeft` — أبيض — تتحرك 4px للأمام عند hover
- النص العربي: "تواصل مع مستشار مالي"
- النص الإنجليزي: "Talk to a Financial Advisor"
- Cairo Black 900 — 16px — أبيض
- وجهة: `/contact`
- عند hover: `translateY(-3px)` + `shadow-gold-lg`

**زر ثانوي:**
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 2px solid `border-gold`
- الزوايا: `radius-md`
- الـ padding: نفس الزر الرئيسي
- أيقونة `BarChart3` — `gold-deep`
- النص العربي: "استكشف خدماتنا"
- النص الإنجليزي: "Explore Our Services"
- Cairo Bold 700 — 16px — `gold-deep`
- وجهة: `/services`
- عند hover: الخلفية `gold-subtle` + `translateY(-3px)`

حركة الظهور: `fade-up` — 300ms — تأخير 500ms

---

### شريط المزايا السريعة

ثلاثة عناصر أفقية مع فاصل عمودي بين كل منها:

**العنصر الأول:**
- أيقونة `ShieldCheck` — `gold-primary`
- النص العربي: "ترخيص رسمي معتمد"
- النص الإنجليزي: "Officially Licensed"

**العنصر الثاني:**
- أيقونة `Sparkles` — `gold-primary`
- النص العربي: "استشارة أولى مجانية"
- النص الإنجليزي: "Free First Consultation"

**العنصر الثالث:**
- أيقونة `TrendingUp` — `gold-primary`
- النص العربي: "أكثر من $2 مليار أصول مُدارة"
- النص الإنجليزي: "Over $2B Assets Under Management"

تصميم كل عنصر:
- أيقونة صغيرة + النص
- Cairo Regular 400 — 13px — `text-secondary`
- الفاصل: 1px solid `border-light` — ارتفاع 14px

حركة الظهور: `fade-up` — 300ms — تأخير 600ms

---

### شريط الإحصائيات السريعة

حد علوي رفيع: 1px solid `border-gold` شفاف
الـ padding-top: `space-8`
ثلاثة إحصائيات أفقية:

**الإحصائية الأولى:**
- الإيموجي: 🌍
- الرقم: **15+** — JetBrains Mono Black — 28px — `gold-deep`
- التسمية العربية: "سوقاً مالياً عالمياً"
- التسمية الإنجليزية: "Global Financial Markets"
- Cairo Regular 400 — 12px — `text-muted`
- تأثير CountUp: يعد من 0 لـ 15 عند دخول القسم للشاشة

**الإحصائية الثانية:**
- الإيموجي: 💼
- الرقم: **5,000+**
- التسمية العربية: "مستثمر نشط"
- التسمية الإنجليزية: "Active Investors"

**الإحصائية الثالثة:**
- الإيموجي: 📈
- الرقم: **98.5%**
- التسمية العربية: "نسبة رضا العملاء"
- التسمية الإنجليزية: "Client Satisfaction Rate"

حركة الظهور: `fade-up` — 300ms — تأخير 700ms

---

## العمود المرئي — يسار

### الهيكل الكلي
دائرتان متحدتا المركز كإطار زخرفي خارجي:
- الدائرة الخارجية: حدود 1px solid `border-gold` شفاف 20%
- الدائرة الوسطى: حدود 1px solid `border-gold` شفاف 15%
- داخلهما: البطاقة الرئيسية

---

### البطاقة الرئيسية

**الإطار العام:**
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-gold` شفاف
- الزوايا: `radius-2xl`
- الظل: `shadow-gold-md`
- الـ padding: `space-6`

**القسم العلوي — معلومات المحفظة:**

صف أفقي:
- **يمين:**
  - تسمية: "قيمة المحفظة الإجمالية" — Cairo Regular 400 — 12px — `text-muted`
  - الرقم: **$1,284,920** — JetBrains Mono Black — 28px — `text-primary`
  - الـ margin-top: `space-1`
- **يسار:**
  - Badge النسبة:
    - الخلفية: `success-light`
    - الحدود: 1px solid `success` شفاف
    - الزوايا: `radius-sm`
    - النص: "▲ +12.4%" — JetBrains Mono Bold 700 — 13px — `success`

**الرسم البياني — SVG خطي:**
- العرض: كامل عرض البطاقة
- الارتفاع: 100px
- الخط: منحنى ناعم صاعد بشكل عام مع تذبذبات طبيعية
- لون الخط: `gold-primary` — strokeWidth: 2.5px
- تعبئة تحت الخط: تدرج من `gold-primary` بشفافية 35% → شفاف كلياً
- نقاط البيانات: 9 نقاط تمثل الأشهر الماضية

**عند hover على الرسم:**
- خط عمودي رفيع `gold-light` يتبع المؤشر
- نقطة دائرية `gold-primary` على الخط
- tooltip صغير يعرض القيمة والشهر

---

**القسم السفلي — توزيع الأصول:**
شبكة 3 بطاقات صغيرة:

| البطاقة | النص العربي | النص الإنجليزي | النسبة |
|---|---|---|---|
| أسهم | أسهم | Equities | 62% |
| رقمية | عملات رقمية | Crypto | 21% |
| ذهب | معادن | Metals | 17% |

تصميم كل بطاقة:
- الخلفية: `bg-secondary` في النهاري / `bg-tertiary` في الليلي
- الحدود: 1px solid `border-light`
- الزوايا: `radius-md`
- الـ padding: `space-3`
- التسمية: Cairo Regular 400 — 10px — `text-muted`
- النسبة: Cairo Black 900 — 16px — `gold-deep`
- شريط تقدم رفيع بـ `gradient-gold` أسفل كل بطاقة

---

### البطاقات العائمة

**البطاقة العائمة الأولى — BTC:**
- الموضع: خارج البطاقة الرئيسية — أعلى اليمين
- الخلفية النهارية: `bg-primary`
- الحدود: 1px solid `border-gold` شفاف
- الزوايا: `radius-lg`
- الظل: `shadow-md`
- الـ padding: `space-3` `space-4`
- المحتوى:
  - تسمية: "BTC/USD" — Cairo Bold 700 — 10px — `text-muted`
  - الرقم: "+2.4%" — JetBrains Mono Black — 18px — `success`
  - أيقونة `TrendingUp` — `success` — 14px
- حركة: `float` — 3s infinite

**البطاقة العائمة الثانية — الذهب:**
- الموضع: خارج البطاقة الرئيسية — أسفل اليسار
- نفس التصميم
- المحتوى:
  - تسمية: "XAU/USD" — `text-muted`
  - الرقم: "+0.9%" — `success`
- حركة: `float` — 3s infinite — تأخير 1s

**البطاقة العائمة الثالثة — تنبيه مباشر:**
- الموضع: يمين البطاقة الرئيسية — منتصف
- الخلفية: `gradient-gold`
- الزوايا: `radius-lg`
- الظل: `shadow-gold-sm`
- المحتوى:
  - أيقونة 🔔 أبيض
  - النص العربي: "فرصة استثمار جديدة"
  - النص الإنجليزي: "New Investment Opportunity"
  - Cairo Bold 700 — 11px — أبيض
- حركة: `float` — تأخير 1.5s

---

### حركات العمود المرئي
- الظهور: `fade-up` — 400ms — تأخير 300ms
- البطاقة الرئيسية تدور بزاوية خفيفة -3° ثم تستقر عند 0 عند التحميل

---

## مؤشر التمرير للأسفل

يظهر في أسفل قسم الـ Hero تماماً في المنتصف:

**التصميم:**
- نص علوي:
  - العربي: "اكتشف المزيد"
  - الإنجليزي: "Discover More"
  - Cairo Regular 400 — 11px — حروف كبيرة — تباعد 2px — `text-muted`
- مستطيل دائري الزوايا:
  - الحدود: 2px solid `border-gold` شفاف
  - الزوايا: `radius-full`
  - الأبعاد: 24px × 38px
  - داخله: نقطة `gold-primary` تتحرك من الأعلى للأسفل وتتكرر — 2s infinite
- حركة الظهور والاختفاء: `pulse-gold` خفيف

**السلوك:**
- قابل للضغط: ينزل الصفحة بمقدار ارتفاع النافذة
- يختفي بعد التمرير أكثر من 100px

---

## الاستجابة

### التابلت (768px - 1023px)
- العمودان يصبحان عموداً واحداً
- العمود المرئي يختفي
- النصوص تصغر للمستويات التابلت
- الأزرار تمتد لعرض كامل

### الموبايل (أقل من 768px)
- نفس التابلت مع نصوص أصغر
- شريط الإحصائيات يصبح عمودين
- شريط المزايا يصبح عموداً واحداً

---

## السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| **تأثير الكتابة** | يبدأ فور تحميل الصفحة — 80ms لكل حرف |
| **CountUp** | `IntersectionObserver` threshold 0.5 — يبدأ مرة واحدة فقط |
| **hover الرسم البياني** | `mousemove` على SVG يحسب موضع الـ tooltip |
| **البطاقات العائمة** | `will-change: transform` لتسريع الـ GPU |
| **مؤشر التمرير** | يختفي عند `scrollY > 100` |
| **الـ ARIA** | `role="banner"` على القسم + `aria-label` على الأزرار |

---

> ✅ انتهى **2.1.1 Hero**
>
> التالي: **2.1.2 TrustBadges + 2.1.3 ServicesSection + 2.1.4 StatsSection** — هل أكمل؟ 🎯
# 2.1.2 — `TrustBadges` شريط الثقة

---

## الوصف العام

شريط أفقي يمتد بعرض الصفحة الكامل يظهر مباشرة بعد الـ LiveTicker. يعرض أربعة عناصر ثقة رئيسية تعزز مصداقية المنصة وتطمئن الزائر. مصمم ليكون خفيفاً بصرياً لكن مؤثراً نفسياً.

---

## الإطار العام

- الخلفية النهارية: `bg-secondary` (#FFFBF0)
- الخلفية الليلية: `bg-tertiary` (#1A1A3A)
- الحدود العلوية والسفلية: 1px solid `border-gold` شفاف
- الـ padding: `space-6` عمودي

---

## المحتوى — 4 عناصر أفقية

العناصر موزعة بالتساوي مع فواصل عمودية بينها:

---

### العنصر الأول — الترخيص الرسمي

**الأيقونة:**
- `ShieldCheck` — `gold-primary` — 20px

**النصوص:**
- العنوان العربي: "ترخيص رسمي معتمد"
- العنوان الإنجليزي: "Officially Licensed & Regulated"
- Cairo Bold 700 — 14px — `text-primary`
- التفاصيل العربية: "مرخصون من هيئة الأوراق المالية — الإمارات"
- التفاصيل الإنجليزية: "Licensed by UAE Securities Authority"
- Cairo Regular 400 — 12px — `text-muted`

---

### العنصر الثاني — الجائزة

**الأيقونة:**
- `Award` — `gold-primary` — 20px

**النصوص:**
- العنوان العربي: "جائزة أفضل شركة استثمار 2024"
- العنوان الإنجليزي: "Best Investment Firm Award 2024"
- Cairo Bold 700 — 14px — `text-primary`
- التفاصيل العربية: "من مجلة Bloomberg Markets للشرق الأوسط"
- التفاصيل الإنجليزية: "Bloomberg Markets — Middle East Edition"
- Cairo Regular 400 — 12px — `text-muted`

---

### العنصر الثالث — العملاء

**الأيقونة:**
- `Users` — `gold-primary` — 20px

**النصوص:**
- العنوان العربي: "أكثر من 5,000 عميل موثوق"
- العنوان الإنجليزي: "Over 5,000 Trusted Clients"
- Cairo Bold 700 — 14px — `text-primary`
- التفاصيل العربية: "في 15 دولة حول العالم"
- التفاصيل الإنجليزية: "Across 15 Countries Worldwide"
- Cairo Regular 400 — 12px — `text-muted`

---

### العنصر الرابع — العائد

**الأيقونة:**
- `TrendingUp` — `gold-primary` — 20px

**النصوص:**
- العنوان العربي: "متوسط عائد سنوي +22%"
- العنوان الإنجليزي: "Average Annual Return +22%"
- Cairo Bold 700 — 14px — `text-primary`
- التفاصيل العربية: "على مدار السنوات الخمس الماضية"
- التفاصيل الإنجليزية: "Over the Past Five Years"
- Cairo Regular 400 — 12px — `text-muted`

---

## الفواصل بين العناصر

- خط عمودي: 1px solid `border-light`
- الارتفاع: 32px
- يختفي على الموبايل

---

## حركة الظهور

كل عنصر يظهر بـ `fade-up` مع تأخير متدرج:
- العنصر الأول: تأخير 0ms
- العنصر الثاني: تأخير 100ms
- العنصر الثالث: تأخير 200ms
- العنصر الرابع: تأخير 300ms

---

## الاستجابة

**التابلت:**
- عمودان بدلاً من أربعة
- الفواصل تختفي وتُستبدل بحدود بين البطاقات

**الموبايل:**
- عمود واحد
- كل عنصر بطاقة مستقلة

---
---

# 2.1.3 — `ServicesSection` قسم الخدمات

---

## الوصف العام

قسم يعرض خدمات ثروة كابيتال الست بشكل بطاقات تفاعلية جذابة. مصمم ليُوضح تنوع الخدمات ويدفع الزائر لاستكشاف تفاصيل كل خدمة.

---

## الإطار العام

- الخلفية النهارية: `bg-primary` (#FFFFFF)
- الخلفية الليلية: `bg-primary` (#0D0D1A)
- الـ padding العمودي: `space-24`

---

## رأس القسم — متمركز

**التسمية العلوية:**
- النص العربي: "خدماتنا الاستثمارية"
- النص الإنجليزي: "OUR INVESTMENT SERVICES"
- Cairo Black 900 — 11px — حروف كبيرة — تباعد 0.3em — `gold-deep`
- حد سفلي قصير 40px: `gradient-gold` — يتمركز أسفل النص

**العنوان H2:**
- النص العربي: "كل ما تحتاجه في مكان واحد"
- النص الإنجليزي: "Everything You Need in One Place"
- Cairo Black 900 — 42px — `text-primary`

**فقرة الوصف:**
- النص العربي: "نقدم مجموعة شاملة من خدمات الاستثمار المُدارة باحترافية، مصممة لتناسب أهدافك المالية ومستوى تحملك للمخاطر"
- النص الإنجليزي: "We offer a comprehensive suite of professionally managed investment services, designed to match your financial goals and risk tolerance"
- Cairo Regular 400 — 18px — `text-secondary`
- العرض الأقصى: 600px

---

## شبكة البطاقات

شبكة 3 أعمدة على الديسكتوب — 2 على التابلت — 1 على الموبايل
الـ gap: `space-6`

---

### بطاقة 1 — الأسهم الخليجية والعربية

**الإطار:**
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- الـ padding: `space-8`
- overflow: hidden
- position: relative

**الخط العلوي:**
- 3px عرض كامل البطاقة
- `gradient-gold`
- `scale(0→1)` من اليمين عند hover — 300ms

**أيقونة الخدمة:**
- مربع دائري الزوايا `radius-lg`
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الأيقونة: `TrendingUp` — `gold-deep` — 28px

**الإيموجي الزخرفي:**
- 📈 — خلفية شفافة — موضع: أعلى يسار البطاقة — opacity 6%
- حجم ضخم: 80px — زخرفة فقط

**معدل العائد:**
- Badge في أعلى يسار البطاقة
- الخلفية: `success-light`
- الحدود: 1px solid `success` شفاف
- الزوايا: `radius-sm`
- النص: "+18.5% متوسط سنوي" / "+18.5% Avg. Annual"
- JetBrains Mono Bold 700 — 12px — `success`

**عنوان الخدمة:**
- العربي: "الأسهم الخليجية والعربية"
- الإنجليزي: "Gulf & Arab Equities"
- Cairo Bold 700 — 20px — `text-primary`
- الـ margin-top: `space-4`

**وصف الخدمة:**
- العربي: "إدارة استثماراتك في أسواق تداول السعودية، أبوظبي، دبي، الكويت ومصر بفريق من الخبراء المحليين المتخصصين"
- الإنجليزي: "Manage your investments in Saudi Tadawul, Abu Dhabi, Dubai, Kuwait, and Egypt markets with a team of specialized local experts"
- Cairo Regular 400 — 14px — `text-secondary`
- المسافة بين السطور: 1.7

**قائمة المميزات:**
أربعة عناصر في شبكة عمودين:
- أيقونة `CheckCircle` صغيرة — `gold-primary`
- العربي: "تحليل يومي للأسهم" — "محافظ مخصصة" — "تقارير شهرية مفصلة" — "دعم مباشر 24/7"
- الإنجليزي: "Daily Stock Analysis" — "Custom Portfolios" — "Detailed Monthly Reports" — "24/7 Direct Support"
- Cairo Regular 400 — 13px — `text-secondary`

**رابط الاستكشاف:**
- صف أفقي في أسفل البطاقة
- الحد العلوي: 1px solid `border-light`
- الـ padding-top: `space-4`
- النص العربي: "اكتشف الخدمة"
- النص الإنجليزي: "Explore Service"
- Cairo Bold 700 — 14px — `gold-deep`
- أيقونة سهم `ArrowLeft` في العربي / `ArrowRight` في الإنجليزي
- عند hover: السهم يتحرك 4px + النص يتحرك معه
- وجهة: `/service/gulf-stocks`

**سلوك البطاقة عند hover:**
- الحدود: `border-gold` صلبة
- `translateY(-4px)`
- الظل: `shadow-gold-sm`
- الخط العلوي يظهر
- انتقال: 200ms `ease-out`

---

### بطاقة 2 — الأسهم العالمية

**نفس هيكل البطاقة 1 مع:**

**أيقونة الخدمة:** `Globe` — `gold-deep`
**الإيموجي الزخرفي:** 🌍
**معدل العائد:** "+22.3%"

**عنوان:**
- العربي: "الأسهم العالمية"
- الإنجليزي: "Global Equities"

**وصف:**
- العربي: "وصول مباشر إلى أكبر أسواق المال العالمية — وول ستريت، ناسداك، لندن وطوكيو — مع تحليلات متقدمة مدعومة بالذكاء الاصطناعي"
- الإنجليزي: "Direct access to the world's largest financial markets — Wall Street, NASDAQ, London and Tokyo — with advanced AI-powered analytics"

**المميزات:**
- العربي: "15+ سوق عالمي" — "تحليل AI معتمد" — "تحوط العملات" — "تقارير ربعية"
- الإنجليزي: "15+ Global Markets" — "Certified AI Analysis" — "Currency Hedging" — "Quarterly Reports"

**وجهة:** `/service/global-stocks`

---

### بطاقة 3 — العملات الرقمية

**أيقونة الخدمة:** `Bitcoin` — `gold-deep`
**الإيموجي الزخرفي:** ₿
**معدل العائد:** "+45.8%"

**عنوان:**
- العربي: "العملات الرقمية"
- الإنجليزي: "Cryptocurrencies"

**وصف:**
- العربي: "محافظ منوّعة من Bitcoin وEthereum والأصول الرقمية الواعدة، مع حماية مؤسسية متعددة الطبقات وإدارة مخاطر متقدمة"
- الإنجليزي: "Diversified portfolios of Bitcoin, Ethereum, and promising digital assets, with multi-layer institutional protection and advanced risk management"

**المميزات:**
- العربي: "حفظ Cold Storage آمن" — "تنويع ذكي" — "إدارة المخاطر" — "تقارير ضريبية"
- الإنجليزي: "Secure Cold Storage" — "Smart Diversification" — "Risk Management" — "Tax Reports"

**وجهة:** `/service/crypto`

---

### بطاقة 4 — صناديق الاستثمار

**أيقونة الخدمة:** `Building2` — `gold-deep`
**الإيموجي الزخرفي:** 🏛
**معدل العائد:** "+14.2%"

**عنوان:**
- العربي: "صناديق الاستثمار"
- الإنجليزي: "Investment Funds"

**وصف:**
- العربي: "صناديق متخصصة بمستويات مخاطر متعددة — من الصناديق المحافِظة ذات الدخل الثابت إلى صناديق النمو العدواني — تُدار من أفضل المحللين المعتمدين"
- الإنجليزي: "Specialized funds with multiple risk levels — from conservative fixed-income funds to aggressive growth funds — managed by the best certified analysts"

**المميزات:**
- العربي: "صناديق إسلامية معتمدة" — "صناديق نمو" — "ETF عالمية" — "استرداد مرن"
- الإنجليزي: "Certified Islamic Funds" — "Growth Funds" — "Global ETFs" — "Flexible Redemption"

**وجهة:** `/service/funds`

---

### بطاقة 5 — المعادن والذهب

**أيقونة الخدمة:** `Gem` — `gold-deep`
**الإيموجي الزخرفي:** 💎
**معدل العائد:** "+11.7%"

**عنوان:**
- العربي: "المعادن والذهب"
- الإنجليزي: "Metals & Gold"

**وصف:**
- العربي: "تحوّط ذكي عبر الذهب والفضة والبلاتين كملاذ آمن ضد التضخم وتقلبات السوق، مع خيار الذهب الفيزيائي وخدمة التخزين الآمن"
- الإنجليزي: "Smart hedging through gold, silver, and platinum as a safe haven against inflation and market volatility, with physical gold option and secure storage service"

**المميزات:**
- العربي: "ذهب فيزيائي" — "عقود آجلة" — "ETF معادن" — "تحوط تضخم"
- الإنجليزي: "Physical Gold" — "Futures Contracts" — "Metal ETFs" — "Inflation Hedge"

**وجهة:** `/service/metals`

---

### بطاقة 6 — النفط والطاقة

**أيقونة الخدمة:** `Fuel` — `gold-deep`
**الإيموجي الزخرفي:** ⛽
**معدل العائد:** "+16.9%"

**عنوان:**
- العربي: "النفط والطاقة"
- الإنجليزي: "Oil & Energy"

**وصف:**
- العربي: "استثمارات في عقود النفط الخام WTI وبرنت، وأسهم شركات الطاقة المتجددة العالمية، مع أدوات تحوط متقدمة لإدارة مخاطر أسعار الطاقة"
- الإنجليزي: "Investments in WTI and Brent crude oil contracts, global renewable energy company equities, with advanced hedging tools for energy price risk management"

**المميزات:**
- العربي: "نفط WTI وبرنت" — "طاقة متجددة" — "أسهم طاقة" — "تحوط نفطي"
- الإنجليزي: "WTI & Brent Oil" — "Renewable Energy" — "Energy Equities" — "Oil Hedging"

**وجهة:** `/service/energy`

---

## رابط عرض كل الخدمات

أسفل الشبكة في المنتصف:
- النص العربي: "عرض جميع الخدمات التفصيلية"
- النص الإنجليزي: "View All Services in Detail"
- Cairo Bold 700 — 15px — `gold-deep`
- أيقونة سهم
- حد سفلي ذهبي
- وجهة: `/services`
- عند hover: يتحرك للأمام 4px

---

## السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| **الظهور** | البطاقات تظهر بـ `fade-up` متتالية عند الدخول للشاشة |
| **البيانات** | تُجلب من الإعدادات مع fallback للبيانات الافتراضية |
| **الـ ARIA** | `role="list"` على الشبكة + `role="listitem"` على كل بطاقة |

---
---

# 2.1.4 — `StatsSection` قسم الإحصائيات

---

## الوصف العام

شريط إحصائيات مؤثر يعرض أبرز أرقام ثروة كابيتال بتأثير عد تصاعدي عند دخول القسم للشاشة. مصمم ليكون نقطة إقناع بصرية قوية تعزز ثقة الزائر بالمنصة.

---

## الإطار العام

- الخلفية النهارية: تدرج من `bg-secondary` إلى `bg-tertiary`
- الخلفية الليلية: تدرج من `bg-secondary` إلى `bg-tertiary`
- الحدود العلوية والسفلية: 1px solid `border-gold` شفاف
- الـ padding العمودي: `space-20`
- position: relative
- overflow: hidden

**الزخرفة الخلفية:**
- دائرة ضوئية كبيرة في المنتصف: `gold-primary` بشفافية 4% — blur: 100px

---

## رأس القسم — متمركز

**التسمية:**
- العربي: "ثروة بالأرقام"
- الإنجليزي: "WEALTH IN NUMBERS"
- نفس تنسيق التسميات السابقة

**العنوان H2:**
- العربي: "أرقام تتحدث عن نفسها"
- الإنجليزي: "Numbers That Speak for Themselves"
- Cairo Black 900 — 42px — `text-primary`

---

## شبكة الإحصائيات — 4 خانات

شبكة أفقية 4 أعمدة مع فواصل عمودية ذهبية بين كل خانة.

---

### الخانة الأولى — الأصول المُدارة

**الأيقونة:**
- `DollarSign` داخل دائرة `gold-subtle` — `gold-deep` — 24px

**الرقم:**
- القيمة الفعلية: **2,000**
- البادئة: "$"
- اللاحقة: "M+"
- العرض: "$2,000M+" ثم يُقرأ كـ "$2B+"
- JetBrains Mono Black — 56px — `gold-deep`
- تأثير CountUp: يعد من 0 بـ cubic-bezier easing — 2000ms

**التسمية:**
- العربي: "مليون دولار أصول مُدارة"
- الإنجليزي: "Million Dollars Assets Under Management"
- Cairo Regular 400 — 15px — `text-secondary`

**الوصف الإضافي:**
- العربي: "ونمو مستمر عاماً بعد عام"
- الإنجليزي: "And growing year over year"
- Cairo Regular 400 — 13px — `text-muted`

---

### الخانة الثانية — العملاء النشطون

**الأيقونة:** `Users` — `gold-deep`

**الرقم:**
- القيمة: **5,000**
- اللاحقة: "+"
- نفس تنسيق الخانة الأولى

**التسمية:**
- العربي: "عميل نشط ومرضٍ"
- الإنجليزي: "Active & Satisfied Clients"

**الوصف:**
- العربي: "في 15 دولة حول العالم"
- الإنجليزي: "Across 15 Countries Worldwide"

---

### الخانة الثالثة — نسبة الرضا

**الأيقونة:** `Star` — `gold-deep`

**الرقم:**
- القيمة: **98.5**
- اللاحقة: "%"
- نفس التنسيق

**التسمية:**
- العربي: "نسبة رضا العملاء"
- الإنجليزي: "Client Satisfaction Rate"

**الوصف:**
- العربي: "وفق آخر استطلاع سنوي"
- الإنجليزي: "Based on Latest Annual Survey"

---

### الخانة الرابعة — سنوات الخبرة

**الأيقونة:** `Award` — `gold-deep`

**الرقم:**
- القيمة: **15**
- اللاحقة: "+"
- البادئة: "+"
- نفس التنسيق

**التسمية:**
- العربي: "عاماً من الخبرة الموثوقة"
- الإنجليزي: "Years of Trusted Expertise"

**الوصف:**
- العربي: "منذ التأسيس عام 2010"
- الإنجليزي: "Since Our Founding in 2010"

---

## الفواصل بين الخانات

- خط عمودي: 1px solid `border-gold` شفاف
- الارتفاع: 80px
- يختفي على التابلت والموبايل

---

## حركة الظهور والعد

**محرك الظهور:**
- `IntersectionObserver` threshold: 0.4
- عند الدخول للشاشة: كل خانة تظهر بـ `fade-up` متتالية

**تأثير CountUp:**
- يبدأ فور ظهور كل خانة في الشاشة
- المدة: 2000ms
- التسارع: `ease-out cubic` — يبدأ سريعاً ويتباطأ عند الوصول للرقم النهائي
- يتشغل مرة واحدة فقط لكل خانة

**الأرقام الوسيطة:**
- تظهر بخط monospace
- تنسيق بالفواصل الألفية: `toLocaleString('ar-SA')` أو `'en-US'` حسب اللغة

---

## الاستجابة

**التابلت:**
- عمودان بدلاً من أربعة
- الفواصل تختفي

**الموبايل:**
- عمود واحد
- كل خانة تحتل عرضاً كاملاً

---

## السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| **CountUp** | `IntersectionObserver` — يبدأ مرة واحدة فقط |
| **الأرقام الكسرية** | 98.5% تعد بخطوة 0.1 |
| **تنسيق الأرقام** | `toLocaleString` حسب اللغة الحالية |
| **الـ ARIA** | `aria-label` يحتوي القيمة النهائية للقارئات الصوتية |

---

> ✅ انتهت **2.1.2 + 2.1.3 + 2.1.4**
>
> التالي: **2.1.5 HowItWorks + 2.1.6 MarketsPreview + 2.1.7 WhyChooseUs** — هل أكمل؟ 🎯
# 2.1.5 — `HowItWorks` كيف نعمل

---

## الوصف العام

قسم يشرح للزائر خطوات العمل مع ثروة كابيتال بشكل بسيط ومرئي. مصمم ليُزيل الغموض ويُقلل من الحاجز النفسي أمام الزائر المتردد ويدفعه نحو اتخاذ قرار التواصل.

---

## الإطار العام

- الخلفية النهارية: `bg-primary` (#FFFFFF)
- الخلفية الليلية: `bg-primary` (#0D0D1A)
- الحدود العلوية والسفلية: 1px solid `border-light`
- الـ padding العمودي: `space-24`

---

## رأس القسم — متمركز

**التسمية:**
- العربي: "خطواتك نحو الثروة"
- الإنجليزي: "YOUR PATH TO WEALTH"
- نفس تنسيق التسميات السابقة — `gold-deep`

**العنوان H2:**
- العربي: "أربع خطوات تبدأ رحلتك"
- الإنجليزي: "Four Steps to Begin Your Journey"
- Cairo Black 900 — 42px — `text-primary`

**فقرة الوصف:**
- العربي: "العملية بسيطة وشفافة — من الاستشارة الأولى حتى إدارة محفظتك الاستثمارية بالكامل، نحن معك في كل خطوة"
- الإنجليزي: "The process is simple and transparent — from the first consultation to full portfolio management, we are with you every step of the way"
- Cairo Regular 400 — 17px — `text-secondary`
- العرض الأقصى: 560px

---

## شبكة الخطوات — 4 بطاقات

شبكة 4 أعمدة على الديسكتوب — 2 على التابلت — 1 على الموبايل

**الخط الرابط بين الخطوات:**
- يظهر على الديسكتوب فقط
- خط أفقي منقوط: `border-gold` شفاف
- يمتد من منتصف دائرة رقم خطوة لمنتصف الدائرة التالية
- لا يظهر بعد الخطوة الأخيرة

---

### الخطوة 1 — استشارة مجانية

**دائرة الرقم:**
- دائرة `radius-full`
- الخلفية: `gradient-gold`
- الظل: `shadow-gold-sm`
- النص: "01" — JetBrains Mono Black — 20px — أبيض
- تحتها خط رابط منقوط

**مربع الأيقونة:**
- مربع `radius-lg`
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الأيقونة: `Phone` — `gold-deep` — 22px
- الـ margin-top: `space-5`

**العنوان H3:**
- العربي: "استشارة مجانية"
- الإنجليزي: "Free Consultation"
- Cairo Bold 700 — 18px — `text-primary`
- الـ margin-top: `space-4`

**الوصف:**
- العربي: "نجتمع معك سواء عبر الإنترنت أو وجهاً لوجه لفهم أهدافك المالية ومستوى تحملك للمخاطر بدون أي التزامات"
- الإنجليزي: "We meet with you online or face-to-face to understand your financial goals and risk tolerance with absolutely no obligations"
- Cairo Regular 400 — 14px — `text-secondary`
- المسافة بين السطور: 1.7

**الوسم الزمني:**
- أيقونة `Clock` — `text-muted` — 12px
- العربي: "30 دقيقة فقط"
- الإنجليزي: "Only 30 Minutes"
- Cairo Regular 400 — 12px — `text-muted`

---

### الخطوة 2 — تصميم المحفظة

**دائرة الرقم:** "02" — نفس التصميم

**مربع الأيقونة:**
- الأيقونة: `ClipboardList` — `gold-deep`

**العنوان:**
- العربي: "تصميم محفظتك"
- الإنجليزي: "Portfolio Design"

**الوصف:**
- العربي: "يقوم فريقنا من المحللين الماليين المعتمدين بتصميم خطة استثمارية مخصصة 100% تتناسب مع أهدافك وظروفك المالية"
- الإنجليزي: "Our team of certified financial analysts designs a 100% customized investment plan perfectly tailored to your goals and financial circumstances"

**الوسم الزمني:**
- العربي: "48 ساعة للتحضير"
- الإنجليزي: "48 Hours to Prepare"

---

### الخطوة 3 — التنفيذ والإدارة

**دائرة الرقم:** "03"

**مربع الأيقونة:**
- الأيقونة: `Briefcase` — `gold-deep`

**العنوان:**
- العربي: "التنفيذ والإدارة"
- الإنجليزي: "Execution & Management"

**الوصف:**
- العربي: "ننفذ استراتيجيتك الاستثمارية بدقة ونديرها بشكل نشط ومستمر، مع مراقبة يومية لأداء محفظتك ومتابعة حركة الأسواق"
- الإنجليزي: "We execute your investment strategy with precision and actively manage it on an ongoing basis, with daily monitoring of your portfolio performance and market movements"

**الوسم الزمني:**
- العربي: "إدارة يومية مستمرة"
- الإنجليزي: "Continuous Daily Management"

---

### الخطوة 4 — المتابعة والتحسين

**دائرة الرقم:** "04"

**مربع الأيقونة:**
- الأيقونة: `LineChart` — `gold-deep`

**العنوان:**
- العربي: "المتابعة والتحسين"
- الإنجليزي: "Follow-up & Optimization"

**الوصف:**
- العربي: "تلقّ تقارير دورية مفصلة عن أداء محفظتك، ونراجع معك الاستراتيجية بشكل ربعي لضمان توافقها مع أهدافك المتطورة"
- الإنجليزي: "Receive detailed periodic reports on your portfolio performance, and we review the strategy with you quarterly to ensure it aligns with your evolving goals"

**الوسم الزمني:**
- العربي: "تقارير شهرية وربعية"
- الإنجليزي: "Monthly & Quarterly Reports"

---

## بطاقة CTA أسفل الخطوات

بطاقة واسعة مركزية:
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-2xl`
- الـ padding: `space-8`
- المحتوى في المنتصف:
  - أيقونة 🚀
  - العنوان العربي: "جاهز للبدء؟ استشارتك المجانية تنتظرك"
  - العنوان الإنجليزي: "Ready to Start? Your Free Consultation Awaits"
  - Cairo Bold 700 — 20px — `text-primary`
  - زر: "احجز الآن مجاناً" / "Book Now for Free"
  - `gradient-gold` + `shadow-gold-md`
  - وجهة: `/contact`

---

## السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| **الظهور** | الخطوات تظهر بـ `fade-up` متتالية — تأخير 150ms بين كل خطوة |
| **الخط الرابط** | يظهر بـ `progress-bar` animation عند دخول القسم للشاشة |
| **الـ ARIA** | `role="list"` على الشبكة + `aria-label` يحتوي رقم الخطوة |

---
---

# 2.1.6 — `MarketsPreview` معاينة الأسواق

---

## الوصف العام

قسم يعرض نظرة سريعة على أسعار الأصول المالية الرئيسية في الوقت الفعلي تقريباً. مصمم ليُظهر للزائر أن المنصة تتابع الأسواق باستمرار وتُوفر بيانات حية وموثوقة.

---

## الإطار العام

- الخلفية النهارية: `bg-secondary` (#FFFBF0)
- الخلفية الليلية: `bg-secondary` (#13132A)
- الـ padding العمودي: `space-24`

---

## رأس القسم — صف أفقي

**الجانب الأيمن:**

التسمية:
- العربي: "الأسواق المالية"
- الإنجليزي: "FINANCIAL MARKETS"
- نفس تنسيق التسميات

العنوان H2:
- العربي: "أسعار حية من الأسواق العالمية"
- الإنجليزي: "Live Prices from Global Markets"
- Cairo Black 900 — 36px — `text-primary`

**الجانب الأيسر:**

رابط عرض الكل:
- العربي: "عرض جميع الأسواق"
- الإنجليزي: "View All Markets"
- Cairo Bold 700 — 14px — `gold-deep`
- أيقونة سهم — تتحرك عند hover
- وجهة: `/markets`

Badge تحديث:
- نقطة خضراء تنبض
- العربي: "يتحدث كل 30 ثانية"
- الإنجليزي: "Updates every 30 seconds"
- Cairo Regular 400 — 12px — `text-muted`

---

## شريط التبويبات

أربعة أزرار أفقية:

| العربي | الإنجليزي | المفتاح |
|---|---|---|
| الأسهم | Stocks | stocks |
| العملات الرقمية | Crypto | crypto |
| المعادن | Metals | metals |
| الطاقة | Energy | energy |

تصميم كل زر:
- الحالة العادية: الخلفية شفافة + الحدود `border-default` + النص `text-secondary`
- الحالة النشطة: الخلفية `gradient-gold` + الظل `shadow-gold-sm` + النص أبيض
- الزوايا: `radius-md`
- الـ padding: `space-3` عمودي — `space-5` أفقي
- Cairo Bold 700 — 14px
- الانتقال: 200ms

---

## جدول الأسعار

### الإطار
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- overflow: hidden

### رأس الجدول

5 أعمدة:

| العمود | العربي | الإنجليزي | الظهور |
|---|---|---|---|
| الأصل | الأصل | Asset | دائماً |
| الرمز | الرمز | Symbol | تابلت فأعلى |
| السعر | السعر الحالي | Current Price | دائماً |
| التغيير | التغيير | Change | دائماً |
| الرسم | الأداء | Performance | ديسكتوب فقط |

تصميم الرأس:
- الخلفية: `bg-secondary` في النهاري — `bg-tertiary` في الليلي
- الحد السفلي: 1px solid `border-light`
- النص: Cairo Bold 700 — 12px — حروف كبيرة — `text-muted`
- الـ padding: `space-4` عمودي — `space-5` أفقي

---

### صفوف الجدول

**بيانات تبويب الأسهم:**

| الاسم العربي | الاسم الإنجليزي | الرمز | السعر | التغيير |
|---|---|---|---|---|
| أرامكو السعودية | Saudi Aramco | 2222.SR | 35.20 ر.س | +1.4% |
| بنك الراجحي | Al Rajhi Bank | 1120.SR | 91.80 ر.س | -0.8% |
| سابك | SABIC | 2010.SR | 83.50 ر.س | +0.3% |
| مصرف أبوظبي | ADCB Bank | ADCB | 9.42 د.إ | +2.1% |
| أبل | Apple | AAPL | $192.53 | +0.6% |
| NVIDIA | NVIDIA | NVDA | $875.40 | +3.2% |

**بيانات تبويب العملات الرقمية:**

| الاسم العربي | الاسم الإنجليزي | الرمز | السعر | التغيير |
|---|---|---|---|---|
| بيتكوين | Bitcoin | BTC/USD | $67,320 | +2.4% |
| إيثيريوم | Ethereum | ETH/USD | $3,512 | -1.2% |
| سولانا | Solana | SOL/USD | $175 | +4.1% |
| ريبل | Ripple | XRP/USD | $0.52 | -0.4% |
| بينانس كوين | BNB | BNB/USD | $588 | +0.8% |
| كارديانو | Cardano | ADA/USD | $0.46 | +1.5% |

**بيانات تبويب المعادن:**

| الاسم العربي | الاسم الإنجليزي | الرمز | السعر | التغيير |
|---|---|---|---|---|
| الذهب | Gold | XAU/USD | $2,325/oz | +0.5% |
| الفضة | Silver | XAG/USD | $29.80/oz | -0.3% |
| البلاتين | Platinum | XPT/USD | $993/oz | +1.1% |
| البلاديوم | Palladium | XPD/USD | $925/oz | -1.8% |

**بيانات تبويب الطاقة:**

| الاسم العربي | الاسم الإنجليزي | الرمز | السعر | التغيير |
|---|---|---|---|---|
| النفط الخام WTI | WTI Crude Oil | CL | $79.40/bbl | +1.2% |
| برنت الخام | Brent Crude | BZ | $83.10/bbl | +0.9% |
| الغاز الطبيعي | Natural Gas | NG | $2.18/MMBtu | -2.1% |

---

### تصميم كل صف

**الحالة العادية:**
- الحد السفلي: 1px solid `border-light` شفاف
- الخلفية: شفافة
- الـ padding: `space-4` عمودي — `space-5` أفقي

**عند hover:**
- الخلفية: `gold-subtle`
- انتقال: 150ms

**خلية الأصل:**
- اسم الأصل — Cairo Bold 700 — 14px — `text-primary`

**خلية الرمز:**
- Badge صغير: الخلفية `bg-tertiary` + الحدود `border-default`
- الزوايا: `radius-sm`
- النص: JetBrains Mono Regular — 12px — `text-muted`

**خلية السعر:**
- JetBrains Mono Bold 700 — 14px — `text-primary`

**خلية التغيير:**
Badge ملون:
- صاعد:
  - الخلفية: `success-light`
  - الحدود: `success` شفاف
  - أيقونة `TrendingUp` — `success` — 12px
  - النص: "+X.X%" — JetBrains Mono Bold 700 — 12px — `success`
- هابط:
  - الخلفية: `error-light`
  - الحدود: `error` شفاف
  - أيقونة `TrendingDown` — `error`
  - النص: "-X.X%" — `error`
  - الزوايا: `radius-sm`

**خلية الأداء — رسم بياني مصغر:**
- SVG صغير عرض 80px ارتفاع 28px
- خط بياني بسيط يعكس اتجاه السعر
- صاعد: لون `success` شفاف 60%
- هابط: لون `error` شفاف 60%

**تحديث السعر:**
- عند تغير السعر للأعلى: يومض بـ `success` مرة واحدة — 600ms
- عند تغير السعر للأسفل: يومض بـ `error` مرة واحدة — 600ms

---

### ذيل الجدول

صف سفلي:
- يمين: نص عدد الصفوف المعروضة — `text-muted` — 12px
- يسار: نص التنبيه:
  - العربي: "⚠️ الأسعار لأغراض معلوماتية فقط وقد تكون متأخرة 15 دقيقة. لا تُعدّ نصيحة استثمارية"
  - الإنجليزي: "⚠️ Prices are for informational purposes only and may be delayed 15 minutes. Not investment advice"
  - Cairo Regular 400 — 12px — `text-muted`

---

## السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| **التبويبات** | تغيير التبويب يُحدث الجدول بـ `fade` ناعم |
| **التحديث** | `setInterval` كل 30 ثانية — يجلب من API |
| **وميض التحديث** | `keyframes` flash سريع عند تغير القيمة |
| **الاستجابة** | أعمدة تختفي تدريجياً على الشاشات الأصغر |
| **الأداء** | `virtualization` إذا تجاوز عدد الصفوف 50 |

---
---

# 2.1.7 — `WhyChooseUs` لماذا تختار ثروة كابيتال

---

## الوصف العام

قسم يعرض المزايا التنافسية لثروة كابيتال بشكل بطاقات مرئية جذابة. مصمم للإجابة على السؤال الرئيسي في ذهن الزائر المتردد — "لماذا أختار هذه المنصة تحديداً؟"

---

## الإطار العام

- الخلفية النهارية: `bg-tertiary` (#FFF8E1)
- الخلفية الليلية: `bg-tertiary` (#1A1A3A)
- الحدود العلوية والسفلية: 1px solid `border-gold` شفاف
- الـ padding العمودي: `space-24`

---

## رأس القسم — متمركز

**التسمية:**
- العربي: "مزايانا التنافسية"
- الإنجليزي: "OUR COMPETITIVE ADVANTAGES"

**العنوان H2:**
- العربي: "لماذا يثق بنا آلاف المستثمرين"
- الإنجليزي: "Why Thousands of Investors Trust Us"
- Cairo Black 900 — 42px — `text-primary`

**فقرة الوصف:**
- العربي: "لأننا لا نكتفي بإدارة أموالك — نبني معك علاقة طويلة الأمد مبنية على الشفافية الكاملة والنتائج الحقيقية الموثقة"
- الإنجليزي: "Because we don't just manage your money — we build a long-term relationship with you based on complete transparency and real documented results"
- Cairo Regular 400 — 17px — `text-secondary`
- العرض الأقصى: 580px

---

## تخطيط القسم — عمودان

```
┌──────────────────────┬──────────────────────┐
│   شبكة المزايا       │   بطاقة الضمان       │
│   (يمين — 60%)      │   (يسار — 40%)       │
└──────────────────────┴──────────────────────┘
```

---

## الجانب الأيمن — شبكة المزايا الست

شبكة عمودان — 3 صفوف

---

### الميزة 1 — الترخيص الرسمي

**الأيقونة:**
- `Shield` داخل مربع `radius-lg`
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الأيقونة: `gold-deep` — 24px

**العنوان:**
- العربي: "ترخيص رسمي معتمد"
- الإنجليزي: "Official Licensed Regulation"
- Cairo Bold 700 — 16px — `text-primary`

**الوصف:**
- العربي: "مرخصون ومنظمون من هيئات رقابية معتمدة في الإمارات والمملكة العربية السعودية، ونلتزم بأعلى معايير الامتثال المالي الدولي"
- الإنجليزي: "Licensed and regulated by recognized regulatory bodies in UAE and Saudi Arabia, adhering to the highest international financial compliance standards"
- Cairo Regular 400 — 13px — `text-secondary`
- المسافة بين السطور: 1.7

**سلوك البطاقة:**
- الخلفية النهارية: `bg-primary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- الـ padding: `space-6`
- عند hover: الحدود `border-gold` + `translateY(-3px)` + `shadow-gold-sm`
- انتقال: 200ms

---

### الميزة 2 — خبرة 15 سنة

**الأيقونة:** `Award` — `gold-deep`

**العنوان:**
- العربي: "خبرة تمتد لـ 15 عاماً"
- الإنجليزي: "15 Years of Deep Expertise"

**الوصف:**
- العربي: "فريق من أكثر من 30 محللاً مالياً معتمداً حاصلين على شهادات CFA وCFP من أفضل الجامعات والمؤسسات المالية العالمية"
- الإنجليزي: "A team of over 30 certified financial analysts holding CFA and CFP designations from the world's top universities and financial institutions"

---

### الميزة 3 — إدارة شخصية

**الأيقونة:** `Users` — `gold-deep`

**العنوان:**
- العربي: "مستشار مالي مخصص لك"
- الإنجليزي: "Your Dedicated Financial Advisor"

**الوصف:**
- العربي: "كل عميل يحصل على مستشار مالي مخصص يعرف أهدافه ويتابع محفظته بشكل شخصي ويتواصل معه بانتظام لضمان تحقيق النتائج المطلوبة"
- الإنجليزي: "Every client receives a dedicated financial advisor who knows their goals, monitors their portfolio personally, and communicates regularly to ensure desired results are achieved"

---

### الميزة 4 — دعم 24/7

**الأيقونة:** `Clock` — `gold-deep`

**العنوان:**
- العربي: "دعم متواصل على مدار الساعة"
- الإنجليزي: "Round-the-Clock Continuous Support"

**الوصف:**
- العربي: "فريق دعم عملاء متاح 24 ساعة يومياً 7 أيام في الأسبوع باللغتين العربية والإنجليزية عبر الهاتف، البريد الإلكتروني، والمحادثة الفورية"
- الإنجليزي: "Customer support team available 24 hours a day, 7 days a week in both Arabic and English via phone, email, and live chat"

---

### الميزة 5 — أمان مؤسسي

**الأيقونة:** `Lock` — `gold-deep`

**العنوان:**
- العربي: "أمان بمستوى البنوك العالمية"
- الإنجليزي: "Bank-Grade Security Standards"

**الوصف:**
- العربي: "أصولك محفوظة في حسابات منفصلة لدى بنوك حاضنة مرخصة، مع تشفير بنكي متعدد الطبقات وحماية تأمينية تصل لـ $500,000 للحساب"
- الإنجليزي: "Your assets are held in segregated accounts at licensed custodian banks, with multi-layer bank-grade encryption and insurance protection up to $500,000 per account"

---

### الميزة 6 — تنفيذ فوري

**الأيقونة:** `Zap` — `gold-deep`

**العنوان:**
- العربي: "تنفيذ فوري بأقل التكاليف"
- الإنجليزي: "Instant Execution at Lowest Costs"

**الوصف:**
- العربي: "منصة تداول متقدمة بتقنية High-Frequency Trading تُنفذ صفقاتك في أقل من ثانية في أكثر من 15 سوقاً مالياً عالمياً بأدنى تكاليف تداول ممكنة"
- الإنجليزي: "Advanced trading platform with High-Frequency Trading technology executes your trades in under a second across more than 15 global financial markets at the lowest possible trading costs"

---

## الجانب الأيسر — بطاقة الضمان

بطاقة واحدة كبيرة عمودية:

### الإطار
- الخلفية: `gradient-gold`
- الزوايا: `radius-2xl`
- الظل: `shadow-gold-lg`
- الـ padding: `space-8`
- position: sticky — top: 100px

### العناصر الزخرفية
- دائرتان ضوئيتان بيضاء شفافة في الزوايا
- خطوط هندسية خفيفة

### المحتوى من أعلى لأسفل

**أيقونة الضمان:**
- دائرة `radius-full` — خلفية بيضاء بشفافية 20%
- `ShieldCheck` — أبيض — 32px

**العنوان:**
- العربي: "ضمان الشفافية الكاملة"
- الإنجليزي: "Full Transparency Guarantee"
- Cairo Black 900 — 24px — أبيض

**الوصف:**
- العربي: "نلتزم بتوفير تقارير شهرية مفصلة عن أداء محفظتك، وإشعارات فورية لكل معاملة، ووصول كامل لسجل كل قرار استثماري اتخذناه نيابةً عنك"
- الإنجليزي: "We are committed to providing detailed monthly reports on your portfolio performance, instant notifications for every transaction, and full access to the history of every investment decision made on your behalf"
- Cairo Regular 400 — 14px — أبيض بشفافية 85%
- المسافة بين السطور: 1.8

**فاصل ذهبي فاتح**

**قائمة الالتزامات:**
أربعة عناصر عمودية كل منها:
- أيقونة `CheckCircle` — أبيض — 16px
- النص — Cairo SemiBold 600 — 14px — أبيض

| العربي | الإنجليزي |
|---|---|
| تقرير شهري مفصل | Detailed Monthly Report |
| إشعار فوري لكل معاملة | Instant Transaction Notification |
| وصول كامل لسجل القرارات | Full Decision History Access |
| مراجعة ربعية مع مستشارك | Quarterly Review with Your Advisor |

**فاصل ذهبي فاتح**

**إحصائية بارزة:**
- الخلفية: بيضاء بشفافية 15%
- الزوايا: `radius-lg`
- الـ padding: `space-4`
- الرقم: "98.5%" — JetBrains Mono Black — 42px — أبيض
- النص العربي: "من عملائنا يجددون عقودهم سنوياً"
- النص الإنجليزي: "Of Our Clients Renew Their Contracts Annually"
- Cairo Regular 400 — 13px — أبيض بشفافية 80%

**زر CTA:**
- الخلفية: أبيض
- النص العربي: "ابدأ معنا اليوم مجاناً"
- النص الإنجليزي: "Start With Us Today for Free"
- Cairo Black 900 — 15px — `gold-deep`
- أيقونة `ArrowLeft`/`ArrowRight`
- عند hover: `translateY(-2px)` + ظل يكبر
- وجهة: `/contact`

---

## السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| **الظهور** | البطاقات تظهر بـ `fade-up` متتالية — عمودان متوازيان |
| **Sticky** | بطاقة الضمان تبقى ظاهرة أثناء التمرير داخل القسم |
| **hover** | كل بطاقة مستقلة في تأثير hover |
| **الاستجابة** | على التابلت والموبايل: عمودان ثم عمود واحد — بطاقة الضمان تصبح عادية |

---

> ✅ انتهت **2.1.5 + 2.1.6 + 2.1.7**
>
> التالي: **2.1.8 Testimonials + 2.1.9 LatestNews + 2.1.10 CtaSection** — هل أكمل؟ 🎯
