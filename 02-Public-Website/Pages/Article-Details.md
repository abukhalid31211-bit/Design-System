# 2.7 — صفحة تفاصيل المقال `/article/$slug`

---

## الوصف العام

صفحة عرض المقال الكامل مصممة لتقديم تجربة قراءة استثنائية تُشجع الزائر على قراءة المقال كاملاً والتفاعل معه ثم الانتقال لمحتوى إضافي أو اتخاذ قرار التسجيل. تجمع بين تجربة القراءة المريحة والمحتوى الجانبي المُضيف للقيمة.

---

## الهيكل العام

```
┌─────────────────────────────────────────┐
│         2.7.1  Hero رأس المقال         │
├─────────────────────────────────────────┤
│         2.7.2  شريط تقدم القراءة       │
├─────────────────────────────────────────┤
│   ┌──────────────────────┬───────────┐  │
│   │  2.7.3  محتوى المقال │  Sidebar  │  │
│   │                      │  ثابت    │  │
│   │  2.7.4  قسم المشاركة │           │  │
│   │  2.7.5  مقالات ذات   │           │  │
│   │         صلة          │           │  │
│   └──────────────────────┴───────────┘  │
├─────────────────────────────────────────┤
│         2.7.6  CTA ختامي               │
└─────────────────────────────────────────┘
```

---

# 2.7.1 — Hero رأس المقال

---

## الإطار العام

- الخلفية: `gradient-hero-light` في النهاري — `gradient-hero-dark` في الليلي
- الشبكة الهندسية الخلفية: نفس التصميم
- الـ padding العمودي: `space-20`
- overflow: hidden

---

## Breadcrumb

صف أفقي في الأعلى:
- رابط: "الرئيسية" / "Home" — `text-muted` — `/`
- فاصل `ChevronLeft`
- رابط: "الأخبار والتحليلات" / "News & Analysis" — `text-muted` — `/news`
- فاصل `ChevronLeft`
- نص: التصنيف — `gold-deep`

---

## رابط الرجوع

صف أفقي:
- أيقونة `ArrowRight` في العربي / `ArrowLeft` في الإنجليزي — `text-muted` — 16px
- العربي: "العودة إلى الأخبار والتحليلات"
- الإنجليزي: "Back to News & Analysis"
- Cairo SemiBold 600 — 14px — `text-muted`
- عند hover: `gold-deep`
- الـ margin-bottom: `space-6`

---

## شريط بيانات المقال

صف أفقي مع `gap: space-4` و `flex-wrap`:

**Badge التصنيف:**
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-sm`
- الـ padding: 5px 12px
- Cairo Bold 700 — 12px — `gold-deep`

**Badge رائج (إذا انطبق):**
- 🔥 + "الأكثر قراءة" / "Most Read"
- `error-light` + `error`

**التاريخ:**
- أيقونة `Calendar` — `text-muted` — 14px
- Cairo Regular 400 — 13px — `text-muted`

**وقت القراءة:**
- أيقونة `Clock` — `text-muted` — 14px
- Cairo Regular 400 — 13px — `text-muted`

**عدد المشاهدات:**
- أيقونة `Eye` — `text-muted` — 14px
- Cairo Regular 400 — 13px — `text-muted`

**عدد التعليقات:**
- أيقونة `MessageCircle` — `text-muted` — 14px
- Cairo Regular 400 — 13px — `text-muted`

---

## العنوان الرئيسي H1

- Cairo Black 900 — 44px (تابلت: 34px، موبايل: 26px)
- `text-primary`
- المسافة بين السطور: 1.25
- العرض الأقصى: 820px

---

## بطاقة المقدمة المختصرة

- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-xl`
- الـ padding: `space-6`
- أيقونة `BookOpen` — `gold-deep` — 20px بجانب النص
- نص المقدمة — Cairo SemiBold 600 — 16px — `text-primary`
- المسافة بين السطور: 1.8

---

## شريط الكاتب والمشاركة

صف أفقي:

**يمين — بيانات الكاتب:**

Avatar:
- دائرة `radius-full`
- الخلفية: `gradient-gold`
- الحرف الأول من الاسم — Cairo Black 900 — 18px — أبيض

بيانات نصية:
- اسم الكاتب — Cairo Bold 700 — 16px — `text-primary`
- المسمى الوظيفي — Cairo Regular 400 — 13px — `text-muted`
- تاريخ النشر — Cairo Regular 400 — 12px — `text-muted`

**يسار — أزرار المشاركة:**

