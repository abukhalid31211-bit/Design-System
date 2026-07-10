# 2.4 — صفحة تفاصيل الخدمة `/service/$id`

---

## الوصف العام

صفحة تفصيلية لكل خدمة استثمارية على حدة، مصممة كصفحة بيع احترافية كاملة تُجيب على كل سؤال في ذهن الزائر وتدفعه للتسجيل. تتكيف محتوياتها ديناميكياً حسب الخدمة المطلوبة مع الحفاظ على هيكل تصميمي موحد.

---

## الهيكل العام

```
┌─────────────────────────────────────────┐
│         2.4.1  Hero تفاصيل الخدمة      │
├─────────────────────────────────────────┤
│         2.4.2  المحتوى الرئيسي + Sidebar│
│    ┌──────────────────┬──────────────┐  │
│    │  نظرة عامة       │  Sidebar CTA │  │
│    │  ما يشمله        │  ثابت        │  │
│    │  المميزات        │              │  │
│    │  FAQ الخدمة      │              │  │
│    │  خدمات مشابهة    │              │  │
│    └──────────────────┴──────────────┘  │
└─────────────────────────────────────────┘
```

---

# 2.4.1 — Hero تفاصيل الخدمة

---

## الإطار العام

- الخلفية: `gradient-hero-light` في النهاري — `gradient-hero-dark` في الليلي
- الشبكة الهندسية الخلفية: نفس التصميم
- الـ padding العمودي: `space-24`
- overflow: hidden

---

## Breadcrumb — مسار التنقل

صف أفقي في الأعلى:

- رابط: العربي "الرئيسية" / الإنجليزي "Home" — `text-muted` — وجهة: `/`
- فاصل: `ChevronLeft` في العربي — `text-muted` — 14px
- رابط: العربي "خدماتنا" / الإنجليزي "Services" — `text-muted` — وجهة: `/services`
- فاصل: `ChevronLeft` في العربي
- النص الحالي: اسم الخدمة — `gold-deep` — Cairo SemiBold 600

---

## التخطيط — عمودان

```
┌──────────────────────┬──────────────────────┐
│   المحتوى النصي      │   بطاقة البيانات     │
│   (يمين — 58%)      │   السريعة             │
│                      │   (يسار — 42%)       │
└──────────────────────┴──────────────────────┘
```

---

## العمود النصي — يمين

**صف العنوان الرئيسي:**

الإيموجي:
- 📈 / 🌍 / ₿ / 🏛 / 💎 / ⛽ حسب الخدمة
- حجم: 56px
- حركة: `float` خفيف

العنوان H1:
- اسم الخدمة الكامل
- Cairo Black 900 — 52px (موبايل: 36px)
- `text-primary`

العنوان الفرعي:
- شعار الخدمة المختصر
- Cairo SemiBold 600 — 20px — `gold-deep`

**فقرة الوصف المختصر:**
- وصف الخدمة في 3-4 جمل
- Cairo Regular 400 — 17px — `text-secondary`
- المسافة بين السطور: 1.8

**شريط المؤشرات السريعة:**

ثلاثة عناصر أفقية مع فواصل:

معدل العائد:
- التسمية العربية: "متوسط العائد السنوي"
- التسمية الإنجليزية: "Average Annual Return"
- Cairo Regular 400 — 11px — `text-muted`
- القيمة: "+XX.X%" — JetBrains Mono Black — 28px — `success`

مستوى المخاطر:
- التسمية العربية: "مستوى المخاطر"
- التسمية الإنجليزية: "Risk Level"
- القيمة: Badge ملون — Cairo Bold 700 — 14px

الحد الأدنى:
- التسمية العربية: "الحد الأدنى للاستثمار"
- التسمية الإنجليزية: "Minimum Investment"
- القيمة: JetBrains Mono Bold 700 — 18px — `text-primary`

---

## العمود الأيمن — بطاقة البيانات السريعة

