# 2.3 — صفحة الخدمات `/services`

---

## الوصف العام

صفحة تعرض الخدمات الاستثمارية الست لثروة كابيتال بتفصيل كافٍ يُقنع الزائر باختيار الخدمة المناسبة له ويدفعه للتعمق في تفاصيلها. مصممة كصفحة بيع احترافية تجمع بين المعلومات الوافية والتصميم الجذاب.

---

## الهيكل العام

```
┌─────────────────────────────────────────┐
│         2.3.1  Hero الخدمات            │
├─────────────────────────────────────────┤
│         2.3.2  شبكة بطاقات الخدمات     │
├─────────────────────────────────────────┤
│         2.3.3  جدول مقارنة الخدمات     │
├─────────────────────────────────────────┤
│         2.3.4  قسم الخطوات             │
├─────────────────────────────────────────┤
│         2.3.5  قسم CTA الختامي         │
└─────────────────────────────────────────┘
```

---

# 2.3.1 — Hero صفحة الخدمات

---

## الإطار العام

- الخلفية: `gradient-hero-light` في النهاري — `gradient-hero-dark` في الليلي
- الشبكة الهندسية الخلفية: نفس التصميم المتكرر
- الـ padding العمودي: `space-32`
- overflow: hidden
- المحتوى كله متمركز أفقياً

---

## المحتوى — متمركز

**التسمية:**
- العربي: "خدماتنا الاستثمارية"
- الإنجليزي: "OUR INVESTMENT SERVICES"
- نفس تنسيق التسميات — `gold-deep`

**العنوان H1:**
- العربي: "استثمارات متنوعة لكل هدف مالي"
- الإنجليزي: "Diverse Investments for Every Financial Goal"
- Cairo Black 900 — 56px (موبايل: 36px)
- `text-primary`

**فقرة الوصف:**
- العربي: "سواء كنت تبحث عن نمو سريع أو دخل منتظم أو ملاذ آمن لثروتك، لدينا الحل الاستثماري الأمثل الذي يناسب أهدافك وقدرتك على تحمل المخاطر"
- الإنجليزي: "Whether you are seeking rapid growth, regular income, or a safe haven for your wealth, we have the optimal investment solution that suits your goals and risk tolerance"
- Cairo Regular 400 — 18px — `text-secondary`
- العرض الأقصى: 620px

---

## شريط الإحصائيات السريعة

ثلاثة عناصر أفقية مع فواصل:

**الأول:**
- الرقم: "6" — JetBrains Mono Black — 42px — `gold-deep`
- العربي: "خدمات استثمارية متخصصة"
- الإنجليزي: "Specialized Investment Services"
- Cairo Regular 400 — 13px — `text-muted`

**الثاني:**
- الرقم: "+22%"
- العربي: "متوسط العائد السنوي"
- الإنجليزي: "Average Annual Return"

**الثالث:**
- الرقم: "15+"
- العربي: "سوقاً مالياً نشطاً"
- الإنجليزي: "Active Financial Markets"

---

## شريط الفلترة السريعة

صف أفقي من أزرار فلترة:

| العربي | الإنجليزي | المفتاح |
|---|---|---|
| الكل | All | all |
| مخاطر منخفضة | Low Risk | low |
| مخاطر متوسطة | Medium Risk | medium |
| مخاطر مرتفعة | High Risk | high |
| متوافق شرعياً | Shariah Compliant | shariah |

تصميم الأزرار:
- نفس تصميم أزرار الفلترة في الأسواق
- الزر النشط: `gradient-gold` + أبيض
- الخامل: حدود `border-default` + `text-secondary`
- عند تغيير الفلتر: البطاقات تتلاشى وتعود بـ `fade` — 300ms

---

# 2.3.2 — شبكة بطاقات الخدمات

---

## الإطار العام