زر المشاركة:
- أيقونة `Share2` — `text-secondary` — 16px
- العربي: "مشاركة"
- الإنجليزي: "Share"
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-default`
- الزوايا: `radius-md`
- الـ padding: `space-2` عمودي — `space-4` أفقي
- Cairo SemiBold 600 — 13px — `text-secondary`
- عند الضغط: Dropdown خيارات المشاركة

زر الحفظ:
- أيقونة `Bookmark` — `text-secondary` — 16px
- العربي: "حفظ"
- الإنجليزي: "Save"
- نفس التصميم
- عند الحفظ: الأيقونة تتحول لـ `BookmarkCheck` + `gold-primary`

زر الطباعة:
- أيقونة `Printer` — `text-secondary` — 16px
- نفس التصميم
- عند الضغط: `window.print()`

---

## Dropdown المشاركة

يفتح بـ `fade-down` عند الضغط على زر المشاركة:
- الخلفية: `bg-primary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-lg`
- الظل: `shadow-lg`

خيارات المشاركة:

| الأيقونة | المنصة | السلوك |
|---|---|---|
| واتساب 💬 | واتساب | يفتح wa.me مع نص المقال |
| Twitter 🐦 | Twitter/X | يفتح twitter.com/intent/tweet |
| LinkedIn 💼 | LinkedIn | يفتح linkedin.com/sharing |
| `Link` | نسخ الرابط | ينسخ URL المقال |

كل خيار:
- الـ padding: `space-3` عمودي — `space-5` أفقي
- أيقونة ملونة + اسم المنصة
- Cairo SemiBold 600 — 14px — `text-primary`
- عند hover: `bg-secondary`

عند نسخ الرابط: يظهر نص "تم النسخ ✓" — `success` — لثانيتين

---

## بيانات المقالات

---

### مقال 1 — بيتكوين

**التصنيف العربي:** تحليلات
**التصنيف الإنجليزي:** Analysis
**رائج:** نعم

**العنوان العربي:**
"بيتكوين يسجل مستويات قياسية جديدة تتجاوز $70,000 — ماذا يعني ذلك للمستثمر العربي في 2025؟"

**العنوان الإنجليزي:**
"Bitcoin Records New All-Time Highs Exceeding $70,000 — What Does It Mean for Arab Investors in 2025?"

**المقدمة العربية:**
"بعد ارتفاع نسبته 45% خلال الربع الأول من 2025، سجّل Bitcoin مستويات قياسية جديدة تجاوزت $70,000 للعملة الواحدة. هذا الارتفاع المتسارع يطرح تساؤلات جوهرية حول ما إذا كانت فرصة الدخول لا تزال قائمة للمستثمر العربي، وكيف يمكن الاستفادة من هذه الدورة الجديدة بحكمة وتوازن"

**المقدمة الإنجليزية:**
"After a 45% surge in Q1 2025, Bitcoin recorded new all-time highs exceeding $70,000 per coin. This rapid rise raises fundamental questions about whether the entry opportunity still exists for Arab investors, and how to benefit from this new cycle wisely and in a balanced manner"

**الكاتب العربي:** م. فيصل العمري — محلل مالي أول
**الكاتب الإنجليزي:** Faisal Al-Omari — Senior Financial Analyst
**التاريخ:** 15 يونيو 2025 / June 15, 2025
**وقت القراءة:** 8 دقائق / 8 min
**المشاهدات:** 12,450
**التعليقات:** 48

---

### مقال 2 — أسواق الخليج

**التصنيف العربي:** الأسهم الخليجية
**التصنيف الإنجليزي:** Gulf Stocks

**العنوان العربي:**
"تحليل أداء أسواق الخليج في الربع الثاني من 2025 — الفرص الحقيقية والمخاطر المخفية"

**العنوان الإنجليزي:**
"Gulf Markets Performance Analysis in Q2 2025 — Real Opportunities and Hidden Risks"

**المقدمة العربية:**
"شهدت أسواق الخليج في الربع الثاني من 2025 أداءً متبايناً بين القطاعات، مع نمو ملحوظ في قطاع التقنية المالية والطاقة المتجددة في حين واجه قطاع العقارات ضغوطاً متزايدة من ارتفاع أسعار الفائدة وتباطؤ الطلب"

**المقدمة الإنجليزية:**
"Gulf markets witnessed divergent performance among sectors in Q2 2025, with notable growth in the financial technology and renewable energy sectors, while the real estate sector faced increasing pressure from rising interest rates and slowing demand"

**الكاتب:** د. سارة المطيري / Dr. Sara Al-Mutairi
**التاريخ:** 10 يونيو 2025
**وقت القراءة:** 12 دقيقة / 12 min

---

### مقال 3 — الذهب

**التصنيف العربي:** المعادن
**التصنيف الإنجليزي:** Metals

**العنوان العربي:**
"الذهب كسلاح ضد التضخم — هل حان الوقت للتراجع؟ قراءة تحليلية معمّقة"

**العنوان الإنجليزي:**
"Gold as an Inflation Weapon — Is It Time for a Pullback? An In-Depth Analytical Reading"

**المقدمة العربية:**
"مع تراجع مؤشرات التضخم تدريجياً في الاقتصادات الكبرى والتوقعات المتباينة حول قرارات الفائدة الأمريكية، يتساءل كثير من المستثمرين: هل لا يزال الذهب الملاذ الأمثل؟ وهل حان وقت تخفيض التعرض لهذا المعدن النفيس الذي ارتفع أكثر من 40% في ثلاث سنوات؟"

**المقدمة الإنجليزية:**
"As inflation indicators gradually decline in major economies amid divergent expectations about US interest rate decisions, many investors are asking: Is gold still the optimal safe haven? Has the time come to reduce exposure to this precious metal that has risen more than 40% in three years?"

**الكاتب:** م. خالد الحربي / Khalid Al-Harbi
**التاريخ:** 5 يونيو 2025
**وقت القراءة:** 6 دقائق / 6 min

---

# 2.7.2 — شريط تقدم القراءة

---

## الوصف العام

شريط رفيع ثابت يظهر أسفل الهيدر عند بدء التمرير داخل المقال، يعكس نسبة ما قرأه المستخدم من المحتوى.

---

## التصميم

- الموضع: `fixed` — تحت الهيدر مباشرة — عرض الشاشة الكامل
- الارتفاع: 3px
- الخلفية: `border-light`
- الشريط: `gradient-gold`
- الزوايا: `radius-full`
- الـ z-index: تحت الهيدر فوق المحتوى

---

## السلوك

- يظهر بـ `fade-in` عند تجاوز الـ Hero
- يمتد من 0% → 100% كلما تمرر المستخدم للأسفل
- يختفي بـ `fade-out` عند الوصول لنهاية المحتوى
- `will-change: width` للأداء

---

## مؤشر النسبة المئوية

يظهر فوق نهاية الشريط:
- دائرة صغيرة `radius-full`
- الخلفية: `gradient-gold`
- الـ padding: 2px 6px
- النص: "47%" — JetBrains Mono Bold — 10px — أبيض
- يتحرك مع نهاية الشريط

---

# 2.7.3 — محتوى المقال

---

## الإطار العام

- الخلفية: `bg-primary`
- الـ padding العمودي: `space-12`

---

## التخطيط — عمودان

```
┌──────────────────────────────┬──────────────────┐
│   محتوى المقال (يمين)        │  Sidebar         │
│   (68%)                     │  (يسار — 32%)    │
└──────────────────────────────┴──────────────────┘
```

---

## منطقة محتوى المقال

---

### إعدادات القراءة — شريط التحكم

شريط أفقي صغير أعلى المقال:

**التسمية:**
- العربي: "اضبط تجربة القراءة:"
- الإنجليزي: "Adjust Reading Experience:"
- Cairo Regular 400 — 12px — `text-muted`

**أزرار حجم الخط:**
- "أ-" — يُصغّر الخط
- "أ" — الحجم الافتراضي
- "أ+" — يُكبّر الخط
- أزرار صغيرة دائرية
- الحجم الفعّال: حدود `border-gold` + `gold-deep`

**زر وضع القراءة:**
- أيقونة `BookOpen` — `text-secondary`
- العربي: "وضع القراءة"
- الإنجليزي: "Reading Mode"
- يُخفي الـ Sidebar ويوسع المحتوى لتجربة قراءة مريحة

**فاصل وقت القراءة المتبقي:**
- أيقونة `Clock` — `text-muted`
- العربي: "متبقي 5 دقائق للقراءة"
- الإنجليزي: "5 minutes left to read"
- يتحدث ديناميكياً أثناء التمرير

---

### هيكل محتوى المقال

---

#### نمط الفقرات

كل فقرة:
- Cairo Regular 400 — 17px
- `text-secondary`
- المسافة بين السطور: 1.9
- الـ margin-bottom: `space-5`
- العرض الأقصى: 720px

---

#### العناوين الفرعية H2

- الإطار:
  - الحد الأيمن في العربي: 4px `gradient-gold`
  - الحد الأيسر في الإنجليزي: 4px `gradient-gold`
  - الـ padding-right/left: `space-4`
- Cairo Bold 700 — 26px
- تأثير تدرج: `text-gradient-gold` على النص كاملاً
- الـ margin-top: `space-10`
- الـ margin-bottom: `space-5`

---

#### العناوين الفرعية H3

- Cairo Bold 700 — 20px — `text-primary`
- الـ margin-top: `space-8`
- الـ margin-bottom: `space-4`

---

#### الاقتباسات البارزة

بطاقة اقتباس:
- الخلفية: `gold-subtle`
- الحد الأيمن في العربي: 4px `gold-primary`
- الزوايا: `radius-lg`
- الـ padding: `space-5`
- علامة اقتباس كبيرة: `"` — Cairo Black — 60px — `gold-primary` بشفافية 20%
- النص: Cairo SemiBold 600 — 18px — `text-primary`
- المسافة: 1.7
- مصدر الاقتباس (إن وُجد): Cairo Regular 400 — 13px — `text-muted`