### الإطار
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-gold` شفاف
- الزوايا: `radius-2xl`
- الظل: `shadow-gold-sm`
- الـ padding: `space-6`

### المحتوى

**عنوان البطاقة:**
- أيقونة `BarChart3` — `gold-deep` — 18px
- العربي: "ملخص الخدمة"
- الإنجليزي: "Service Summary"
- Cairo Bold 700 — 16px — `text-primary`

**الفاصل**

**قائمة البيانات:**
كل عنصر صف أفقي:
- التسمية: Cairo Regular 400 — 13px — `text-muted`
- القيمة: Cairo SemiBold 600 — 14px — `text-primary`
- الـ padding: `space-3` عمودي
- الحد السفلي: 1px solid `border-light`

| التسمية العربية | التسمية الإنجليزية | القيمة |
|---|---|---|
| نوع الأصول | Asset Type | حسب الخدمة |
| العملة | Currency | USD / SAR |
| أفق الاستثمار | Investment Horizon | X-Y سنوات |
| التوافق الشرعي | Shariah Compliant | ✅ / ⚠️ |
| السيولة | Liquidity | عالية / متوسطة |
| التقارير | Reporting | شهرية / ربعية |
| الدعم | Support | 24/7 |

**شريط مؤشر المخاطر المرئي:**
- التسمية العربية: "مستوى المخاطرة على مقياس 1-10"
- التسمية الإنجليزية: "Risk Level on a Scale of 1-10"
- شريط تقدم: 0% → نسبة المخاطر
- الخلفية: `border-light`
- الشريط: تدرج من `success` لـ `warning` لـ `error` حسب المستوى
- رقم المستوى عند نهاية الشريط

**Badge التوافق الشرعي (إذا انطبق):**
- الخلفية: `gold-subtle`
- الحدود: `border-gold`
- الزوايا: `radius-lg`
- الـ padding: `space-3`
- أيقونة ☪️ + النص العربي: "هذه الخدمة متوافقة مع أحكام الشريعة الإسلامية ومعتمدة من هيئة الرقابة الشرعية"
- النص الإنجليزي: "This service is compliant with Islamic Shariah rulings and approved by the Shariah Supervisory Board"
- Cairo Regular 400 — 12px — `gold-deep`

---

# 2.4.2 — المحتوى الرئيسي

---

## الإطار العام

- الخلفية النهارية: `bg-primary` (#FFFFFF)
- الخلفية الليلية: `bg-primary` (#0D0D1A)
- الـ padding العمودي: `space-16`

---

## التخطيط — عمودان

```
┌──────────────────────────────┬──────────────┐
│   المحتوى التفصيلي           │  Sidebar     │
│   (يمين — 65%)              │  (يسار — 35%)│
└──────────────────────────────┴──────────────┘
```

---

## المحتوى التفصيلي — يمين

---

### القسم الأول — نظرة عامة على الخدمة

**عنوان القسم:**
- أيقونة `Eye` — `gold-deep` — 18px
- العربي: "نظرة عامة على الخدمة"
- الإنجليزي: "Service Overview"
- Cairo Bold 700 — 22px — `text-primary`
- الحد السفلي: 1px solid `border-light`

**بطاقة المقدمة:**
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-xl`
- الـ padding: `space-6`
- أيقونة `BookOpen` — `gold-deep` — 20px
- نص المقدمة التفصيلي — Cairo SemiBold 600 — 16px — `text-primary`
- المسافة بين السطور: 1.8

**الوصف التفصيلي الكامل:**
فقرات نصية متعددة:
- Cairo Regular 400 — 15px — `text-secondary`
- المسافة بين السطور: 1.8
- فقرة كل 3-4 جمل
- مسافة بين الفقرات: `space-4`

---

### بيانات الخدمات — المحتوى الخاص بكل خدمة

---

#### خدمة الأسهم الخليجية والعربية

**فقرة الوصف التفصيلي:**
- العربي: "تُعدّ أسواق الأسهم الخليجية والعربية من أسرع الأسواق نمواً في العالم خلال السنوات الأخيرة، مدعومةً بالإصلاحات الاقتصادية الكبرى ضمن رؤى التنويع الوطنية كرؤية المملكة 2030 ومشاريع الإمارات الاستراتيجية. فريق ثروة كابيتال المتخصص يعيش في قلب هذه الأسواق ويمتلك فهماً عميقاً لتحركاتها وفرصها الاستثمارية."
- الإنجليزي: "Gulf and Arab stock markets are among the fastest-growing markets in the world in recent years, supported by major economic reforms within national diversification visions such as Saudi Vision 2030 and UAE strategic initiatives. Tharwah Capital's specialized team lives at the heart of these markets and possesses a deep understanding of their movements and investment opportunities."

**القطاعات المغطاة:**
عنوان فرعي H4:
- العربي: "القطاعات التي نُغطيها"
- الإنجليزي: "Sectors We Cover"

