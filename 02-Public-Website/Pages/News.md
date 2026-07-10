# 2.6 — صفحة الأخبار والمقالات `/news`

---

## الوصف العام

صفحة تجمع كل المحتوى التحريري لثروة كابيتال من تحليلات مالية ومقالات استثمارية وأخبار الأسواق. مصممة لتكون مرجعاً معرفياً موثوقاً يُعزز مكانة المنصة كخبير مالي وليس مجرد مزود خدمة استثمارية.

---

## الهيكل العام

```
┌─────────────────────────────────────────┐
│         2.6.1  Hero الأخبار            │
├─────────────────────────────────────────┤
│         2.6.2  شريط الفلاتر والبحث     │
├─────────────────────────────────────────┤
│         2.6.3  المقال المميز الرئيسي   │
├─────────────────────────────────────────┤
│         2.6.4  شبكة المقالات           │
├─────────────────────────────────────────┤
│         2.6.5  التحميل والترقيم        │
├─────────────────────────────────────────┤
│         2.6.6  قسم النشرة البريدية     │
└─────────────────────────────────────────┘
```

---

# 2.6.1 — Hero صفحة الأخبار

---

## الإطار العام

- الخلفية: `gradient-hero-light` في النهاري — `gradient-hero-dark` في الليلي
- الشبكة الهندسية الخلفية: نفس التصميم
- الـ padding العمودي: `space-28`
- المحتوى متمركز أفقياً

---

## المحتوى

**التسمية:**
- العربي: "المعرفة المالية"
- الإنجليزي: "FINANCIAL KNOWLEDGE"
- نفس تنسيق التسميات — `gold-deep`

**العنوان H1:**
- العربي: "تحليلات ورؤى مالية من خبراء موثوقين"
- الإنجليزي: "Financial Analysis and Insights from Trusted Experts"
- Cairo Black 900 — 52px (موبايل: 34px)
- `text-primary`

**فقرة الوصف:**
- العربي: "فريق محللينا المعتمدين يُقدم أعمق التحليلات وأكثرها موضوعية لأسواق المال العربية والعالمية — مجاناً ودون قيود. لأن المستثمر المتعلم هو المستثمر الناجح"
- الإنجليزي: "Our team of certified analysts delivers the deepest and most objective analysis of Arab and global financial markets — free and without restrictions. Because the educated investor is the successful investor"
- Cairo Regular 400 — 17px — `text-secondary`
- العرض الأقصى: 640px

---

## شريط الإحصائيات

ثلاثة عناصر أفقية:

**الأول:**
- الرقم: "150+" — JetBrains Mono Black — 36px — `gold-deep`
- العربي: "مقال وتحليل منشور"
- الإنجليزي: "Published Articles & Analysis"
- Cairo Regular 400 — 13px — `text-muted`

**الثاني:**
- الرقم: "6"
- العربي: "تصنيفات تغطي كل الأسواق"
- الإنجليزي: "Categories Covering All Markets"

**الثالث:**
- الرقم: "أسبوعياً"
- الإنجليزي: "Weekly"
- العربي: "تحديثات ومقالات جديدة"
- الإنجليزي: "Updates and New Articles"

---

## شريط الكُتّاب البارزين

صف أفقي من أزرار Avatars مع نص:

**نص:**
- العربي: "يكتب لنا:"
- الإنجليزي: "Written by:"
- Cairo Regular 400 — 13px — `text-muted`

**الكُتّاب:**

كل كاتب:
- Avatar دائري صغير — 32px — `gradient-gold`
- اسم الكاتب — Cairo SemiBold 600 — 13px — `text-secondary`
- زر قابل للضغط لفلترة مقالاته

| الاسم العربي | الاسم الإنجليزي | الحرف |
|---|---|---|
| م. فيصل العمري | Faisal Al-Omari | ف / F |
| د. سارة المطيري | Dr. Sara Al-Mutairi | س / S |
| م. خالد الحربي | Khalid Al-Harbi | خ / K |
| م. أحمد الزهراني | Ahmed Al-Zahrani | أ / A |
| م. هند القحطاني | Hind Al-Qahtani | ه / H |