---

#### القوائم النقطية

كل عنصر:
- أيقونة `ChevronLeft`/`ChevronRight` صغيرة — `gold-primary`
- النص — Cairo Regular 400 — 16px — `text-secondary`
- الـ padding-right/left: `space-4`
- مسافة بين العناصر: `space-2`

---

#### بطاقات المعلومات المهمة

تظهر للمعلومات الجوهرية التي يجب إبرازها:
- الخلفية: `info-light`
- الحدود: 1px solid `info` شفاف
- الزوايا: `radius-lg`
- الـ padding: `space-5`
- أيقونة `Info` — `info` — 18px
- النص — Cairo SemiBold 600 — 15px — `info-text`

---

#### بطاقات التحذير

للتنبيهات والمخاطر:
- الخلفية: `warning-light`
- الحدود: `warning` شفاف
- أيقونة `AlertTriangle` — `warning`
- النص — `warning-text`

---

#### الجداول

تصميم الجداول داخل المقال:
- الخلفية: `bg-primary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-lg`
- overflow: hidden
- overflow-x: auto

رأس الجدول:
- الخلفية: `gold-subtle`
- الحد السفلي: 1px solid `border-gold`
- Cairo Bold 700 — 13px — `gold-deep`

صفوف الجدول:
- الحد السفلي: 1px solid `border-light`
- عند hover: `gold-subtle`
- الصفوف الزوجية: `bg-secondary` بشفافية 30%
- Cairo Regular 400 — 14px — `text-secondary`