شبكة 3 أعمدة من البطاقات الصغيرة:
كل بطاقة:
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-lg`
- الـ padding: `space-4`
- إيموجي + النص

| العربي | الإنجليزي | الإيموجي |
|---|---|---|
| البنوك والمصارف | Banking & Finance | 🏦 |
| الطاقة والبتروكيماويات | Energy & Petrochemicals | ⚡ |
| العقارات والإنشاءات | Real Estate & Construction | 🏗️ |
| التكنولوجيا المالية | Financial Technology | 💻 |
| الرعاية الصحية | Healthcare | 🏥 |
| الاتصالات | Telecommunications | 📡 |

**الأسواق المغطاة:**
عنوان فرعي H4:
- العربي: "الأسواق المالية"
- الإنجليزي: "Financial Markets"

شبكة أفقية من Badges:

| السوق العربي | السوق الإنجليزي |
|---|---|
| تداول السعودية | Saudi Tadawul |
| سوق أبوظبي | Abu Dhabi Market |
| بورصة دبي | Dubai Exchange |
| بورصة الكويت | Kuwait Exchange |
| البورصة المصرية | Egyptian Exchange |
| بورصة قطر | Qatar Exchange |
| بورصة البحرين | Bahrain Exchange |

كل Badge:
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-full`
- الـ padding: `space-2` عمودي — `space-4` أفقي
- Cairo SemiBold 600 — 13px — `text-secondary`
- علم الدولة المقابل

---

#### خدمة الأسهم العالمية

**فقرة الوصف التفصيلي:**
- العربي: "الأسواق العالمية تُتيح لك الاستثمار في أكبر وأقوى الشركات في العالم — من عمالقة التكنولوجيا كApple وMicrosoft وNVIDIA، إلى شركات الطاقة المتجددة والرعاية الصحية والمواد الأساسية. فريقنا يستخدم أحدث نماذج الذكاء الاصطناعي لتحليل آلاف الأسهم يومياً واختيار أفضل الفرص لمحفظتك."
- الإنجليزي: "Global markets allow you to invest in the world's largest and strongest companies — from technology giants like Apple, Microsoft, and NVIDIA, to renewable energy, healthcare, and materials companies. Our team uses the latest AI models to analyze thousands of stocks daily and select the best opportunities for your portfolio."

**الأسواق المغطاة:**

| السوق العربي | السوق الإنجليزي |
|---|---|
| وول ستريت — NYSE | Wall Street — NYSE |
| ناسداك | NASDAQ |
| بورصة لندن | London Stock Exchange |
| بورصة طوكيو | Tokyo Stock Exchange |
| بورصة هونغ كونغ | Hong Kong Exchange |
| بورصة فرانكفورت | Frankfurt Exchange |

**القطاعات العالمية:**

| العربي | الإيموجي |
|---|---|
| التكنولوجيا والذكاء الاصطناعي | 💻 |
| الطاقة المتجددة | ♻️ |
| الرعاية الصحية والأدوية | 💊 |
| المال والتأمين | 💰 |
| الاستهلاك والتجزئة | 🛒 |
| الصناعة والنقل | 🏭 |

---

#### خدمة العملات الرقمية

**فقرة الوصف التفصيلي:**
- العربي: "سوق العملات الرقمية هو أسرع الأسواق نمواً في التاريخ المالي. نُقدم وصولاً آمناً ومحترفاً لهذا السوق المتقلب من خلال محافظ منوّعة تجمع بين الأصول الرقمية الراسخة كBitcoin وEthereum والأصول الواعدة ذات الإمكانات العالية، مع إدارة مخاطر متقدمة تحمي رأس مالك في أوقات التقلب الشديد."
- الإنجليزي: "The cryptocurrency market is the fastest-growing market in financial history. We provide safe and professional access to this volatile market through diversified portfolios combining established digital assets like Bitcoin and Ethereum with promising high-potential assets, alongside advanced risk management that protects your capital during periods of extreme volatility."

**الأصول الرقمية المدعومة:**

| الاسم | الرمز | التصنيف العربي | التصنيف الإنجليزي |
|---|---|---|---|
| بيتكوين | BTC | أصل راسخ | Established Asset |
| إيثيريوم | ETH | أصل راسخ | Established Asset |
| سولانا | SOL | نمو عالٍ | High Growth |
| بينانس كوين | BNB | نمو عالٍ | High Growth |
| ريبل | XRP | واعد | Promising |
| كارديانو | ADA | واعد | Promising |

**تقنيات الحماية:**

| العربي | الإنجليزي | الأيقونة |
|---|---|---|
| حفظ Cold Storage بنسبة 95% | 95% Cold Storage Custody | `Lock` |
| تأمين مؤسسي حتى $500,000 | Institutional Insurance up to $500,000 | `Shield` |
| مصادقة ثنائية إلزامية | Mandatory Two-Factor Authentication | `Key` |
| تشفير 256-bit | 256-bit Encryption | `ShieldCheck` |

---

#### خدمة صناديق الاستثمار

**فقرة الوصف التفصيلي:**
- العربي: "صناديق الاستثمار هي الخيار الأمثل للمستثمر الذي يريد تنويعاً فورياً وإدارة احترافية بأدنى تكلفة ممكنة. نُقدم مجموعة متنوعة من الصناديق تُغطي كل مستويات المخاطر والآفاق الزمنية، من الصناديق النقدية شبه الخالية من المخاطر إلى صناديق النمو العدوانية للمستثمر الطموح الباحث عن عوائد استثنائية."
- الإنجليزي: "Investment funds are the optimal choice for the investor who wants immediate diversification and professional management at the lowest possible cost. We offer a diverse range of funds covering all risk levels and time horizons, from near risk-free money market funds to aggressive growth funds for the ambitious investor seeking exceptional returns."