---

# 2.6.2 — شريط الفلاتر والبحث

---

## الإطار العام

- الخلفية: `bg-primary`
- الـ padding: `space-6` عمودي
- الحدود السفلية: 1px solid `border-light`
- `position: sticky` — بعد الهيدر

---

## التخطيط

```
┌──────────────────────────────────┬──────────────────┐
│   تصنيفات الفلترة (يمين)         │  البحث (يسار)    │
└──────────────────────────────────┴──────────────────┘
```

---

## الجانب الأيمن — تصنيفات الفلترة

**عنوان:**
- العربي: "تصفح حسب:"
- الإنجليزي: "Browse by:"
- Cairo Regular 400 — 13px — `text-muted`

**أزرار التصنيفات:**

| العربي | الإنجليزي | المفتاح |
|---|---|---|
| الكل | All | all |
| تحليلات | Analysis | analysis |
| الأسهم الخليجية | Gulf Stocks | gulf |
| الأسهم العالمية | Global Stocks | global |
| العملات الرقمية | Crypto | crypto |
| المعادن | Metals | metals |
| الطاقة | Energy | energy |
| استراتيجية | Strategy | strategy |

تصميم الأزرار:
- الزوايا: `radius-full`
- الـ padding: `space-2` عمودي — `space-4` أفقي
- الحالة العادية: `bg-secondary` + الحدود `border-default` + `text-secondary`
- الحالة النشطة: `gradient-gold` + أبيض + `shadow-gold-sm`
- عند hover: الحدود `border-gold` + `gold-deep`
- Cairo SemiBold 600 — 13px
- الانتقال: 200ms

---

## الجانب الأيسر — البحث والترتيب

**حقل البحث:**
- أيقونة `Search` — `text-muted` — 16px داخل الحقل
- العربي: "ابحث في المقالات والتحليلات..."
- الإنجليزي: "Search articles and analysis..."
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-default`
- الزوايا: `radius-md`
- عند التركيز: الحدود `border-gold`
- عند الكتابة: نتائج فورية بدون زر — `IntersectionObserver` مع debounce 300ms

**قائمة منسدلة الترتيب:**

`select`:
- العربي: الأحدث أولاً / الأقدم أولاً / الأكثر قراءة / الأطول قراءة
- الإنجليزي: Newest First / Oldest First / Most Read / Longest Read
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-default`
- الزوايا: `radius-md`

---

## شريط نتائج البحث

يظهر أسفل الفلاتر فقط عند وجود بحث نشط:
- العربي: "نتائج البحث عن: '[كلمة البحث]' — X مقال"
- الإنجليزي: "Search results for: '[search term]' — X articles"
- Cairo Regular 400 — 13px — `text-muted`
- زر "مسح البحث" — `gold-deep` — Cairo Bold 700 — 13px

---

# 2.6.3 — المقال المميز الرئيسي

---

## الوصف العام

أول مقال في القائمة المُفلترة يُعرض كبطاقة كبيرة تمتد بعرض كامل الحاوية. مصمم ليلفت الانتباه ويدفع الزائر للنقر والقراءة.

---

## الإطار العام

- الخلفية: `bg-primary`
- الـ padding العمودي: `space-8`

---

## بطاقة المقال المميز

### الإطار
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-2xl`
- overflow: hidden
- كامل البطاقة رابط لصفحة المقال
- عند hover: الحدود `border-gold` + `shadow-gold-sm` + `translateY(-2px)`
- انتقال: 200ms

---

### منطقة الصورة

- الارتفاع: 280px
- الخلفية: تدرج from `gold-subtle` to `bg-secondary`
- نمط هندسي خفيف في الخلفية
- في المنتصف: إيموجي المقال — 80px
- Badge "مميز" في الزاوية العلوية اليمنى:
  - الخلفية: `gradient-gold`
  - الزوايا: `radius-sm`
  - الـ padding: 4px 12px
  - العربي: "⭐ المقال المميز"
  - الإنجليزي: "⭐ Featured Article"
  - Cairo Bold 700 — 11px — أبيض

---

### محتوى البطاقة

الـ padding: `space-8`

**شريط بيانات المقال:**

صف أفقي مع `gap: space-3`:

Badge التصنيف:
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-sm`
- الـ padding: 4px 10px
- Cairo Bold 700 — 11px — `gold-deep`