---

### محتوى المقالات الثلاثة

---

#### مقال بيتكوين — الجسم الكامل

**العنوان الفرعي 1:**
- العربي: "ما الذي يقود هذا الارتفاع المتسارع؟"
- الإنجليزي: "What is Driving This Rapid Surge?"

**الفقرة 1:**
- العربي: "يرتكز الارتفاع الحالي لBitcoin على ثلاثة محركات رئيسية تختلف جوهرياً عن الدورات السابقة. أولاً: الموافقة التاريخية على صناديق Bitcoin المتداولة في البورصة (ETF) من قِبل هيئة الأوراق المالية الأمريكية (SEC)، مما فتح الباب أمام تريليونات الدولارات من رأس المال المؤسسي للدخول بشكل رسمي ومنظّم لأول مرة في التاريخ"
- الإنجليزي: "The current Bitcoin surge is driven by three key catalysts that differ fundamentally from previous cycles. First: the historic approval of Bitcoin Exchange-Traded Funds (ETFs) by the U.S. Securities and Exchange Commission (SEC), which opened the door for trillions of dollars in institutional capital to enter formally and in an organized manner for the first time in history"

**الفقرة 2:**
- العربي: "ثانياً: حدث التنصيف (Halving) الذي وقع في أبريل 2024 والذي خفّض المعروض الجديد من Bitcoin إلى النصف تماماً من 6.25 عملة إلى 3.125 عملة لكل كتلة. تاريخياً، حدث كل ارتفاع كبير خلال 12-18 شهراً بعد التنصيف. ثالثاً: تراجع حدة الضغوط التضخمية في الاقتصادات الغربية وتوقعات خفض أسعار الفائدة التي دفعت المستثمرين نحو الأصول ذات المخاطر العالية بحثاً عن عوائد أفضل"
- الإنجليزي: "Second: the Halving event in April 2024 that cut the new Bitcoin supply in half from 6.25 to 3.125 coins per block. Historically, every major rally has occurred within 12-18 months after the Halving. Third: declining inflationary pressures in Western economies and expectations of interest rate cuts that pushed investors toward high-risk assets in search of better returns"

---

**العنوان الفرعي 2:**
- العربي: "هل لا تزال فرصة الدخول قائمة للمستثمر العربي؟"
- الإنجليزي: "Does the Entry Opportunity Still Exist for Arab Investors?"

**الفقرة 3:**
- العربي: "يُشير كبار المحللين إلى أن هذه الدورة تختلف اختلافاً جوهرياً عن دورة 2021. الفارق الرئيسي هو دخول اللاعبين المؤسسيين بثقل حقيقي هذه المرة — شركات مثل BlackRock وFidelity وARK Invest تُدير الآن صناديق ETF بمليارات الدولارات. هذا يوفر قدراً أكبر من الاستقرار ويُقلل من حدة التقلبات مقارنة بالدورات السابقة"
- الإنجليزي: "Senior analysts point out that this cycle differs fundamentally from the 2021 cycle. The key difference is the entry of institutional players with real weight this time — companies like BlackRock, Fidelity, and ARK Invest now manage ETFs with billions of dollars. This provides greater stability and reduces volatility compared to previous cycles"

**الفقرة 4:**
- العربي: "ومع ذلك، يظل Bitcoin أصلاً عالي المخاطر يتسم بتقلبات حادة لا يمكن التنبؤ بها. يمكن أن ينخفض 30-40% في أسابيع قليلة كما حدث مراراً في الماضي. لذلك، ننصح بشدة بعدم تخصيص أكثر من 5-15% من المحفظة الإجمالية للأصول الرقمية، وهذه النسبة يُحددها مستوى تحملك للمخاطر وأفقك الزمني الاستثماري"
- الإنجليزي: "Nevertheless, Bitcoin remains a high-risk asset characterized by sharp, unpredictable volatility. It can drop 30-40% in a few weeks as has happened repeatedly in the past. Therefore, we strongly recommend not allocating more than 5-15% of the total portfolio to digital assets, a percentage determined by your risk tolerance level and investment time horizon"

---

**العنوان الفرعي 3:**
- العربي: "توصيتنا للمستثمر العربي — استراتيجية الدخول الحكيم"
- الإنجليزي: "Our Recommendation for Arab Investors — A Wise Entry Strategy"

**الفقرة 5:**
- العربي: "ننصح بالدخول التدريجي عبر استراتيجية Dollar Cost Averaging (DCA) — أي شراء كمية ثابتة من Bitcoin بشكل دوري (أسبوعياً أو شهرياً) بدلاً من الدخول بمبلغ كامل دفعة واحدة. هذه الاستراتيجية تُقلل من مخاطر التوقيت وتمنحك متوسط سعر شراء أفضل على المدى الطويل"
- الإنجليزي: "We recommend gradual entry through the Dollar Cost Averaging (DCA) strategy — meaning buying a fixed amount of Bitcoin periodically (weekly or monthly) rather than entering with a full amount at once. This strategy reduces timing risk and gives you a better average purchase price over the long term"