**أنواع الصناديق:**

| النوع العربي | النوع الإنجليزي | مستوى المخاطر | العائد المتوقع |
|---|---|---|---|
| صناديق نقدية | Money Market Funds | منخفض جداً | 4-6% |
| صناديق دخل ثابت | Fixed Income Funds | منخفض | 7-10% |
| صناديق متوازنة | Balanced Funds | متوسط | 10-14% |
| صناديق أسهم | Equity Funds | متوسط — مرتفع | 14-20% |
| صناديق نمو | Growth Funds | مرتفع | 18-28% |
| صناديق إسلامية | Islamic Funds | متوسط | 10-16% |

---

#### خدمة المعادن والذهب

**فقرة الوصف التفصيلي:**
- العربي: "الذهب هو أقدم أداة استثمارية في التاريخ وأكثرها موثوقية. على مدار آلاف السنين أثبت الذهب قدرته على الحفاظ على القوة الشرائية ومقاومة التضخم وتوفير ملاذ آمن في أوقات الأزمات. في ثروة كابيتال نُقدم وصولاً شاملاً لسوق المعادن النفيسة من خلال أدوات استثمارية متنوعة تناسب كل نوع من المستثمرين."
- الإنجليزي: "Gold is the oldest and most reliable investment tool in history. Over thousands of years, gold has proven its ability to preserve purchasing power, resist inflation, and provide a safe haven during times of crisis. At Tharwah Capital, we provide comprehensive access to the precious metals market through diverse investment instruments suitable for every type of investor."

**أدوات الاستثمار في المعادن:**

| الأداة العربية | الأداة الإنجليزية | المزايا العربية | المزايا الإنجليزية |
|---|---|---|---|
| ذهب فيزيائي | Physical Gold | ملكية مباشرة + تخزين آمن | Direct Ownership + Secure Storage |
| ETF معادن | Metal ETFs | سيولة عالية + تكلفة منخفضة | High Liquidity + Low Cost |
| عقود آجلة | Futures Contracts | رافعة مالية + مرونة | Financial Leverage + Flexibility |
| حسابات معادن | Metal Accounts | سهولة التداول | Easy Trading |

**المعادن المتاحة:**

| المعدن العربي | المعدن الإنجليزي | الرمز |
|---|---|---|
| الذهب | Gold | XAU |
| الفضة | Silver | XAG |
| البلاتين | Platinum | XPT |
| البلاديوم | Palladium | XPD |

---

#### خدمة النفط والطاقة

**فقرة الوصف التفصيلي:**
- العربي: "قطاع الطاقة يمر بتحول تاريخي كبير — من الوقود الأحفوري التقليدي إلى مصادر الطاقة المتجددة. هذا التحول يخلق فرصاً استثمارية استثنائية لمن يعرف كيف يقرأ الاتجاهات ويستثمر في المواضع الصحيحة. فريقنا المتخصص يمتلك فهماً عميقاً لديناميكيات سوق النفط والغاز وقطاع الطاقة المتجددة المتسارع النمو."
- الإنجليزي: "The energy sector is undergoing a major historical transformation — from traditional fossil fuels to renewable energy sources. This transformation creates exceptional investment opportunities for those who know how to read trends and invest in the right positions. Our specialized team has a deep understanding of oil and gas market dynamics and the rapidly growing renewable energy sector."

**فرص الاستثمار في الطاقة:**

| الفرصة العربية | الفرصة الإنجليزية | الإيموجي |
|---|---|---|
| عقود نفط WTI | WTI Oil Contracts | 🛢️ |
| عقود برنت الخام | Brent Crude Contracts | ⛽ |
| الغاز الطبيعي | Natural Gas | 🔥 |
| أسهم طاقة شمسية | Solar Energy Equities | ☀️ |
| أسهم طاقة رياح | Wind Energy Equities | 🌊 |
| شركات التكرير | Refinery Companies | 🏭 |

---

### القسم الثاني — ما يشمله البرنامج

**عنوان القسم:**
- أيقونة `CheckSquare` — `gold-deep` — 18px
- العربي: "ما يشمله البرنامج الاستثماري"
- الإنجليزي: "What the Investment Program Includes"
- Cairo Bold 700 — 22px — `text-primary`
- الحد السفلي: 1px solid `border-light`

**شبكة المميزات:**
شبكة عمودان — مييزات متعددة:

كل ميزة:
- الخلفية النهارية: `bg-secondary`
- الخلفية الليلية: `bg-tertiary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-lg`
- الـ padding: `space-4`
- صف أفقي:
  - أيقونة `CheckCircle` — `gold-primary` — 16px
  - النص — Cairo SemiBold 600 — 14px — `text-primary`

**مميزات الخدمات الست:**

أسهم خليجية وعربية:
- العربي: "تحليل يومي معمّق للأسهم الخليجية" / "محافظ مخصصة بالكامل لأهدافك" / "تقارير شهرية مفصلة وشفافة" / "دعم مباشر 24/7 بالعربية" / "مراجعة ربعية مع مستشارك" / "إشعارات فورية لكل معاملة" / "أسهم نمو + أسهم قيمة + REITs عقارية" / "وصول لـ 7 أسواق عربية ورقمية"
- الإنجليزي: "In-depth daily Gulf stock analysis" / "Portfolios fully customized to your goals" / "Detailed and transparent monthly reports" / "24/7 direct Arabic support" / "Quarterly review with your advisor" / "Instant notifications for every transaction" / "Growth stocks + Value stocks + Real Estate REITs" / "Access to 7 Arab and digital markets"

أسهم عالمية:
- العربي: "وصول لـ 15 سوق مالي عالمي" / "تحليل AI للآلاف من الأسهم يومياً" / "تحوط مخاطر العملات الأجنبية" / "تقارير ربع سنوية تفصيلية" / "محفظة متنوعة قطاعياً وجغرافياً" / "أسهم S&P 500 وNASDAQ 100" / "ETF قطاعية متخصصة" / "رسوم تداول تنافسية"
- الإنجليزي: "Access to 15 global financial markets" / "AI analysis of thousands of stocks daily" / "Foreign currency risk hedging" / "Detailed quarterly reports" / "Sectorally and geographically diversified portfolio" / "S&P 500 and NASDAQ 100 stocks" / "Specialized sector ETFs" / "Competitive trading fees"

عملات رقمية:
- العربي: "محفظة متنوعة من أفضل العملات الرقمية" / "حفظ Cold Storage بنسبة 95%" / "تأمين مؤسسي حتى $500,000" / "إدارة مخاطر متقدمة بـ Stop-Loss تلقائي" / "تقارير ضريبية مبسطة" / "دعم DeFi والعملات الواعدة" / "رصد السوق على مدار الساعة" / "تقارير أداء أسبوعية"
- الإنجليزي: "Diversified portfolio of top cryptocurrencies" / "95% Cold Storage custody" / "Institutional insurance up to $500,000" / "Advanced risk management with automatic Stop-Loss" / "Simplified tax reports" / "DeFi and promising coin support" / "Round-the-clock market monitoring" / "Weekly performance reports"

صناديق الاستثمار:
- العربي: "صناديق متوافقة مع الشريعة الإسلامية" / "صناديق دخل ثابت للمستثمر المحافظ" / "صناديق نمو للمستثمر الطموح" / "ETF عالمية بتكاليف منخفضة" / "استرداد أسبوعي مرن لمعظم الصناديق" / "رسوم إدارة شفافة بلا مفاجآت" / "تقارير شهرية عن أداء الصندوق" / "رصد يومي من فريق متخصص"
- الإنجليزي: "Islamic Shariah-compliant funds" / "Fixed-income funds for conservative investors" / "Growth funds for ambitious investors" / "Global ETFs at low costs" / "Flexible weekly redemption for most funds" / "Transparent management fees without surprises" / "Monthly fund performance reports" / "Daily monitoring by specialized team"

معادن وذهب:
- العربي: "ذهب فيزيائي مع تخزين آمن معتمد" / "ETF معادن عالية السيولة" / "عقود آجلة للمستثمر المتقدم" / "تنويع بين 4 معادن نفيسة رئيسية" / "تحوط استراتيجي ضد التضخم" / "شهادات ملكية موثقة" / "إمكانية التسليم المادي" / "تقارير دورية عن أسعار المعادن"
- الإنجليزي: "Physical gold with certified secure storage" / "High-liquidity metal ETFs" / "Futures contracts for advanced investors" / "Diversification across 4 major precious metals" / "Strategic inflation hedging" / "Documented ownership certificates" / "Physical delivery option" / "Periodic precious metal price reports"