Badge 🔥 "رائج" / "Trending" إذا انطبق:
- الخلفية: `error-light`
- الحدود: `error` شفاف
- الزوايا: `radius-sm`
- Cairo Bold 700 — 11px — `error`

التاريخ:
- أيقونة `Calendar` — `text-muted` — 12px
- Cairo Regular 400 — 12px — `text-muted`

وقت القراءة:
- أيقونة `Clock` — `text-muted` — 12px
- Cairo Regular 400 — 12px — `text-muted`

عدد المشاهدات:
- أيقونة `Eye` — `text-muted` — 12px
- Cairo Regular 400 — 12px — `text-muted`

---

**العنوان H2:**
- Cairo Bold 700 — 28px (موبايل: 22px)
- `text-primary`
- عند hover البطاقة: يتحول لـ `gold-deep`
- مقطوع بعد سطرين: `line-clamp-2`

---

**المقتطف:**
- Cairo Regular 400 — 16px — `text-secondary`
- المسافة بين السطور: 1.7
- مقطوع بعد 3 أسطر: `line-clamp-3`

---

**شريط الكاتب والرابط:**

صف أفقي:

يمين — بيانات الكاتب:
- Avatar صغير 32px — `gradient-gold`
- اسم الكاتب — Cairo SemiBold 600 — 14px — `text-secondary`
- فاصل "•"
- المسمى الوظيفي — Cairo Regular 400 — 13px — `text-muted`

يسار — رابط القراءة:
- العربي: "اقرأ التحليل الكامل"
- الإنجليزي: "Read Full Analysis"
- Cairo Bold 700 — 14px — `gold-deep`
- أيقونة `ArrowLeft` في العربي / `ArrowRight` في الإنجليزي
- عند hover البطاقة: السهم يتحرك 4px

---

## بيانات المقال المميز الافتراضي

**الإيموجي:** 📊
**التصنيف العربي:** تحليلات
**التصنيف الإنجليزي:** Analysis
**رائج:** نعم

**العنوان العربي:**
"بيتكوين يسجل مستويات قياسية جديدة تتجاوز $70,000 — ماذا يعني ذلك للمستثمر العربي في 2025؟"

**العنوان الإنجليزي:**
"Bitcoin Records New All-Time Highs Exceeding $70,000 — What Does It Mean for Arab Investors in 2025?"

**المقتطف العربي:**
"بعد ارتفاع نسبته 45% خلال الربع الأول من 2025، سجّل Bitcoin مستويات قياسية جديدة تجاوزت $70,000 للعملة الواحدة. هذا الارتفاع المتسارع يطرح تساؤلات جوهرية حول ما إذا كانت فرصة الدخول لا تزال قائمة للمستثمر العربي، وكيف يمكن الاستفادة من هذه الدورة الجديدة بحكمة وتوازن"

**المقتطف الإنجليزي:**
"After a 45% surge in Q1 2025, Bitcoin recorded new highs exceeding $70,000 per coin. This rapid rise raises fundamental questions about whether the entry opportunity still exists for Arab investors, and how to benefit from this new cycle wisely and in a balanced manner"

**الكاتب العربي:** م. فيصل العمري — محلل مالي أول
**الكاتب الإنجليزي:** Faisal Al-Omari — Senior Financial Analyst
**التاريخ:** 15 يونيو 2025 / June 15, 2025
**وقت القراءة العربي:** 8 دقائق
**وقت القراءة الإنجليزي:** 8 min
**المشاهدات:** 12,450

---