**الفقرة 6:**
- العربي: "كما ننصح بتنويع الأصول الرقمية — لا تضع كل بيضك في سلة Bitcoin وحده. نُقترح توزيعاً يُشبه: 60% Bitcoin، 25% Ethereum، 15% أصول رقمية واعدة مختارة بعناية من فريق متخصص. وبالطبع، حافظ دائماً على احتياطي نقدي للانتهاز الفرص عند انخفاض الأسعار"
- الإنجليزي: "We also recommend diversifying digital assets — don't put all your eggs in the Bitcoin basket alone. We suggest a distribution along the lines of: 60% Bitcoin, 25% Ethereum, 15% carefully selected promising digital assets by a specialized team. And of course, always maintain a cash reserve to seize opportunities when prices decline"

**بطاقة تحذير:**
- العربي: "⚠️ تنبيه مهم: هذا التحليل للأغراض التثقيفية فقط ولا يُعدّ نصيحة استثمارية. تحدث مع مستشارك المالي المعتمد قبل اتخاذ أي قرار استثماري في الأصول الرقمية"
- الإنجليزي: "⚠️ Important Notice: This analysis is for educational purposes only and does not constitute investment advice. Consult your certified financial advisor before making any investment decision in digital assets"

---

#### مقال أسواق الخليج — الجسم الكامل

**العنوان الفرعي 1:**
- العربي: "القطاعات الأبرز أداءً في الربع الثاني"
- الإنجليزي: "Best Performing Sectors in Q2"

**الفقرة 1:**
- العربي: "تصدّر قطاع التقنية المالية (FinTech) قائمة الأفضل أداءً في أسواق الخليج خلال الربع الثاني بعائد تجاوز 28% في متوسط القطاع. هذا الأداء الاستثنائي جاء مدفوعاً بتسارع التوسع التشغيلي لشركات المدفوعات الرقمية في السوق السعودي في ظل التحول الرقمي المتسارع ضمن رؤية 2030"
- الإنجليزي: "The financial technology (FinTech) sector led the best-performing list in Gulf markets during Q2 with returns exceeding 28% on average across the sector. This exceptional performance was driven by the accelerating operational expansion of digital payment companies in the Saudi market amid the rapid digital transformation under Vision 2030"

**الفقرة 2:**
- العربي: "يليه قطاع الطاقة المتجددة بنمو استثنائي بلغ 22% مدفوعاً بضخ الاستثمارات الحكومية الكبرى في مشاريع الطاقة الشمسية وفق خطط رؤية 2030 السعودية ومشروع نيوم الضخم. أبرز الشركات المستفيدة شركة ACWA Power السعودية التي سجلت ارتفاعاً قياسياً في قيمتها السوقية خلال هذا الربع"
- الإنجليزي: "Following it is the renewable energy sector with exceptional growth of 22%, driven by massive government investment pumping into solar energy projects under Saudi Vision 2030 plans and the massive NEOM project. The most notable beneficiary is Saudi ACWA Power, which recorded a record rise in its market value during this quarter"

**العنوان الفرعي 2:**
- العربي: "القطاعات التي تحتاج إلى مراقبة دقيقة"
- الإنجليزي: "Sectors That Require Careful Monitoring"

**الفقرة 3:**
- العربي: "على النقيض، واجه قطاع العقارات الخليجي تحديات متزايدة من ارتفاع تكاليف التمويل رغم الطلب القوي على المشاريع السكنية. نُوصي بالحذر الشديد في هذا القطاع والتركيز حصراً على شركات التطوير ذات الميزانيات القوية والسيولة الكافية والديون المنخفضة التي تُمكّنها من تجاوز مرحلة الفائدة المرتفعة"
- الإنجليزي: "In contrast, the Gulf real estate sector faced increasing challenges from rising financing costs despite strong demand for residential projects. We recommend extreme caution in this sector and focusing exclusively on development companies with strong balance sheets, adequate liquidity, and low debt that enables them to navigate the high-interest phase"

**العنوان الفرعي 3:**
- العربي: "توقعاتنا للربع الثالث من 2025"
- الإنجليزي: "Our Forecasts for Q3 2025"

**الفقرة 4:**
- العربي: "نتوقع استمرار الزخم الإيجابي في قطاعَي التقنية المالية والطاقة المتجددة مع احتمال انتعاش تدريجي لقطاع العقارات إذا تحققت توقعات خفض أسعار الفائدة الأمريكية في الربع الثالث. الأسهم السعودية تبقى خيارنا الأول للمستثمر الخليجي نظراً للإصلاحات الهيكلية المتسارعة وتدفق الاستثمارات الأجنبية المباشرة"
- الإنجليزي: "We expect the positive momentum to continue in the financial technology and renewable energy sectors, with the possibility of a gradual revival of the real estate sector if expectations of US interest rate cuts in Q3 materialize. Saudi stocks remain our top choice for the Gulf investor given the accelerating structural reforms and foreign direct investment flows"

---

#### مقال الذهب — الجسم الكامل

**العنوان الفرعي 1:**
- العربي: "الذهب والتضخم — العلاقة التاريخية المعقدة"
- الإنجليزي: "Gold and Inflation — The Complex Historical Relationship"