نفط وطاقة:
- العربي: "عقود نفط WTI وبرنت والغاز الطبيعي" / "أسهم شركات طاقة متجددة عالمية" / "أدوات تحوط نفطية متقدمة" / "متابعة لقرارات أوبك+ وتأثيراتها" / "تحليل دوري لأسعار الطاقة" / "محفظة تجمع بين النفط والطاقة المتجددة" / "تقارير أسبوعية عن السوق" / "إشعارات فورية لتحركات الأسعار الكبيرة"
- الإنجليزي: "WTI, Brent, and Natural Gas contracts" / "Global renewable energy company equities" / "Advanced oil hedging instruments" / "Monitoring OPEC+ decisions and their impacts" / "Periodic energy price analysis" / "Portfolio combining oil and renewable energy" / "Weekly market reports" / "Instant notifications for major price movements"

---

### القسم الثالث — الأسئلة الشائعة للخدمة

**عنوان القسم:**
- أيقونة `HelpCircle` — `gold-deep` — 18px
- العربي: "أسئلة شائعة عن هذه الخدمة"
- الإنجليزي: "Frequently Asked Questions About This Service"
- Cairo Bold 700 — 22px — `text-primary`
- الحد السفلي: 1px solid `border-light`

**قائمة Accordion:**

كل سؤال:
- شريط رئيسي:
  - الخلفية النهارية: `bg-secondary`
  - الخلفية الليلية: `bg-tertiary`
  - الحدود: 1px solid `border-light`
  - الزوايا: `radius-lg`
  - الـ padding: `space-4` عمودي — `space-5` أفقي
  - أيقونة `TrendingUp` — `gold-primary` — 14px
  - نص السؤال — Cairo Bold 700 — 15px — `text-primary`
  - أيقونة `ChevronDown` — `text-muted` — تدور 180° عند الفتح

- محتوى الإجابة:
  - الحد العلوي: 1px solid `border-light`
  - الـ padding: `space-4` عمودي — `space-5` أفقي
  - نص الإجابة — Cairo Regular 400 — 14px — `text-secondary`
  - المسافة بين السطور: 1.7

- السؤال المفتوح:
  - الحدود الكاملة: `border-gold` صلبة
  - الخلفية: `gold-subtle`

---

**أسئلة وإجابات الخدمات:**

أسهم خليجية:

سؤال 1:
- العربي: "هل تشمل الخدمة أسواق الكويت والبحرين؟"
- الإنجليزي: "Does the service include Kuwait and Bahrain markets?"
- الإجابة العربية: "نعم، نُغطي 7 أسواق خليجية وعربية رئيسية بالكامل: السعودية، الإمارات — أبوظبي ودبي، الكويت، البحرين، قطر، عُمان، ومصر. يمكنك الاستثمار في سوق واحد أو أكثر حسب استراتيجيتك"
- الإجابة الإنجليزية: "Yes, we cover all 7 major Gulf and Arab markets: Saudi Arabia, UAE — Abu Dhabi and Dubai, Kuwait, Bahrain, Qatar, Oman, and Egypt. You can invest in one or more markets according to your strategy"

سؤال 2:
- العربي: "هل يمكنني اختيار الأسهم بنفسي أم الفريق يقرر؟"
- الإنجليزي: "Can I choose the stocks myself or does the team decide?"
- الإجابة العربية: "لديك خياران مرنان: التفويض الكامل حيث يتولى فريقنا كل القرارات الاستثمارية بناءً على أهدافك المتفق عليها، أو الاستشارة التفاعلية حيث تُشارك في قرارات الاختيار مع دعم تحليلي كامل من فريقنا"
- الإجابة الإنجليزية: "You have two flexible options: full delegation where our team handles all investment decisions based on your agreed goals, or interactive consultation where you participate in selection decisions with full analytical support from our team"

عملات رقمية:

سؤال 1:
- العربي: "هل أصولي الرقمية مؤمنة بالكامل؟"
- الإنجليزي: "Are my digital assets fully insured?"
- الإجابة العربية: "نعم، أصولك الرقمية مؤمنة بتأمين مؤسسي معتمد يصل لـ $500,000 للحساب، مع حفظ 95% من الأصول في Cold Storage المنفصل عن الإنترنت، و5% فقط في Hot Wallet للسيولة الفورية"
- الإجابة الإنجليزية: "Yes, your digital assets are insured with certified institutional insurance up to $500,000 per account, with 95% of assets stored in offline Cold Storage and only 5% in Hot Wallet for immediate liquidity"

سؤال 2:
- العربي: "كم يستغرق تحويل أرباحي لحسابي البنكي؟"
- الإنجليزي: "How long does it take to transfer my profits to my bank account?"
- الإجابة العربية: "عادةً بين 24 و 48 ساعة للعملات الرقمية الرئيسية. قد يستغرق التحويل لعملات أقل سيولة ما بين 3 و 5 أيام عمل. نُبلغك فورياً بحالة كل تحويل"
- الإجابة الإنجليزية: "Typically between 24 and 48 hours for major cryptocurrencies. Transfers for less liquid coins may take 3 to 5 business days. We immediately notify you of the status of every transfer"