# 2.6.4 — شبكة المقالات

---

## الإطار العام

- الخلفية: `bg-primary`
- الـ padding العمودي: `space-4`

---

## الشبكة

شبكة 3 أعمدة على الديسكتوب — 2 على التابلت — 1 على الموبايل
الـ gap: `space-6`

---

## تصميم بطاقة المقال — الهيكل المشترك

### الإطار
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- overflow: hidden
- كامل البطاقة رابط
- عند hover: الحدود `border-gold` + `shadow-gold-sm` + `translateY(-3px)`
- انتقال: 200ms

---

### منطقة الصورة
- الارتفاع: 200px
- الخلفية: تدرج خفيف
- إيموجي المقال — 48px — في المنتصف

---

### المحتوى
الـ padding: `space-6`

**شريط البيانات:**
صف أفقي:
- Badge التصنيف:
  - الخلفية: `gold-subtle`
  - الحدود: `border-gold`
  - الزوايا: `radius-sm`
  - Cairo Bold 700 — 10px — `gold-deep`
- Badge 🔥 إذا رائج:
  - `error-light` — `error`
- وقت القراءة:
  - أيقونة `Clock` — `text-muted` — 11px
  - Cairo Regular 400 — 11px — `text-muted`

**العنوان H3:**
- Cairo Bold 700 — 17px — `text-primary`
- عند hover البطاقة: `gold-deep`
- مقطوع بعد سطرين: `line-clamp-2`
- الـ margin-top: `space-3`

**المقتطف:**
- Cairo Regular 400 — 13px — `text-secondary`
- المسافة بين السطور: 1.6
- مقطوع بعد سطرين: `line-clamp-2`
- الـ margin-top: `space-2`

**الشريط السفلي:**
صف أفقي:
- يمين:
  - Avatar صغير 24px — `gradient-gold`
  - اسم الكاتب — Cairo Regular 400 — 12px — `text-muted`
  - "•"
  - التاريخ — Cairo Regular 400 — 12px — `text-muted`
- يسار:
  - أيقونة سهم — `gold-primary` — 16px
  - عند hover البطاقة: يتحرك 4px

---

## بيانات المقالات الخمسة المعروضة (بعد المميز)

---

### المقال الثاني

**الإيموجي:** 📈
**التصنيف العربي:** الأسهم الخليجية
**التصنيف الإنجليزي:** Gulf Stocks

**العنوان العربي:**
"تحليل أداء أسواق الخليج في الربع الثاني من 2025 — الفرص الحقيقية والمخاطر المخفية"

**العنوان الإنجليزي:**
"Gulf Markets Performance Analysis in Q2 2025 — Real Opportunities and Hidden Risks"

**المقتطف العربي:**
"يستعرض تقريرنا الشامل أداء أسواق السعودية وأبوظبي ودبي والكويت في الربع الثاني، مع التركيز على القطاعات الأكثر نمواً وتحديد الأسهم التي تُقدم قيمة استثمارية حقيقية في المرحلة الراهنة"

**المقتطف الإنجليزي:**
"Our comprehensive report reviews the performance of Saudi, Abu Dhabi, Dubai, and Kuwait markets in Q2, focusing on the fastest-growing sectors and identifying stocks that offer real investment value in the current phase"

**الكاتب العربي:** د. سارة المطيري
**الكاتب الإنجليزي:** Dr. Sara Al-Mutairi
**التاريخ:** 10 يونيو 2025 / June 10, 2025
**وقت القراءة:** 12 دقيقة / 12 min
**رائج:** لا

---

### المقال الثالث

**الإيموجي:** 💎
**التصنيف العربي:** المعادن
**التصنيف الإنجليزي:** Metals

**العنوان العربي:**
"الذهب كسلاح ضد التضخم — هل حان الوقت للتراجع؟ قراءة تحليلية معمّقة"

**العنوان الإنجليزي:**
"Gold as an Inflation Weapon — Is It Time for a Pullback? An In-Depth Analytical Reading"