**الفقرة 1:**
- العربي: "تاريخياً يُحتفظ بالذهب كتحوط رئيسي ضد التضخم وانخفاض قيمة العملات. في السنوات الثلاث الماضية، أثبت الذهب فعاليته بامتياز إذ ارتفع أكثر من 40% في الوقت الذي كانت فيه التضخمات تضرب الاقتصادات الغربية وتُؤكل فيه مدخرات الملايين. المستثمرون الذين حافظوا على تخصيص 10-15% للذهب في محافظهم نجحوا في الحفاظ على قوتهم الشرائية بشكل ملحوظ"
- الإنجليزي: "Historically, gold is held as a primary hedge against inflation and currency devaluation. In the past three years, gold has proven its effectiveness excellently, rising more than 40% at a time when inflation was hitting Western economies and eroding the savings of millions. Investors who maintained a 10-15% gold allocation in their portfolios succeeded in notably preserving their purchasing power"

**الفقرة 2:**
- العربي: "لكن العلاقة بين الذهب والتضخم ليست بسيطة كما يُصوّرها كثير من الناس. الذهب يستجيب أكثر لتوقعات التضخم وأسعار الفائدة الحقيقية (الاسمية مطروحاً منها التضخم) من استجابته للتضخم الفعلي المُعاش. عندما تكون أسعار الفائدة الحقيقية سلبية أو منخفضة جداً، يُصبح الذهب جذاباً جداً لأنه لا توجد تكلفة للاحتفاظ به"
- الإنجليزي: "But the relationship between gold and inflation is not as simple as many people portray it. Gold responds more to inflation expectations and real interest rates (nominal minus inflation) than to actual experienced inflation. When real interest rates are negative or very low, gold becomes very attractive because there is no cost to holding it"

**العنوان الفرعي 2:**
- العربي: "الوضع الراهن — هل نحن أمام تحوّل؟"
- الإنجليزي: "The Current Situation — Are We Facing a Shift?"

**الفقرة 3:**
- العربي: "مع انخفاض التضخم ببطء نحو المستهدفات المركزية في نطاق 2-3%، يرى بعض المحللين أن الجزء الأكبر من أداء الذهب الاستثنائي قد تحقق وأن دوافع الارتفاع الكبرى قد استُنفدت. لكن هناك عوامل مُعاكسة قوية تُبقي الطلب على الذهب مرتفعاً: المخاوف الجيوسياسية المتصاعدة، وشراء البنوك المركزية للذهب بوتيرة غير مسبوقة، وضعف الدولار الأمريكي"
- الإنجليزي: "As inflation slowly declines toward central bank targets in the 2-3% range, some analysts believe that most of gold's exceptional performance has already materialized and that the major drivers of the rally have been exhausted. But there are strong countervailing factors keeping gold demand elevated: rising geopolitical concerns, central bank gold buying at unprecedented pace, and US dollar weakness"

**الفقرة 4:**
- العربي: "البنوك المركزية حول العالم — وفي مقدمتها الصين وروسيا والهند ودول الخليج — تُواصل شراء الذهب بمعدلات قياسية في إطار استراتيجية تنويع الاحتياطيات بعيداً عن الدولار الأمريكي. هذا الطلب المؤسسي الضخم يُوفر دعماً قوياً لأسعار الذهب حتى في ظل تراجع الضغوط التضخمية"
- الإنجليزي: "Central banks around the world — led by China, Russia, India, and Gulf countries — continue buying gold at record rates as part of a reserve diversification strategy away from the US dollar. This massive institutional demand provides strong support for gold prices even as inflationary pressures ease"

**العنوان الفرعي 3:**
- العربي: "توصيتنا الاستثمارية — التوازن هو المفتاح"
- الإنجليزي: "Our Investment Recommendation — Balance is the Key"

**الفقرة 5:**
- العربي: "نُوصي بالإبقاء على تخصيص استراتيجي للذهب بين 8-12% من المحفظة المتوازنة كأداة تحوط طويلة الأمد وليس كاستثمار للمضاربة. هذه النسبة تُحقق هدفين أساسيين: تُقلل تقلبات المحفظة الإجمالية، وتُوفر حماية في حالات الأزمات غير المتوقعة. تجنب الزيادة عن هذه النسبة في الظروف الراهنة حيث أسعار الفائدة الحقيقية مرشحة للارتفاع"
- الإنجليزي: "We recommend maintaining a strategic gold allocation of 8-12% of a balanced portfolio as a long-term hedging tool, not as a speculative investment. This percentage achieves two primary goals: reduces overall portfolio volatility, and provides protection in unexpected crisis situations. Avoid exceeding this percentage in current circumstances where real interest rates are likely to rise"

---

## الـ Sidebar — يسار (Sticky)

---

### البطاقة الأولى — نظرة سريعة

**الإطار:**
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-xl`
- الـ padding: `space-5`

**المحتوى:**

العنوان:
- أيقونة `Eye` — `gold-deep`
- العربي: "نظرة سريعة على المقال"
- الإنجليزي: "Quick Article Overview"
- Cairo Bold 700 — 15px — `text-primary`

**قائمة المحاور:**
قائمة الفقرات الرئيسية في المقال:
- كل محور: رابط داخلي Anchor يتمرر للفقرة المقابلة
- Cairo Regular 400 — 13px — `text-secondary`
- أيقونة `ChevronLeft` صغيرة — `gold-primary`
- عند hover: `gold-deep`
- المحور الحالي (حسب موضع التمرير): `gold-deep` + Cairo Bold 700 + خلفية `gold-subtle`

---

### البطاقة الثانية — عن الكاتب

**الإطار:**
- الخلفية النهارية: `bg-primary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- الـ padding: `space-5`