- الخلفية النهارية: `bg-primary` (#FFFFFF)
- الخلفية الليلية: `bg-primary` (#0D0D1A)
- الـ padding العمودي: `space-20`

---

## شبكة البطاقات

شبكة 3 أعمدة على الديسكتوب — 2 على التابلت — 1 على الموبايل
الـ gap: `space-6`

---

### بطاقة الخدمة — التصميم المشترك

كل بطاقة خدمة تتبع نفس الهيكل مع اختلاف في المحتوى:

**الإطار:**
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- الـ padding: `space-8`
- overflow: hidden
- position: relative

**الخط العلوي:**
- 3px `gradient-gold` عرض كامل
- يظهر بـ `scale(0→1)` من اليمين عند hover — 300ms

**منطقة الرأس:**
صف أفقي:
- مربع الأيقونة:
  - `radius-lg`
  - الخلفية: `gold-subtle`
  - الحدود: 1px solid `border-gold`
  - الأيقونة: `gold-deep` — 28px
- Badge مستوى المخاطر:
  - مخاطر منخفضة: `success-light` + `success`
  - مخاطر متوسطة: `warning-light` + `warning`
  - مخاطر مرتفعة: `error-light` + `error`
  - الزوايا: `radius-sm`
  - Cairo Bold 700 — 11px

**Badge متوافق شرعياً (إذا انطبق):**
- الخلفية: `gold-subtle`
- الحدود: `border-gold`
- الزوايا: `radius-sm`
- أيقونة ☪️ صغيرة
- العربي: "متوافق شرعياً"
- الإنجليزي: "Shariah Compliant"
- Cairo Bold 700 — 10px — `gold-deep`

**معدل العائد:**
- Badge منفصل في الطرف الآخر:
- الخلفية: `success-light`
- الحدود: `success` شفاف
- "+XX.X%" — JetBrains Mono Bold 700 — 13px — `success`

**عنوان الخدمة H3:**
- Cairo Bold 700 — 22px — `text-primary`
- الـ margin-top: `space-5`

**العنوان الفرعي:**
- Cairo SemiBold 600 — 14px — `gold-deep`
- الـ margin-top: `space-1`

**وصف الخدمة:**
- Cairo Regular 400 — 14px — `text-secondary`
- المسافة بين السطور: 1.7
- مقطوع بعد 3 أسطر — `line-clamp-3`
- الـ margin-top: `space-3`

**شريط الحد الأدنى للاستثمار:**
- الخلفية: `bg-secondary`
- الزوايا: `radius-md`
- الـ padding: `space-3`
- أيقونة `DollarSign` — `text-muted` — 14px
- العربي: "الحد الأدنى للاستثمار:"
- الإنجليزي: "Minimum Investment:"
- Cairo Regular 400 — 12px — `text-muted`
- القيمة: JetBrains Mono Bold 700 — 14px — `text-primary`

**قائمة المميزات:**
شبكة عمودان — 4 عناصر:
- أيقونة `CheckCircle` صغيرة — `gold-primary`
- النص — Cairo Regular 400 — 13px — `text-secondary`

**رابط الاستكشاف:**
- صف أفقي في أسفل البطاقة
- الحد العلوي: 1px solid `border-light`
- الـ padding-top: `space-4`
- النص العربي: "استكشف الخدمة بالتفصيل"
- النص الإنجليزي: "Explore Service in Detail"
- Cairo Bold 700 — 14px — `gold-deep`
- أيقونة سهم تتحرك عند hover

**سلوك البطاقة عند hover:**
- الحدود: `border-gold` صلبة
- `translateY(-5px)`
- الظل: `shadow-gold-sm`
- الخط العلوي يظهر
- 200ms `ease-out`

---

### بطاقة 1 — الأسهم الخليجية والعربية

**الأيقونة:** `TrendingUp`
**مستوى المخاطر:** متوسط
**متوافق شرعياً:** نعم
**معدل العائد:** "+18.5%"

**العنوان:**
- العربي: "الأسهم الخليجية والعربية"
- الإنجليزي: "Gulf & Arab Equities"

**العنوان الفرعي:**
- العربي: "استثمر في قلب المنطقة الاقتصادي"
- الإنجليزي: "Invest in the Region's Economic Heart"

**الوصف:**
- العربي: "إدارة محترفة لاستثماراتك في أسواق تداول السعودية، أبوظبي، دبي، الكويت ومصر بفريق من الخبراء المحليين المتخصصين الذين يعيشون ويتنفسون هذه الأسواق يومياً"
- الإنجليزي: "Professional management of your investments in Saudi Tadawul, Abu Dhabi, Dubai, Kuwait, and Egypt markets with a team of specialized local experts who live and breathe these markets daily"

**الحد الأدنى:**
- العربي: "50,000 ريال سعودي"
- الإنجليزي: "SAR 50,000"

**المميزات:**
- العربي: "تحليل يومي للأسهم" — "محافظ مخصصة" — "تقارير شهرية مفصلة" — "دعم مباشر 24/7"
- الإنجليزي: "Daily Stock Analysis" — "Custom Portfolios" — "Detailed Monthly Reports" — "24/7 Direct Support"

**وجهة:** `/service/gulf-stocks`

---

### بطاقة 2 — الأسهم العالمية

**الأيقونة:** `Globe`
**مستوى المخاطر:** متوسط — مرتفع
**معدل العائد:** "+22.3%"

**العنوان:**
- العربي: "الأسهم العالمية"
- الإنجليزي: "Global Equities"

**العنوان الفرعي:**
- العربي: "استثمر في عمالقة الاقتصاد العالمي"
- الإنجليزي: "Invest in Global Economic Giants"

**الوصف:**
- العربي: "وصول مباشر إلى أسواق وول ستريت وناسداك ولندن وطوكيو وهونغ كونغ مع تحليلات مدعومة بأحدث تقنيات الذكاء الاصطناعي لاختيار أفضل الفرص في قطاعات التقنية والطاقة والصحة"
- الإنجليزي: "Direct access to Wall Street, NASDAQ, London, Tokyo, and Hong Kong markets with analytics powered by the latest AI technologies to select the best opportunities in technology, energy, and healthcare sectors"

**الحد الأدنى:**
- العربي: "100,000 ريال سعودي"
- الإنجليزي: "SAR 100,000"

**المميزات:**
- العربي: "15+ سوق عالمي نشط" — "تحليل AI معتمد" — "تحوط مخاطر العملات" — "تقارير ربع سنوية"
- الإنجليزي: "15+ Active Global Markets" — "Certified AI Analysis" — "Currency Risk Hedging" — "Quarterly Reports"

**وجهة:** `/service/global-stocks`

---

### بطاقة 3 — العملات الرقمية

**الأيقونة:** `Bitcoin`
**مستوى المخاطر:** مرتفع
**معدل العائد:** "+45.8%"

**العنوان:**
- العربي: "العملات الرقمية"
- الإنجليزي: "Cryptocurrencies"

**العنوان الفرعي:**
- العربي: "الأصول الرقمية بأمان مؤسسي حقيقي"
- الإنجليزي: "Digital Assets with Real Institutional Security"

**الوصف:**
- العربي: "محافظ منوّعة من Bitcoin وEthereum والأصول الرقمية الواعدة، مع حفظ مؤسسي Cold Storage آمن، وإدارة مخاطر متقدمة، وتقارير ضريبية مبسّطة تناسب بيئتك التنظيمية"
- الإنجليزي: "Diversified portfolios of Bitcoin, Ethereum, and promising digital assets, with secure institutional Cold Storage custody, advanced risk management, and simplified tax reports suitable for your regulatory environment"

**الحد الأدنى:**
- العربي: "25,000 ريال سعودي"
- الإنجليزي: "SAR 25,000"

**المميزات:**
- العربي: "حفظ Cold Storage معتمد" — "تنويع ذكي مدروس" — "إدارة مخاطر متقدمة" — "تقارير ضريبية مبسطة"
- الإنجليزي: "Certified Cold Storage Custody" — "Thoughtful Smart Diversification" — "Advanced Risk Management" — "Simplified Tax Reports"

**وجهة:** `/service/crypto`

---

### بطاقة 4 — صناديق الاستثمار

**الأيقونة:** `Building2`
**مستوى المخاطر:** منخفض — متوسط
**متوافق شرعياً:** نعم
**معدل العائد:** "+14.2%"

**العنوان:**
- العربي: "صناديق الاستثمار"
- الإنجليزي: "Investment Funds"

**العنوان الفرعي:**
- العربي: "تنويع ذكي بإدارة احترافية معتمدة"
- الإنجليزي: "Smart Diversification with Certified Professional Management"

**الوصف:**
- العربي: "صناديق متخصصة بمستويات مخاطر متعددة تُلائم كل نوع من المستثمرين — من الصناديق المحافِظة ذات الدخل الثابت للمستثمر الحذر، إلى صناديق النمو العدوانية للمستثمر الطموح"
- الإنجليزي: "Specialized funds with multiple risk levels to suit every type of investor — from conservative fixed-income funds for the cautious investor, to aggressive growth funds for the ambitious investor"

**الحد الأدنى:**
- العربي: "10,000 ريال سعودي"
- الإنجليزي: "SAR 10,000"

**المميزات:**
- العربي: "صناديق إسلامية معتمدة" — "صناديق دخل ثابت" — "ETF عالمية متنوعة" — "استرداد أسبوعي مرن"
- الإنجليزي: "Certified Islamic Funds" — "Fixed Income Funds" — "Diversified Global ETFs" — "Flexible Weekly Redemption"

**وجهة:** `/service/funds`

---

### بطاقة 5 — المعادن والذهب

**الأيقونة:** `Gem`
**مستوى المخاطر:** منخفض — متوسط
**متوافق شرعياً:** نعم
**معدل العائد:** "+11.7%"

**العنوان:**
- العربي: "المعادن والذهب"
- الإنجليزي: "Metals & Gold"

**العنوان الفرعي:**
- العربي: "ملاذك الآمن ضد التضخم وتقلبات السوق"
- الإنجليزي: "Your Safe Haven Against Inflation and Market Volatility"

**الوصف:**
- العربي: "استثمارات متنوعة في الذهب والفضة والبلاتين والبلاديوم عبر عقود آجلة وETF وذهب فيزيائي مع خدمة تخزين آمن معتمد. نُوظّف المعادن كأداة تحوط استراتيجية ضمن محفظتك الشاملة"
- الإنجليزي: "Diversified investments in gold, silver, platinum, and palladium through futures contracts, ETFs, and physical gold with certified secure storage service. We employ metals as a strategic hedging tool within your comprehensive portfolio"

**الحد الأدنى:**
- العربي: "20,000 ريال سعودي"
- الإنجليزي: "SAR 20,000"

**المميزات:**
- العربي: "ذهب فيزيائي مع تخزين آمن" — "عقود آجلة مرنة" — "ETF معادن متنوعة" — "تحوط تضخم استراتيجي"
- الإنجليزي: "Physical Gold with Secure Storage" — "Flexible Futures Contracts" — "Diversified Metal ETFs" — "Strategic Inflation Hedging"

**وجهة:** `/service/metals`

---

### بطاقة 6 — النفط والطاقة

**الأيقونة:** `Fuel`
**مستوى المخاطر:** متوسط — مرتفع
**معدل العائد:** "+16.9%"

**العنوان:**
- العربي: "النفط والطاقة"
- الإنجليزي: "Oil & Energy"

**العنوان الفرعي:**
- العربي: "استثمر في شريان الاقتصاد العالمي"
- الإنجليزي: "Invest in the Lifeblood of the Global Economy"

**الوصف:**
- العربي: "استثمارات متنوعة في عقود النفط الخام WTI وبرنت، والغاز الطبيعي، وأسهم شركات الطاقة المتجددة الأسرع نمواً عالمياً، مع أدوات تحوط متقدمة لإدارة مخاطر أسعار الطاقة المتقلبة"
- الإنجليزي: "Diversified investments in WTI and Brent crude oil contracts, natural gas, and equities of the world's fastest-growing renewable energy companies, with advanced hedging tools for managing volatile energy price risks"

**الحد الأدنى:**
- العربي: "50,000 ريال سعودي"
- الإنجليزي: "SAR 50,000"

**المميزات:**
- العربي: "نفط WTI وبرنت والغاز" — "طاقة شمسية ومتجددة" — "أسهم طاقة عالمية" — "تحوط نفطي متقدم"
- الإنجليزي: "WTI, Brent & Natural Gas" — "Solar & Renewable Energy" — "Global Energy Equities" — "Advanced Oil Hedging"

**وجهة:** `/service/energy`

---

# 2.3.3 — جدول مقارنة الخدمات

---

## الوصف العام

جدول تفاعلي يُتيح للزائر مقارنة الخدمات الست بشكل سريع ومنظم لمساعدته في اختيار الخدمة الأنسب لظروفه.

---

## الإطار العام

- الخلفية النهارية: `bg-secondary` (#FFFBF0)
- الخلفية الليلية: `bg-secondary` (#13132A)
- الحدود العلوية والسفلية: 1px solid `border-gold` شفاف
- الـ padding العمودي: `space-20`

---

## رأس القسم — متمركز

**العنوان H2:**
- العربي: "قارن بين خدماتنا واختر الأنسب لك"
- الإنجليزي: "Compare Our Services and Choose What Suits You"
- Cairo Black 900 — 36px — `text-primary`

**فقرة الوصف:**
- العربي: "جدول مقارنة شامل يُساعدك على اتخاذ القرار الصحيح بناءً على أهدافك المالية ومستوى تحملك للمخاطر"
- الإنجليزي: "A comprehensive comparison table to help you make the right decision based on your financial goals and risk tolerance"
- Cairo Regular 400 — 16px — `text-secondary`

---

## الجدول

### الإطار
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- overflow: hidden
- overflow-x: auto

---

### رأس الجدول

**الخلية الأولى — فارغة:**
- الخلفية: `bg-secondary`
- تحتوي أيقونة `BarChart3` — `text-muted` — 16px

**خلايا الخدمات الست:**
كل خلية:
- اسم الخدمة مختصراً — Cairo Bold 700 — 13px — `text-primary`
- إيموجي الخدمة أعلاه — 20px
- الخلفية: `bg-secondary`
- عند hover: `gold-subtle`
- انتقال: 150ms

---

### صفوف المقارنة

**الصف 1 — معدل العائد:**

| الخدمة | العربي | الإنجليزي |
|---|---|---|
| أسهم خليجية | +18.5% سنوياً | +18.5% Annual |
| أسهم عالمية | +22.3% سنوياً | +22.3% Annual |
| عملات رقمية | +45.8% سنوياً | +45.8% Annual |
| صناديق | +14.2% سنوياً | +14.2% Annual |
| معادن | +11.7% سنوياً | +11.7% Annual |
| نفط وطاقة | +16.9% سنوياً | +16.9% Annual |

كل قيمة: JetBrains Mono Bold 700 — 13px — `success`

---

**الصف 2 — مستوى المخاطر:**

| الخدمة | المستوى |
|---|---|
| أسهم خليجية | متوسط |
| أسهم عالمية | متوسط — مرتفع |
| عملات رقمية | مرتفع |
| صناديق | منخفض — متوسط |
| معادن | منخفض — متوسط |
| نفط وطاقة | متوسط — مرتفع |

كل قيمة Badge ملون حسب المستوى

---

**الصف 3 — الحد الأدنى للاستثمار:**

قيم JetBrains Mono — 13px — `text-primary`

---

**الصف 4 — التوافق الشرعي:**

| الخدمة | التوافق |
|---|---|
| أسهم خليجية | ✅ متوافق |
| أسهم عالمية | ⚠️ جزئي |
| عملات رقمية | ⚠️ جزئي |
| صناديق | ✅ متوافق |
| معادن | ✅ متوافق |
| نفط وطاقة | ⚠️ جزئي |

أيقونات ملونة:
- ✅ `success`
- ⚠️ `warning`

---

**الصف 5 — أفق الاستثمار الموصى به:**

| العربي | الإنجليزي |
|---|---|
| 1-5 سنوات | 1-5 Years |
| 3-7 سنوات | 3-7 Years |
| 1-3 سنوات | 1-3 Years |
| 1-10 سنوات | 1-10 Years |
| 5-10 سنوات | 5-10 Years |
| 2-5 سنوات | 2-5 Years |

Cairo Regular 400 — 13px — `text-secondary`

---

**الصف 6 — السيولة:**

| العربي | الإنجليزي |
|---|---|
| عالية | High |
| عالية | High |
| عالية جداً | Very High |
| متوسطة | Medium |
| متوسطة | Medium |
| متوسطة — عالية | Medium — High |

---

**الصف 7 — زر الاستكشاف:**

كل خلية تحتوي زراً صغيراً:
- الخلفية: `gradient-gold`
- الزوايا: `radius-sm`
- العربي: "ابدأ"
- الإنجليزي: "Start"
- Cairo Bold 700 — 12px — أبيض
- يوجه لصفحة تفاصيل الخدمة المقابلة

---

### تصميم الصفوف

**الخلية الأولى في كل صف — التسمية:**
- الخلفية: `bg-secondary`
- الخط: Cairo Bold 700 — 13px — `text-secondary`
- الـ padding: `space-4` عمودي — `space-5` أفقي

**خلايا البيانات:**
- الـ padding: `space-4`
- محتوى مركزي
- الحد السفلي: 1px solid `border-light`
- عند hover على الصف: الخلفية `gold-subtle`

**تمييز الصفوف الزوجية:**
- الخلفية: `bg-secondary` بشفافية 30%

---

## ملاحظة أسفل الجدول

- أيقونة `Info` — `text-muted` — 14px
- العربي: "معدلات العائد تعتمد على الأداء التاريخي ولا تضمن نتائج مستقبلية. للاستفسار عن خدمة محددة تواصل مع مستشارنا"
- الإنجليزي: "Return rates are based on historical performance and do not guarantee future results. For inquiries about a specific service, contact our advisor"
- Cairo Regular 400 — 12px — `text-muted`

---

# 2.3.4 — قسم كيف تعمل خدماتنا

---

## الإطار العام

- الخلفية النهارية: `bg-tertiary` (#FFF8E1)
- الخلفية الليلية: `bg-tertiary` (#1A1A3A)
- الـ padding العمودي: `space-20`

---

## رأس القسم — متمركز

**العنوان H2:**
- العربي: "من الاستشارة إلى النتائج في 4 خطوات"
- الإنجليزي: "From Consultation to Results in 4 Steps"
- Cairo Black 900 — 40px — `text-primary`

---

## التخطيط — عمودان

```
┌──────────────────────┬──────────────────────┐
│   شبكة الخطوات       │   بطاقة السؤال       │
│   (يمين — 60%)      │   الشائع              │
│                      │   (يسار — 40%)       │
└──────────────────────┴──────────────────────┘
```

---

## الجانب الأيمن — شبكة الخطوات الأربع

شبكة 2×2 من بطاقات الخطوات:

### الخطوة 1
- دائرة رقم: "01" — `gradient-gold` — أبيض
- أيقونة: `Phone` — `gold-deep`
- العنوان العربي: "استشارة مجانية وشاملة"
- العنوان الإنجليزي: "Free and Comprehensive Consultation"
- الوصف العربي: "نجتمع معك لفهم أهدافك المالية ومستوى تحملك للمخاطر وأفق استثمارك الزمني"
- الوصف الإنجليزي: "We meet with you to understand your financial goals, risk tolerance, and investment time horizon"

### الخطوة 2
- دائرة: "02"
- أيقونة: `Target` — `gold-deep`
- العنوان العربي: "اختيار الخدمة المثلى"
- العنوان الإنجليزي: "Selecting the Optimal Service"
- الوصف العربي: "بناءً على تحليل احتياجاتك، نوصي بالخدمة أو مزيج الخدمات الأنسب لك تحديداً"
- الوصف الإنجليزي: "Based on your needs analysis, we recommend the service or service mix most suitable specifically for you"

### الخطوة 3
- دائرة: "03"
- أيقونة: `Settings` — `gold-deep`
- العنوان العربي: "تصميم المحفظة المخصصة"
- العنوان الإنجليزي: "Custom Portfolio Design"
- الوصف العربي: "يصمم فريقنا خطة استثمارية مخصصة بالكامل ويُقدمها لك للمراجعة والموافقة قبل أي تنفيذ"
- الوصف الإنجليزي: "Our team designs a fully customized investment plan and presents it to you for review and approval before any execution"

### الخطوة 4
- دائرة: "04"
- أيقونة: `LineChart` — `gold-deep`
- العنوان العربي: "التنفيذ والمتابعة المستمرة"
- العنوان الإنجليزي: "Execution and Continuous Follow-up"
- الوصف العربي: "ننفذ استراتيجيتك بدقة ونُرسل تقارير شهرية مفصلة ونراجعها معك ربعياً لضمان تحقيق أهدافك"
- الوصف الإنجليزي: "We execute your strategy accurately and send detailed monthly reports, reviewing them with you quarterly to ensure your goals are achieved"

---

## الجانب الأيسر — بطاقة الأسئلة الشائعة

بطاقة ثابتة `sticky`:

### الإطار
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-2xl`
- الـ padding: `space-8`

### المحتوى

**العنوان:**
- أيقونة `HelpCircle` — `gold-deep` — 22px
- العربي: "أسئلة يسألها معظم المستثمرين"
- الإنجليزي: "Questions Most Investors Ask"
- Cairo Bold 700 — 18px — `text-primary`

**قائمة 4 أسئلة:**

---

السؤال الأول:
- العربي: "هل يمكنني الاستثمار في أكثر من خدمة؟"
- الإنجليزي: "Can I invest in more than one service?"
- Cairo Bold 700 — 14px — `text-primary`

الإجابة:
- العربي: "نعم بالتأكيد. في الواقع ننصح بتنويع المحفظة عبر عدة خدمات لتقليل المخاطر وزيادة العوائد"
- الإنجليزي: "Yes absolutely. In fact, we recommend diversifying your portfolio across multiple services to reduce risks and increase returns"
- Cairo Regular 400 — 13px — `text-secondary`

---

السؤال الثاني:
- العربي: "هل يمكنني تغيير الخدمة بعد البدء؟"
- الإنجليزي: "Can I change the service after starting?"

الإجابة:
- العربي: "نعم، يمكنك تعديل استراتيجيتك الاستثمارية في أي وقت بعد التشاور مع مستشارك الشخصي"
- الإنجليزي: "Yes, you can modify your investment strategy at any time after consulting with your personal advisor"

---

السؤال الثالث:
- العربي: "كم يستغرق فتح الحساب وبدء الاستثمار؟"
- الإنجليزي: "How long does it take to open an account and start investing?"

الإجابة:
- العربي: "عادةً من 3 إلى 5 أيام عمل لإتمام إجراءات KYC والموافقة التنظيمية وتهيئة المحفظة"
- الإنجليزي: "Typically 3 to 5 business days to complete KYC procedures, regulatory approval, and portfolio setup"

---

السؤال الرابع:
- العربي: "هل هناك رسوم على السحب المبكر؟"
- الإنجليزي: "Are there early withdrawal fees?"

الإجابة:
- العربي: "لا توجد رسوم على معظم الخدمات. بعض الصناديق المتخصصة قد تتطلب فترة استثمار دنيا موضحة في العقد"
- الإنجليزي: "No fees on most services. Some specialized funds may require a minimum investment period as specified in the contract"

---

**زر CTA:**
- العربي: "لديك سؤال آخر؟ تواصل معنا الآن"
- الإنجليزي: "Have Another Question? Contact Us Now"
- `gradient-gold` + `shadow-gold-sm`
- عرض كامل البطاقة
- وجهة: `/contact`

---

# 2.3.5 — قسم CTA الختامي

---

## الإطار العام

- الخلفية: `gradient-gold`
- الـ padding العمودي: `space-20`
- نفس الزخارف المعتادة

---

## المحتوى — متمركز

**العنوان H2:**
- العربي: "أي خدمة تناسبك؟ دعنا نساعدك في الاختيار"
- الإنجليزي: "Which Service Suits You? Let Us Help You Choose"
- Cairo Black 900 — 42px — أبيض

**الوصف:**
- العربي: "مستشارونا الماليون المعتمدون جاهزون لمساعدتك في اختيار الخدمة أو مزيج الخدمات الأنسب لأهدافك وظروفك الاستثمارية — بالكامل مجاناً وبلا التزامات"
- الإنجليزي: "Our certified financial advisors are ready to help you choose the service or service mix most appropriate for your goals and investment circumstances — completely free and without obligations"
- Cairo Regular 400 — 18px — أبيض بشفافية 85%
- العرض الأقصى: 600px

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
- العربي: "استعرض الأسئلة الشائعة"
- الإنجليزي: "Browse Frequently Asked Questions"
- Cairo Bold 700 — 15px — أبيض
- أيقونة `HelpCircle`
- وجهة: `/faq`

---

## السلوكيات التقنية للصفحة كاملة

| الميزة | التفاصيل |
|---|---|
| **الفلترة** | تُفلتر البطاقات بـ `fade` بدون إعادة تحميل |
| **الجدول** | قابل للتمرير أفقياً على الشاشات الصغيرة |
| **Sticky** | بطاقة الأسئلة تبقى ظاهرة أثناء التمرير في قسمها |
| **الظهور** | البطاقات تظهر بـ `fade-up` متتالية — `IntersectionObserver` |
| **البيانات** | تُجلب من الإعدادات مع fallback للبيانات الافتراضية |
| **SEO** | `schema.org/Service` structured data لكل خدمة |
| **الـ ARIA** | `role="list"` + `aria-label` على كل قسم |

---

> ✅ انتهت **2.3 صفحة الخدمات**
>
> التالي: **2.4 صفحة تفاصيل الخدمة `/service/$id`** — هل أكمل؟ 🎯