**المقتطف العربي:**
"مع تراجع مؤشرات التضخم تدريجياً في الاقتصادات الكبرى والتوقعات المتباينة حول قرارات الفائدة، نُحلل الدور الاستراتيجي للذهب في المحفظة المتوازنة ونُجيب على سؤال يؤرق كثيراً من المستثمرين"

**المقتطف الإنجليزي:**
"As inflation indicators gradually decline in major economies amid divergent expectations about interest rate decisions, we analyze the strategic role of gold in a balanced portfolio and answer a question that troubles many investors"

**الكاتب العربي:** م. خالد الحربي
**الكاتب الإنجليزي:** Khalid Al-Harbi
**التاريخ:** 5 يونيو 2025 / June 5, 2025
**وقت القراءة:** 6 دقائق / 6 min

---

### المقال الرابع

**الإيموجي:** 🌐
**التصنيف العربي:** الأسهم العالمية
**التصنيف الإنجليزي:** Global Stocks
**رائج:** نعم

**العنوان العربي:**
"أسهم الذكاء الاصطناعي في 2025 — بين الفرصة الحقيقية والمبالغة في التقييم"

**العنوان الإنجليزي:**
"AI Stocks in 2025 — Between Real Opportunity and Overvaluation"

**المقتطف العربي:**
"NVIDIA وMeta وGoogle تُسجل أرباحاً قياسية، لكن هل التقييمات الحالية مبررة اقتصادياً أم أننا أمام فقاعة قادمة؟ نُقدم تحليلاً معمقاً لأبرز أسهم التقنية المرتبطة بالذكاء الاصطناعي"

**المقتطف الإنجليزي:**
"NVIDIA, Meta, and Google post record earnings, but are current valuations economically justified or are we facing an approaching bubble? We present an in-depth analysis of the most prominent AI-related technology stocks"

**الكاتب العربي:** م. أحمد الزهراني
**الكاتب الإنجليزي:** Ahmed Al-Zahrani
**التاريخ:** 1 يونيو 2025 / June 1, 2025
**وقت القراءة:** 10 دقائق / 10 min

---

### المقال الخامس

**الإيموجي:** ⛽
**التصنيف العربي:** الطاقة
**التصنيف الإنجليزي:** Energy

**العنوان العربي:**
"أسعار النفط بعد قرارات أوبك+ الأخيرة — ماذا يتوقع المحللون حتى نهاية 2025؟"

**العنوان الإنجليزي:**
"Oil Prices After Latest OPEC+ Decisions — What Do Analysts Expect Through End of 2025?"

**المقتطف العربي:**
"بعد قرار أوبك+ بتمديد خفض الإنتاج لربع إضافي، نستعرض توقعات أسعار النفط حتى نهاية العام والقطاعات والشركات الأكثر استفادة من هذا القرار"

**المقتطف الإنجليزي:**
"After OPEC+'s decision to extend production cuts for an additional quarter, we review oil price forecasts through year-end and the sectors and companies most benefiting from this decision"

**الكاتب العربي:** م. هند القحطاني
**الكاتب الإنجليزي:** Hind Al-Qahtani
**التاريخ:** 25 مايو 2025 / May 25, 2025
**وقت القراءة:** 7 دقائق / 7 min

---

### المقال السادس

**الإيموجي:** 📋
**التصنيف العربي:** استراتيجية
**التصنيف الإنجليزي:** Strategy

**العنوان العربي:**
"دليل تنويع المحفظة الاستثمارية للمستثمر العربي في 2025 — كيف توزع أصولك بذكاء؟"

**العنوان الإنجليزي:**
"Portfolio Diversification Guide for the Arab Investor in 2025 — How to Allocate Your Assets Wisely?"

**المقتطف العربي:**
"كيف توزع أصولك بذكاء بين الأسهم والمعادن والعملات الرقمية والطاقة؟ دليل عملي شامل مع أمثلة واقعية من السوق ونماذج محافظ مقترحة لمستويات مختلفة من رأس المال والمخاطر"