**المحتوى:**

العنوان:
- العربي: "عن الكاتب"
- الإنجليزي: "About the Author"
- Cairo Bold 700 — 14px — `text-primary`
- الحد السفلي: 1px solid `border-light`

Avatar كبير:
- دائرة `radius-full` — 56px
- `gradient-gold`
- الحرف الأول — Cairo Black 900 — 22px — أبيض

اسم الكاتب:
- Cairo Bold 700 — 16px — `text-primary`

المسمى الوظيفي:
- Cairo SemiBold 600 — 12px — `gold-deep`

الشهادات:
- CFA / CFP / FRM حسب الكاتب
- Badges صغيرة: `bg-tertiary` + `border-default`

النبذة المختصرة:
- Cairo Regular 400 — 13px — `text-secondary`
- المسافة: 1.6

رابط "عرض كل مقالاته":
- Cairo Bold 700 — 12px — `gold-deep`
- أيقونة سهم

---

### البطاقة الثالثة — أسعار مرتبطة

**الإطار:**
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- الـ padding: `space-5`

**المحتوى:**

العنوان:
- أيقونة `TrendingUp` — `gold-deep`
- العربي: "الأسعار المرتبطة بهذا المقال"
- الإنجليزي: "Prices Related to This Article"
- Cairo Bold 700 — 14px — `text-primary`

قائمة الأصول:
يُعرض 3-4 أصول ذات صلة بموضوع المقال:

كل أصل:
- صف أفقي
- يمين: اسم الأصل + رمزه — Cairo SemiBold 600 — 13px
- يسار: السعر + نسبة التغيير Badge ملون
- الحد السفلي: `border-light`

**مثال لمقال بيتكوين:**

| الأصل | السعر | التغيير |
|---|---|---|
| BTC/USD | $67,320 | +2.4% |
| ETH/USD | $3,512 | -1.2% |
| BNB/USD | $588 | +0.8% |

**رابط عرض المزيد:**
- العربي: "عرض جميع أسعار العملات الرقمية"
- الإنجليزي: "View All Crypto Prices"
- وجهة: `/markets?tab=crypto`

---

### البطاقة الرابعة — CTA

**الإطار:**
- الخلفية: `gradient-gold`
- الزوايا: `radius-xl`
- الظل: `shadow-gold-sm`
- الـ padding: `space-5`

**المحتوى:**

العنوان:
- العربي: "هل تريد تطبيق هذه الرؤى على محفظتك؟"
- الإنجليزي: "Want to Apply These Insights to Your Portfolio?"
- Cairo Bold 700 — 15px — أبيض

الوصف:
- العربي: "خبراؤنا جاهزون لبناء استراتيجية استثمارية مخصصة لك بناءً على أحدث تحليلاتنا"
- الإنجليزي: "Our experts are ready to build a customized investment strategy for you based on our latest analysis"
- Cairo Regular 400 — 12px — أبيض بشفافية 85%

الزر:
- الخلفية: `#FFFFFF`
- العربي: "احجز استشارة مجانية"
- الإنجليزي: "Book Free Consultation"
- Cairo Bold 700 — 13px — `gold-deep`
- أيقونة `Calendar`
- وجهة: `/contact`
- عند hover: `translateY(-2px)`

---

# 2.7.4 — قسم المشاركة والتفاعل

---

## الإطار العام

يظهر أسفل محتوى المقال مباشرة قبل المقالات ذات الصلة:
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- الـ padding: `space-6`

---

## التخطيط — عمودان

```
┌──────────────────────────────┬──────────────────┐
│   المشاركة (يمين)            │  التقييم (يسار)  │
└──────────────────────────────┴──────────────────┘
```

---

## الجانب الأيمن — المشاركة

**العنوان:**
- العربي: "أفدتك هذا المقال؟ شاركه مع أصدقائك"
- الإنجليزي: "Did This Article Help You? Share It with Your Friends"
- Cairo Bold 700 — 15px — `text-primary`

**أزرار المشاركة:**

أربعة أزرار أفقية:

زر واتساب:
- الخلفية: `#25D366`
- أيقونة واتساب أبيض
- العربي: "واتساب"
- الإنجليزي: "WhatsApp"
- Cairo Bold 700 — 13px — أبيض

زر Twitter:
- الخلفية: `#1DA1F2`
- أيقونة Twitter أبيض

زر LinkedIn:
- الخلفية: `#0077B5`
- أيقونة LinkedIn أبيض

زر نسخ الرابط:
- الخلفية: `bg-tertiary`
- الحدود: `border-default`
- أيقونة `Link` — `text-secondary`
- النص العربي: "نسخ الرابط"
- النص الإنجليزي: "Copy Link"
- عند النسخ: الأيقونة تتحول لـ `Check` — `success`

---

## الجانب الأيسر — تقييم المقال

**العنوان:**
- العربي: "كيف تُقيّم هذا التحليل؟"
- الإنجليزي: "How Do You Rate This Analysis?"
- Cairo Bold 700 — 15px — `text-primary`

**5 نجوم:**
- أيقونات `Star` تفاعلية
- عند hover: تتلوّن تدريجياً من اليمين لليسار
- عند الضغط: `scale-in` + اللون يثبت
- النجمة التي يمر عليها المؤشر وما قبلها تتلوّن