معادن:

سؤال 1:
- العربي: "هل يمكنني الحصول على ذهب فيزيائي حقيقي في يدي؟"
- الإنجليزي: "Can I physically receive actual gold in my hands?"
- الإجابة العربية: "نعم، خيار التسليم المادي متاح للاستثمارات التي تتجاوز 100 أوقية. نُنسق الشحن الآمن المؤمن لأي دولة خليجية أو يمكنك الاستلام المباشر من مستودعاتنا المعتمدة في دبي"
- الإجابة الإنجليزية: "Yes, the physical delivery option is available for investments exceeding 100 ounces. We coordinate insured secure shipping to any Gulf country, or you can collect directly from our certified warehouses in Dubai"

سؤال 2:
- العربي: "هل المعادن جزء من محفظتي الشاملة أم استثمار منفصل؟"
- الإنجليزي: "Are metals part of my comprehensive portfolio or a separate investment?"
- الإجابة العربية: "الخياران متاحان. ننصح بدمج المعادن كأداة تحوط ضمن محفظتك الشاملة بنسبة 8-15%، لكن يمكن أيضاً الاستثمار فيها بشكل مستقل إذا كنت تريد تحوطاً صريحاً ضد التضخم"
- الإجابة الإنجليزية: "Both options are available. We recommend integrating metals as a hedging tool within your comprehensive portfolio at 8-15%, but you can also invest in them independently if you want explicit inflation protection"

---

### القسم الرابع — خدمات مشابهة قد تناسبك

**عنوان القسم:**
- أيقونة `Layers` — `gold-deep` — 18px
- العربي: "خدمات أخرى قد تناسبك"
- الإنجليزي: "Other Services That May Suit You"
- Cairo Bold 700 — 22px — `text-primary`

**شبكة بطاقات مصغرة:**
شبكة عمودان — 2 بطاقات

كل بطاقة مصغرة:
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- الـ padding: `space-5`
- صف أفقي:
  - مربع الأيقونة الصغير + الإيموجي
  - عنوان الخدمة + وصف مختصر جداً
  - رابط "اعرف المزيد" ذهبي
- عند hover: الحدود `border-gold` + `shadow-gold-sm`

---

## الـ Sidebar — يسار (Sticky)

الـ Sidebar يبقى ظاهراً أثناء التمرير في المحتوى.

---

### البطاقة الأولى — CTA الرئيسي

**الإطار:**
- الخلفية: `gradient-gold`
- الزوايا: `radius-2xl`
- الظل: `shadow-gold-md`
- الـ padding: `space-6`

**العناصر الزخرفية:**
- دائرة ضوئية بيضاء شفافة في الزاوية

**المحتوى:**

العنوان:
- العربي: "ابدأ استثمارك الآن"
- الإنجليزي: "Start Your Investment Now"
- Cairo Black 900 — 20px — أبيض

الوصف:
- العربي: "استشارة مجانية مع خبيرنا المتخصص في هذه الخدمة — بلا أي التزامات"
- الإنجليزي: "Free consultation with our service specialist — with absolutely no obligations"
- Cairo Regular 400 — 13px — أبيض بشفافية 85%

الزر الأساسي:
- الخلفية: `#FFFFFF`
- النص العربي: "احجز استشارة مجانية"
- النص الإنجليزي: "Book Free Consultation"
- Cairo Black 900 — 14px — `gold-deep`
- أيقونة `Calendar`
- عرض كامل
- وجهة: `/contact`
- عند hover: `translateY(-2px)` + ظل يكبر

الزر الثانوي:
- الخلفية: بيضاء بشفافية 15%
- الحدود: 1px solid بيضاء بشفافية 30%
- النص العربي: "تسجيل الدخول لمحفظتي"
- النص الإنجليزي: "Log in to My Portfolio"
- Cairo Bold 700 — 14px — أبيض
- أيقونة `LogIn`
- عرض كامل
- وجهة: `/login`

**قائمة المزايا الصغيرة:**
ثلاثة عناصر عمودية:
- أيقونة `CheckCircle` صغيرة — أبيض — 12px
- النص — Cairo Regular 400 — 12px — أبيض بشفافية 85%

| العربي | الإنجليزي |
|---|---|
| لا رسوم خفية | No Hidden Fees |
| استرداد مرن | Flexible Redemption |
| تقارير شهرية شاملة | Comprehensive Monthly Reports |

---

### البطاقة الثانية — ملخص الخدمة