**المقتطف الإنجليزي:**
"How to wisely allocate your assets among equities, metals, cryptocurrencies, and energy? A comprehensive practical guide with real market examples and suggested portfolio models for different levels of capital and risk"

**الكاتب العربي:** د. سارة المطيري
**الكاتب الإنجليزي:** Dr. Sara Al-Mutairi
**التاريخ:** 20 مايو 2025 / May 20, 2025
**وقت القراءة:** 15 دقيقة / 15 min

---

## حالة عدم وجود نتائج

عندما لا تتطابق أي مقالات مع الفلتر أو البحث:

- إيموجي 📭 — 56px
- العنوان العربي: "لا توجد مقالات تطابق بحثك"
- العنوان الإنجليزي: "No Articles Match Your Search"
- Cairo SemiBold 600 — 18px — `text-muted`
- الوصف العربي: "جرب كلمات بحث مختلفة أو اختر تصنيفاً آخر"
- الوصف الإنجليزي: "Try different search terms or select another category"
- Cairo Regular 400 — 14px — `text-muted`
- زر "عرض كل المقالات" / "Show All Articles"
- `gradient-gold`

---

# 2.6.5 — التحميل والترقيم

---

## الإطار العام

- الخلفية: `bg-primary`
- الـ padding: `space-10` عمودي
- مرتكز أفقياً

---

## زر تحميل المزيد

### التصميم

**الحالة العادية:**
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-md`
- الـ padding: `space-4` عمودي — `space-10` أفقي
- أيقونة `ChevronDown` — `gold-deep` — 16px
- العربي: "تحميل مقالات إضافية"
- الإنجليزي: "Load More Articles"
- Cairo Bold 700 — 15px — `gold-deep`
- عند hover: الخلفية `gold-subtle` + `border-gold` صلب + `translateY(-2px)`

**حالة التحميل:**
- spinner صغير + العربي: "جارٍ التحميل..." / الإنجليزي: "Loading..."
- الزر يُعطّل

**حالة انتهاء المقالات:**
- الزر يختفي
- يظهر نص:
  - العربي: "لقد شاهدت كل المقالات المتاحة"
  - الإنجليزي: "You have viewed all available articles"
  - Cairo Regular 400 — 14px — `text-muted`
  - أيقونة ✅

---

## شريط التقدم

شريط رفيع أسفل الشبكة يُظهر نسبة المقالات المُحمّلة:
- الخلفية: `border-light`
- الشريط: `gradient-gold`
- الزوايا: `radius-full`
- نص بجانبه: "12 من 48 مقال" / "12 of 48 articles"
- Cairo Regular 400 — 12px — `text-muted`

---

# 2.6.6 — قسم النشرة البريدية

---

## الوصف العام

بطاقة واسعة في أسفل الصفحة تدعو الزائر للاشتراك في النشرة البريدية الأسبوعية لاستقبال أحدث التحليلات.

---

## الإطار العام

- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-2xl`
- الـ padding: `space-12`
- الـ margin: `space-10` عمودي

---

## التخطيط — عمودان

```
┌──────────────────────────────┬──────────────────┐
│   المحتوى النصي (يمين)       │  نموذج الاشتراك  │
│   (55%)                     │  (يسار — 45%)    │
└──────────────────────────────┴──────────────────┘
```

---

## الجانب الأيمن

**أيقونة:**
- 📬 داخل دائرة `gradient-gold`
- الحجم: 56px

**العنوان H3:**
- العربي: "كن أول من يطّلع على تحليلاتنا الأسبوعية"
- الإنجليزي: "Be the First to Access Our Weekly Analysis"
- Cairo Black 900 — 28px — `text-primary`

**الوصف:**
- العربي: "كل ثلاثاء صباحاً نُرسل لك أفضل التحليلات المالية ونظرة على الفرص الاستثمارية للأسبوع القادم — مجاناً ودون أي إزعاج إضافي"
- الإنجليزي: "Every Tuesday morning we send you the best financial analysis and a look at investment opportunities for the coming week — free and without any additional spam"
- Cairo Regular 400 — 15px — `text-secondary`