**نص التأكيد بعد التقييم:**
- أيقونة `CheckCircle` — `success`
- العربي: "شكراً لتقييمك! رأيك يساعدنا على التحسين المستمر"
- الإنجليزي: "Thank you for your rating! Your feedback helps us continuously improve"
- Cairo Regular 400 — 13px — `success`

---

## شريط المعلومات الإضافية

صف أفقي في أسفل البطاقة:
- متوسط التقييم: ⭐ 4.8 من 5 (من 247 تقييم)
- عدد القراءات: 👁️ 12,450 قراءة
- تاريخ التحديث: 🔄 آخر تحديث: 15 يونيو 2025

---

# 2.7.5 — مقالات ذات صلة

---

## الإطار العام

- الخلفية: `bg-primary`
- الـ padding العمودي: `space-10`

---

## رأس القسم

**العنوان H3:**
- العربي: "مقالات وتحليلات ذات صلة"
- الإنجليزي: "Related Articles and Analysis"
- Cairo Bold 700 — 24px — `text-primary`

**رابط عرض الكل:**
- العربي: "عرض كل التحليلات"
- الإنجليزي: "View All Analysis"
- `gold-deep` — وجهة: `/news`

---

## شبكة المقالات — 3 بطاقات

نفس تصميم بطاقات مقالات صفحة الأخبار لكن مصغرة قليلاً.

**مقالات ذات صلة بمقال بيتكوين:**

| العنوان العربي | التصنيف |
|---|---|
| أسهم الذكاء الاصطناعي في 2025 — بين الفرصة والمبالغة | الأسهم العالمية |
| دليل تنويع المحفظة للمستثمر العربي في 2025 | استراتيجية |
| أسعار النفط بعد قرارات أوبك+ | الطاقة |

---

# 2.7.6 — CTA الختامي

---

## الإطار العام

- الخلفية: `gradient-gold`
- الحدود: 1px solid `gold-dark` شفاف
- الـ padding: `space-16`

---

## المحتوى — متمركز

**العنوان H2:**
- العربي: "هل تريد تطبيق هذه التحليلات على استثماراتك الفعلية؟"
- الإنجليزي: "Want to Apply These Analyses to Your Actual Investments?"
- Cairo Black 900 — 38px (موبايل: 26px) — أبيض

**الوصف:**
- العربي: "فريق خبرائنا الماليين المعتمدين يُطبق أحدث التحليلات والرؤى الاستثمارية على محافظ عملائنا يومياً. انضم إليهم وابدأ رحلتك الاستثمارية بخطوة واحدة"
- الإنجليزي: "Our team of certified financial experts applies the latest analyses and investment insights to our clients' portfolios daily. Join them and begin your investment journey with one step"
- Cairo Regular 400 — 17px — أبيض بشفافية 85%
- العرض الأقصى: 580px

**الزران:**

زر رئيسي:
- الخلفية: `#FFFFFF`
- العربي: "احجز استشارة مجانية الآن"
- الإنجليزي: "Book a Free Consultation Now"
- Cairo Black 900 — 15px — `gold-deep`
- أيقونة `Calendar`
- وجهة: `/contact`

زر ثانوي:
- حدود بيضاء
- العربي: "استكشف خدماتنا الاستثمارية"
- الإنجليزي: "Explore Our Investment Services"
- Cairo Bold 700 — 15px — أبيض
- أيقونة `ArrowLeft`/`ArrowRight`
- وجهة: `/services`

---

## السلوكيات التقنية للصفحة كاملة

| الميزة | التفاصيل |
|---|---|
| **التوجيه الديناميكي** | يقرأ `slug` من الرابط ويجلب بيانات المقال |
| **شريط التقدم** | يُحسب من موضع التمرير داخل منطقة المقال فقط |
| **الوقت المتبقي** | يُحسب من عدد الكلمات المتبقية بمعدل 200 كلمة/دقيقة |
| **Sticky الـ Sidebar** | `position: sticky` — `top: 100px` |
| **Smooth Scroll** | أزرار النظرة السريعة تنتقل بـ `scrollIntoView` |
| **المحور الحالي** | `IntersectionObserver` يُحدد الفقرة النشطة في الـ TOC |
| **المشاركة** | كل شبكة اجتماعية تفتح في نافذة منفصلة |
| **التقييم** | يُحفظ في الـ localStorage لمنع التقييم المتكرر |
| **وضع القراءة** | يُخفي الـ Sidebar ويُوسع المحتوى + يُغير الخلفية لـ cream |
| **حجم الخط** | يتغير بـ `localStorage` ويُطبق على جلسات مستقبلية |
| **حالة 404** | صفحة خاصة إذا لم يوجد المقال مع زر للأخبار |
| **SEO** | `og:title` + `og:description` + `og:image` + `article` structured data |
| **الـ ARIA** | `role="article"` + `aria-label` على الأقسام الرئيسية |
| **الاستجابة** | الـ Sidebar ينتقل لأسفل المحتوى على التابلت والموبايل |

---

> ✅ انتهت **2.7 صفحة تفاصيل المقال**
>
> التالي: **2.8 صفحة الأسئلة الشائعة `/faq`** — هل أكمل؟ 🎯