**الإطار:**
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-2xl`
- الـ padding: `space-6`

**العنوان:**
- أيقونة `Info` — `gold-deep`
- العربي: "ملخص سريع"
- الإنجليزي: "Quick Summary"
- Cairo Bold 700 — 16px — `text-primary`

**قائمة البيانات الموجزة:**
نفس تصميم قائمة بيانات Hero لكن أصغر:
- معدل العائد
- مستوى المخاطر
- الحد الأدنى
- مدة الاستثمار
- السيولة
- التوافق الشرعي

---

### البطاقة الثالثة — حاسبة العائد التقديري

**الإطار:**
- الخلفية النهارية: `bg-secondary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-2xl`
- الـ padding: `space-6`

**العنوان:**
- أيقونة `Calculator` — `gold-deep`
- العربي: "احسب عائدك التقديري"
- الإنجليزي: "Calculate Your Estimated Return"
- Cairo Bold 700 — 16px — `text-primary`

**الحقول:**

حقل مبلغ الاستثمار:
- التسمية العربية: "مبلغ الاستثمار (بالريال)"
- التسمية الإنجليزية: "Investment Amount (SAR)"
- `input number`
- placeholder: "50,000"

حقل المدة:
- التسمية العربية: "مدة الاستثمار"
- التسمية الإنجليزية: "Investment Duration"
- `select`:
  - العربي: 1 سنة / 2 سنة / 3 سنوات / 5 سنوات / 10 سنوات
  - الإنجليزي: 1 Year / 2 Years / 3 Years / 5 Years / 10 Years

**نتيجة الحساب:**

تظهر بشكل ديناميكي بعد إدخال القيم:
- الخلفية: `gold-subtle`
- الحدود: `border-gold`
- الزوايا: `radius-lg`
- الـ padding: `space-4`

صفان:
- العائد المتوقع:
  - التسمية: Cairo Regular 400 — 12px — `text-muted`
  - القيمة: JetBrains Mono Black — 22px — `success`
- إجمالي المحفظة:
  - التسمية: Cairo Regular 400 — 12px — `text-muted`
  - القيمة: JetBrains Mono Black — 22px — `gold-deep`

ملاحظة:
- العربي: "هذه تقديرات بناءً على الأداء التاريخي وليست ضماناً للعائد المستقبلي"
- الإنجليزي: "These are estimates based on historical performance and are not a guarantee of future returns"
- Cairo Regular 400 — 11px — `text-muted`

---

### البطاقة الرابعة — معلومات التواصل السريع

**الإطار:**
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-2xl`
- الـ padding: `space-5`

**المحتوى:**

العنوان:
- أيقونة `HeadphonesIcon` — `gold-deep`
- العربي: "تحدث مع متخصص الآن"
- الإنجليزي: "Talk to a Specialist Now"
- Cairo Bold 700 — 15px — `text-primary`

روابط التواصل:

رابط الهاتف:
- أيقونة `Phone` — `gold-primary`
- النص: "+971 4 123 4567"
- JetBrains Mono — 14px — `text-primary`
- رابط `tel:`

رابط البريد:
- أيقونة `Mail` — `gold-primary`
- النص: "info@tharwahcapital.com"
- Cairo Regular 400 — 13px — `text-primary`
- رابط `mailto:`

زر واتساب:
- الخلفية: `#25D366`
- الزوايا: `radius-md`
- أيقونة واتساب أبيض
- العربي: "واتساب — رد فوري"
- الإنجليزي: "WhatsApp — Instant Reply"
- Cairo Bold 700 — 13px — أبيض
- عرض كامل

ساعات العمل:
- أيقونة `Clock` — `text-muted`
- العربي: "الأحد – الخميس: 9ص – 6م"
- الإنجليزي: "Sun – Thu: 9AM – 6PM"
- Cairo Regular 400 — 12px — `text-muted`

---

## السلوكيات التقنية للصفحة كاملة

| الميزة | التفاصيل |
|---|---|
| **التوجيه الديناميكي** | يقرأ `id` من الرابط ويجلب بيانات الخدمة المقابلة |
| **حالة 404** | صفحة خاصة إذا لم توجد الخدمة مع زر للعودة |
| **Sticky Sidebar** | `position: sticky` — `top: 100px` |
| **حاسبة العائد** | تحسب لحظياً عند تغيير أي قيمة |
| **Accordion** | سؤال واحد مفتوح في كل مرة |
| **CMS** | البيانات تُجلب من الإعدادات مع fallback للبيانات الافتراضية |
| **Loading State** | spinner مركزي أثناء جلب البيانات |
| **SEO** | `schema.org/FinancialProduct` لكل خدمة |
| **الاستجابة** | الـ Sidebar يتحول لقسم أسفل المحتوى على الموبايل والتابلت |
| **شريط التقدم** | يتتبع موضع القراءة في المحتوى |

---

> ✅ انتهت **2.4 صفحة تفاصيل الخدمة**
>
> التالي: **2.5 صفحة الأسواق `/markets`** — هل أكمل؟ 🎯