**قائمة ما ستحصل عليه:**

أربعة عناصر:
- أيقونة `CheckCircle` — `gold-primary` + النص

| العربي | الإنجليزي |
|---|---|
| تحليل أسبوعي معمّق للأسواق | Weekly in-depth market analysis |
| فرص استثمارية مختارة بعناية | Carefully selected investment opportunities |
| ملخص أداء محافظ ثروة كابيتال | Tharwah Capital portfolio performance summary |
| نصائح وتوصيات المحللين المعتمدين | Tips from certified analysts |

Cairo Regular 400 — 14px — `text-secondary`

---

## الجانب الأيسر

**بطاقة النموذج:**
- الخلفية: `bg-primary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- الظل: `shadow-sm`
- الـ padding: `space-6`

**حقل الاسم:**
- التسمية: العربي "اسمك الكريم" / الإنجليزي "Your Name"
- placeholder: العربي "محمد أحمد" / الإنجليزي "John Smith"
- تصميم حقل عادي

**حقل البريد الإلكتروني:**
- التسمية: العربي "بريدك الإلكتروني" / الإنجليزي "Your Email"
- placeholder: "email@example.com"
- `input email`

**قائمة الاهتمامات:**
- التسمية: العربي "اختر اهتماماتك (اختياري)" / الإنجليزي "Select Your Interests (Optional)"
- Checkboxes:
  - الأسهم الخليجية / Gulf Stocks
  - الأسهم العالمية / Global Stocks
  - العملات الرقمية / Cryptocurrencies
  - المعادن والذهب / Metals & Gold
  - الطاقة / Energy
  - الاستراتيجية / Strategy

**زر الاشتراك:**
- العربي: "اشتراك مجاني — بلا إزعاج"
- الإنجليزي: "Free Subscription — No Spam"
- `gradient-gold` + `shadow-gold-sm`
- عرض كامل
- أيقونة `Mail`

**حالة النجاح:**
- الحقول والزر تختفي بـ `fade-out`
- رسالة تظهر بـ `scale-in`:
  - أيقونة `CheckCircle` كبيرة — `success`
  - العربي: "تم الاشتراك بنجاح! 🎉 سنتواصل معك كل ثلاثاء"
  - الإنجليزي: "Successfully subscribed! 🎉 We will contact you every Tuesday"
  - Cairo Bold 700 — 16px — `success`

**نص الخصوصية:**
- أيقونة `Shield` — `text-muted` — 12px
- العربي: "لا spam أبداً. بياناتك آمنة تماماً. يمكن إلغاء الاشتراك بنقرة واحدة"
- الإنجليزي: "No spam ever. Your data is completely safe. Unsubscribe with one click"
- Cairo Regular 400 — 11px — `text-muted`

---

## السلوكيات التقنية للصفحة كاملة

| الميزة | التفاصيل |
|---|---|
| **البيانات** | تُجلب من API — fallback للبيانات الافتراضية |
| **الفلترة** | تتم محلياً أو بطلب API مع debounce 300ms |
| **البحث** | debounce 300ms — يبحث في العنوان والمقتطف والكاتب |
| **التحميل التدريجي** | 6 مقالات في كل تحميل إضافي |
| **Sticky الفلاتر** | تبقى ظاهرة أثناء التمرير |
| **الفلترة تُصفّر البحث** | عند اختيار تصنيف يُصفر البحث والعكس |
| **المقال المميز** | دائماً أول مقال في القائمة المُفلترة |
| **الـ ARIA** | `role="list"` + `aria-label` على كل قسم |
| **SEO** | `og:image` + `og:description` ديناميكية |
| **الإيموجي** | يُحدد تلقائياً حسب تصنيف المقال |

---

> ✅ انتهت **2.6 صفحة الأخبار**
>
> التالي: **2.7 صفحة تفاصيل المقال `/article/$slug`** — هل أكمل؟ 🎯
