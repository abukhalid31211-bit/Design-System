# 4.5 — `Portfolios` المحافظ الاستثمارية

---

## الوصف العام

صفحة إدارة المحافظ الاستثمارية هي الأكثر تعقيداً وثراءً في لوحة التحكم. تُتيح إنشاء محافظ استثمارية كاملة لكل عميل مع إدخال تفصيلي لكل أصولهم وبياناتهم المالية والبنكية والشخصية. نظام الحقول المرئية يُتيح للمشرف التحكم الدقيق فيما يراه العميل في لوحة تحكمه.

---

## الهيكل العام

```
┌─────────────────────────────────────────┐
│   4.5.1  رأس الصفحة والإحصائيات        │
├─────────────────────────────────────────┤
│   4.5.2  وضع القائمة                   │
│   ├── عرض البطاقات                     │
│   └── عرض الجدول                       │
├─────────────────────────────────────────┤
│   4.5.3  وضع الإنشاء/التعديل           │
│   ├── بانر الإشعار                     │
│   ├── قسم البيانات الشخصية             │
│   ├── قسم الوضع المالي                 │
│   ├── قسم الاستثمارات                  │
│   ├── قسم البيانات البنكية             │
│   ├── قسم المستندات                    │
│   └── قسم الملاحظات الداخلية           │
├─────────────────────────────────────────┤
│   4.5.4  ميزات إضافية                  │
│   ├── رسم بياني أداء المحفظة           │
│   ├── مقارنة المحافظ                   │
│   ├── تنبيه انخفاض المحفظة            │
│   ├── نسخ محفظة كقالب                 │
│   └── تقرير PDF للمحفظة               │
└─────────────────────────────────────────┘
```

---

# 4.5.1 — رأس الصفحة والإحصائيات

---

## رأس الصفحة

صف أفقي — `justify-content: space-between`:

**الجانب الأيمن:**
- "المحافظ الاستثمارية" / "Investment Portfolios"
- Cairo Black 900 — 22px — `#1E293B`
- "[عدد المحافظ] محفظة مسجلة" / "[count] Registered Portfolios"
- Cairo Regular 400 — 12px — `#64748B`

**الجانب الأيسر:**

زر التحديث:
- نفس تصميم زر التحديث في صفحة العملاء

أزرار تبديل العرض (في وضع القائمة):
- "بطاقات" / "Cards" + "جدول" / "Table"

زر الحالة المتغير:

في وضع القائمة:
- الخلفية: `linear-gradient(135deg, #0EA5E9, #38BDF8)`
- أيقونة `Plus` + "إنشاء محفظة جديدة" / "Create New Portfolio"
- Cairo Bold 700 — 13px — أبيض

في وضع الإنشاء/التعديل:
- الخلفية: `rgba(14,165,233,0.1)`
- الحدود: `rgba(14,165,233,0.3)`
- "← قائمة المحافظ" / "← Portfolio List"
- Cairo Bold 700 — 13px — `#0EA5E9`

---

## شبكة الإحصائيات

شبكة 4 أعمدة — `gap: 14px`

تصميم مشترك:
- الخلفية: `#F8FAFC`
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-xl`
- الـ padding: 16px
- صف أفقي — `gap: 12px`

**مربع الأيقونة:**
- 40px × 40px — `radius-xl`
- الخلفية: `${color}15`
- الإيموجي: 20px

**العمود النصي:**
- التسمية: Cairo SemiBold 600 — 11px — `#64748B`
- القيمة: JetBrains Mono Black — 26px — لون البطاقة

---

### البطاقة 1 — إجمالي المحافظ

- الإيموجي: 📁
- اللون: `#3B82F6`
- القيمة: عدد المحافظ الكلي

---

### البطاقة 2 — العملاء

- الإيموجي: 👥
- اللون: `#0EA5E9`
- القيمة: عدد العملاء الذين لديهم محافظ

---

### البطاقة 3 — متوسط القيمة

- الإيموجي: 📈
- اللون: `#00D97E`
- القيمة: متوسط قيمة المحافظة إن وُجد أو "—"

---

### البطاقة 4 — أحدث محفظة

- الإيموجي: 🏆
- اللون: `#F59E0B`
- القيمة: اسم أحدث محفظة (أول 10 أحرف) أو "—"

---

# 4.5.2 — وضع القائمة

---

## عرض البطاقات

شبكة 3 أعمدة على الديسكتوب — 2 على التابلت — 1 على الموبايل
`gap: 14px`

---

### تصميم كل بطاقة

**الإطار:**
- الخلفية: `#F8FAFC`
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-xl`
- overflow: hidden
- انتقال: 200ms

**عند hover:**
- `box-shadow: 0 4px 16px rgba(0,0,0,0.08)`

---

**الجزء العلوي:**
الـ padding: 14px 16px
`border-bottom: 1px solid #E2E8F0`
صف أفقي — `justify-content: space-between`

يمين — هوية العميل:
- صف أفقي — `gap: 10px`
- Avatar 36px — `gradient-blue`
- عمود:
  - اسم العميل (من `clients?.name` أو `fullName?.value` أو `name`) — Cairo Bold 700 — 13px — `#1E293B`
  - اسم المحفظة — JetBrains Mono Regular — 10px — `#94A3B8`

يسار — أزرار الإجراء:
- زر `Pencil` — 22px × 22px — `#0EA5E9` — عند الضغط: يفتح وضع التعديل
- زر `Trash2` — 22px × 22px — `#FF4560` — عند الضغط: يفتح Modal الحذف

---

**الجزء السفلي:**
الـ padding: 12px 16px
صف أفقي — `justify-content: space-between`

- العملة: Cairo Regular 400 — 11px — `#64748B`
- تاريخ الإنشاء: `new Date(created_at).toLocaleDateString('ar-SA')` — 11px — `#94A3B8`

---

### حالة لا توجد محافظ

بطاقة واسعة متمركزة:
- الخلفية: `#F8FAFC`
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-xl`
- الـ padding: 40px
- المحتوى متمركز

المحتوى:
- إيموجي 📁 — 40px
- "لا توجد محافظ بعد" / "No Portfolios Yet"
- Cairo Regular 400 — 14px — `#64748B`
- "أنشئ أول محفظة استثمارية للعملاء" / "Create the first investment portfolio for clients"
- Cairo Regular 400 — 13px — `#94A3B8`

---

## عرض الجدول

**الإطار:**
- الخلفية: `#F8FAFC`
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-xl`
- overflow: hidden

**رأس الجدول — 5 أعمدة:**

| العمود | العربي | الإنجليزي |
|---|---|---|
| 1 | اسم المحفظة | Portfolio Name |
| 2 | العميل | Client |
| 3 | العملة | Currency |
| 4 | تاريخ الإنشاء | Creation Date |
| 5 | إجراء | Action |

**صفوف الجدول:**

خلية اسم المحفظة:
- Cairo Bold 700 — 13px — `#1E293B`

خلية العميل:
- `clients?.name` أو "—"
- Cairo Regular 400 — 13px — `#475569`

خلية العملة:
- `currency` أو "—"

خلية التاريخ:
- `toLocaleDateString('ar-SA')`
- Cairo Regular 400 — 12px — `#64748B`

خلية الإجراء:
- زر "تعديل" مع `Pencil` — `#0EA5E9`
- زر "حذف" مع `Trash2` — `#FF4560`

---

## Modal حذف المحفظة

- العرض: 360px
- الزوايا: `radius-2xl`
- الظل: `0 25px 50px rgba(0,0,0,0.2)`
- الـ padding: 28px
- نص مركزي

المحتوى:
- إيموجي 🗑️ — 32px
- "حذف المحفظة" / "Delete Portfolio"
- Cairo Bold 800 — 16px — `#1E293B`
- "هل أنت متأكد؟ لا يمكن التراجع عن هذا الإجراء." / "Are you sure? This action cannot be undone."
- Cairo Regular 400 — 13px — `#64748B`

أزرار:
- "إلغاء" / "Cancel" — `#F8FAFC` + `#E2E8F0`
- "تأكيد الحذف" / "Confirm Delete" — `linear-gradient(135deg, #EF4444, #DC2626)` — أبيض

---

# 4.5.3 — وضع الإنشاء/التعديل

---

## الوصف العام

النموذج الأضخم في لوحة التحكم يحتوي على 6 أقسام Accordion قابلة للطي. كل قسم يحتوي على حقول `FlexField` مع نظام `VisibilityToggle` الذي يُتيح للمشرف التحكم في ما يراه العميل في لوحة تحكمه.

---

## بانر الإشعار

- الخلفية: `linear-gradient(135deg, rgba(255,69,96,0.06), rgba(245,158,11,0.06))`
- الحدود: 1px solid `rgba(245,158,11,0.3)`
- الزوايا: `radius-xl`
- الـ padding: 14px 18px
- صف أفقي — `gap: 12px`

إيموجي ⚠️ — 20px

العنوان: "إشعار — نموذج إنشاء محفظة استثمارية" / "Notice — Investment Portfolio Creation Form"
Cairo Bold 700 — 14px — `#1E293B`

الوصف: "جميع الحقول **اختيارية**. الحقول التي تختار إظهارها ستظهر لاحقاً في لوحة العميل." / "All fields are **optional**. Fields you choose to show will appear in the client's dashboard."
Cairo Regular 400 — 12px — `#475569`
المسافة: 1.8

---

## مكوّن `VisibilityToggle`

يظهر أسفل كل حقل:

صف أفقي:
- "ظهور للعميل:" / "Client Visibility:"
- Cairo SemiBold 600 — 11px — `#94A3B8`

زر "إظهار":
- الخلفية: `rgba(16,185,129,0.12)` إذا مفعّل / `#F1F5F9` إذا خامل
- الحدود: بلا
- الزوايا: `radius-full`
- الـ padding: 4px 12px
- أيقونة `Eye` — 11px
- "إظهار" / "Show"
- Cairo Bold 700 — 11px — `#059669` إذا مفعّل / `#94A3B8` إذا خامل

زر "إخفاء":
- نفس التصميم بالعكس
- أيقونة `EyeOff`
- "إخفاء" / "Hide"
- `#94A3B8` إذا مفعّل

---

## مكوّن `HybridSelect`

قائمة منسدلة مع خيار قيمة مخصصة:

`select` عادي + خيار "قيمة مخصصة..."

عند اختيار "قيمة مخصصة...":
- `input text` يظهر تحت الـ select
- الحدود: 2px solid `#0EA5E9`
- الزوايا: `radius-lg`
- Cairo Regular 400 — 13px — `#0369A1`
- `autoFocus: true`

---

## مكوّن `SectionCard`

**الإطار:**
- الخلفية: `#F8FAFC`
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-xl`

**Header القابل للطي:**
- الـ padding: 14px 18px
- صف أفقي — cursor: pointer — `user-select: none`
- يمين: إيموجي + عنوان القسم
  - إيموجي: 17px
  - Cairo Bold 700 — 14px — `#1E293B`
- يسار: أيقونة `ChevronUp`/`ChevronDown` — 16px — `#64748B`

**المحتوى (عند الفتح):**
- `border-top: 1px solid #E2E8F0`
- الـ padding: 0 18px 18px — padding-top: 16px

---

## مكوّن `SectionNote` — ملاحظة نهاية القسم

يظهر في أسفل كل قسم:
- `border-top: 1px dashed #E2E8F0`
- الـ padding-top: 14px
- الـ margin-top: 16px

label:
- "📝 ملاحظة القسم (تظهر للعميل)" / "📝 Section Note (shown to client)"
- Cairo Bold 700 — 11px — `#F59E0B`
- الـ margin-bottom: 6px

`textarea`:
- نفس تصميم حقول النموذج
- `resize: vertical` — 2 صفوف
- الحدود: `rgba(245,158,11,0.4)`
- الخلفية: `rgba(245,158,11,0.03)`
- placeholder: "أضف ملاحظة تظهر أسفل هذا القسم في لوحة العميل..."

---

## القسم 1 — البيانات الشخصية والأساسية 👤

**الحقول (شبكة 3 أعمدة):**

| المفتاح | التسمية العربية | التسمية الإنجليزية | النوع |
|---|---|---|---|
| clientId | العميل المرتبط * | Linked Client * | HybridSelect بقائمة العملاء |
| portfolioCode | كود المحفظة | Portfolio Code | input — placeholder: PF-007 |
| advisor | المستشار المسؤول | Responsible Advisor | HybridSelect بقائمة المستشارين |
| fullName | الاسم الكامل | Full Name | input — placeholder: كما في الهوية |
| nationality | الجنسية | Nationality | HybridSelect |
| idType | نوع الهوية | ID Type | HybridSelect |
| idNumber | رقم الهوية | ID Number | input monospace |
| idExpiry | تاريخ انتهاء الهوية | ID Expiry Date | input date |
| openDate | تاريخ فتح المحفظة | Portfolio Opening Date | input date |
| phone | الهاتف | Phone | input monospace |
| altPhone | هاتف بديل | Alternative Phone | input monospace |
| email | البريد الإلكتروني | Email | input email |
| address | العنوان | Address | input |
| city | المدينة | City | HybridSelect |
| country | الدولة | Country | HybridSelect |
| riskLevel | مستوى المخاطرة | Risk Level | HybridSelect |
| investmentGoal | هدف الاستثمار | Investment Goal | HybridSelect |
| investmentHorizon | أفق الاستثمار | Investment Horizon | HybridSelect |
| currency | عملة المحفظة | Portfolio Currency | HybridSelect |

**خيارات الجنسية:**
سعودي / إماراتي / كويتي / بحريني / قطري / عماني / مصري / أردني / لبناني / أخرى

**خيارات نوع الهوية:**
هوية وطنية / جواز سفر / إقامة / بطاقة عائلية

**خيارات المدن:**
الرياض / جدة / مكة / المدينة / الدمام / الخبر / تبوك / أبها / حائل / جيزان / أخرى

**خيارات الدول:**
السعودية / الإمارات / الكويت / البحرين / قطر / عُمان / الأردن / مصر / لبنان / أخرى

**خيارات المخاطرة:**
منخفض / منخفض–متوسط / متوسط / متوسط–مرتفع / مرتفع

**خيارات هدف الاستثمار:**
نمو رأس المال / دخل دوري / الحفاظ على الثروة / التقاعد / تعليم الأبناء / أخرى

**خيارات أفق الاستثمار:**
أقل من سنة / 1–3 سنوات / 3–5 سنوات / 5–10 سنوات / أكثر من 10 سنوات

**خيارات العملة:**
USD / SAR / AED / EUR / GBP / KWD / QAR / BHD / OMR

---

## القسم 2 — الوضع المالي والاستثماري 💰

**الحقول (شبكة 3 أعمدة):**

| المفتاح | التسمية العربية | التسمية الإنجليزية |
|---|---|---|
| initialCapital | رأس المال الابتدائي | Initial Capital |
| monthlyAddition | الإضافة الشهرية | Monthly Addition |
| annualIncome | الدخل السنوي التقريبي | Approximate Annual Income |
| netWorth | صافي الثروة المقدّرة | Estimated Net Worth |
| otherInvestments | استثمارات أخرى (قيمة) | Other Investments (Value) |
| monthlyExpenses | المصروفات الشهرية | Monthly Expenses |
| liquidReserve | الاحتياطي السائل (أشهر) | Liquid Reserve (Months) |
| maxLoss | أقصى خسارة مقبولة % | Maximum Acceptable Loss % |
| riskTolerance | تحمّل المخاطر | Risk Tolerance |
| previousExp | خبرة استثمارية سابقة | Previous Investment Experience |
| taxResident | مقيم ضريبي في | Tax Resident In |
| usCitizen | مواطن أمريكي / FATCA | US Citizen / FATCA |

**خيارات تحمّل المخاطر:**
منخفض / متوسط / مرتفع / مرتفع جداً

**خيارات الخبرة السابقة:**
نعم / لا / محدودة / خبير

**خيارات المقيم الضريبي:**
السعودية / الإمارات / الكويت / البحرين / قطر / عُمان / خارج الخليج

**خيارات FATCA:**
لا / نعم / غير منطبق

---

## القسم 3 — الاستثمارات والأصول 📊

---

### شريط تبويبات الاستثمارات

شبكة داخلية — `display: flex` — `flex-wrap: wrap` — `gap: 2px`
الخلفية: `#F1F5F9` — `radius-lg` — الـ padding: 3px

7 تبويبات مع عدادات:

| الإيموجي | العربي | الإنجليزي | المفتاح |
|---|---|---|---|
| 🇸🇦 | أسهم سعودية | Saudi Stocks | sa |
| 🌍 | أسهم خليجية | Gulf Stocks | gulf |
| 🌐 | أسهم عالمية | Global Stocks | global |
| ₿ | رقمية | Crypto | crypto |
| 💱 | فوركس | Forex | forex |
| 💎 | معادن | Metals | metals |
| ⛽ | نفط | Oil | oil |

تصميم كل تبويب:
- الـ padding: 6px 12px
- النشط: الخلفية `#FFFFFF` + `box-shadow: 0 1px 3px rgba(0,0,0,0.1)` + `#0EA5E9` — Cairo Bold 700 — 11px
- الخامل: شفاف + `#64748B` — Cairo Regular 400 — 11px
- العداد: Badge `rgba(14,165,233,0.2)` + `#0EA5E9` — 9px — يظهر عند وجود صفوف

---

### مكوّن `InvestmentTable`

**شريط التحكم:**
- الخلفية: `#F1F5F9`
- الزوايا: `radius-lg`
- الـ padding: 8px 12px
- صف أفقي — `justify-content: space-between`

يمين:
- "اسم القسم" — Cairo Bold 700 — 12px — `#475569`

يسار:
- زر "إظهار القسم" — `C.visBtn(true)`
- زر "إخفاء" — `C.visBtn(false)`

**الجدول (إذا توجد صفوف):**

overflow-x: auto

رأس الجدول:
- أعمدة حسب نوع الأصول
- الخلفية: `#F1F5F9`
- الحد السفلي: `#E2E8F0`
- Cairo Bold 700 — 11px — `#64748B`
- الـ padding: 8px 10px

صفوف البيانات:
- الحد السفلي: `rgba(203,213,225,0.5)`

كل خلية إدخال:
- `HybridSelect` للخلايا ذات القوائم
- `input text` للخلايا النصية
- الـ padding: 6px 8px
- `min-width: 80px`

خلية الحذف:
- زر 28px × 28px — `radius-lg`
- الخلفية: `rgba(255,69,96,0.1)`
- الحدود: `rgba(255,69,96,0.2)`
- أيقونة `Trash2` — 12px — `#FF4560`

**زر إضافة سطر:**
- صف أفقي — `width: fit-content`
- الخلفية: `rgba(14,165,233,0.06)`
- الحدود: 1px dashed `rgba(14,165,233,0.3)`
- الزوايا: `radius-lg`
- الـ padding: 8px 14px
- أيقونة `Plus` — 13px — `#0EA5E9`
- Cairo Regular 400 — 12px — `#0EA5E9`

---

### بيانات كل نوع استثمار

**أسهم سعودية — الأعمدة:**

| المفتاح | التسمية | النوع |
|---|---|---|
| code | الرمز | HybridSelect — قائمة STOCKS_SA_LIST |
| qty | الكمية | input text |
| price | السعر (ر.س) | input text |
| notes | ملاحظة | input text |

الحقل code يعرض: "XXXX - اسم الشركة"

**قائمة STOCKS_SA_LIST — أبرز الأسهم:**

| الرمز | الاسم |
|---|---|
| 2222 | أرامكو السعودية |
| 1120 | بنك الراجحي |
| 2010 | سابك |
| 1180 | الأهلي التجاري |
| 2350 | زين السعودية |
| 8010 | سبكيم |
| 4200 | المملكة القابضة |
| 1211 | معادن |

---

**أسهم خليجية — الأعمدة:**

| المفتاح | التسمية |
|---|---|
| code | الرمز |
| name | اسم الشركة |
| qty | الكمية |
| price | السعر |
| notes | ملاحظة |

---

**أسهم عالمية — الأعمدة:**

| المفتاح | التسمية |
|---|---|
| code | الرمز (Symbol) |
| qty | الأسهم |
| price | السعر ($) |
| notes | ملاحظة |

**قائمة STOCKS_GLOBAL_LIST — أبرز الأسهم:**

| الرمز | الاسم | السوق |
|---|---|---|
| AAPL | Apple | NASDAQ |
| MSFT | Microsoft | NASDAQ |
| NVDA | NVIDIA | NASDAQ |
| GOOGL | Alphabet | NASDAQ |
| AMZN | Amazon | NASDAQ |
| META | Meta | NASDAQ |
| TSLA | Tesla | NASDAQ |
| BRK.B | Berkshire Hathaway | NYSE |
| JPM | JPMorgan | NYSE |
| V | Visa | NYSE |

---

**العملات الرقمية — الأعمدة:**

| المفتاح | التسمية |
|---|---|
| symbol | العملة |
| qty | الكمية |
| avgPrice | متوسط السعر ($) |

**قائمة CRYPTO_LIST:**
Bitcoin (BTC) / Ethereum (ETH) / BNB / Solana (SOL) / Ripple (XRP) / Cardano (ADA) / Polkadot (DOT) / Avalanche (AVAX) / Chainlink (LINK) / Polygon (MATIC)

---

**الفوركس — الأعمدة:**

| المفتاح | التسمية |
|---|---|
| pair | الزوج |
| lots | اللوتات |
| direction | الاتجاه |
| avgPrice | متوسط السعر |

**قائمة FOREX_PAIRS_LIST:**
EUR/USD / GBP/USD / USD/JPY / USD/CHF / AUD/USD / USD/CAD / NZD/USD / EUR/GBP / EUR/JPY / GBP/JPY

**خيارات الاتجاه:** شراء / بيع

---

**المعادن — الأعمدة:**

| المفتاح | التسمية |
|---|---|
| metal | المعدن |
| weight | الوزن/الكمية |
| unit | الوحدة |
| avgPrice | متوسط السعر ($) |

**قائمة METALS_LIST:**
ذهب (Gold) / فضة (Silver) / بلاتين (Platinum) / بلاديوم (Palladium)

**خيارات الوحدة:** أوقية / جرام / كيلو

---

**النفط — الأعمدة:**

| المفتاح | التسمية |
|---|---|
| type | النوع |
| contracts | العقود |
| avgPrice | متوسط السعر ($) |

**قائمة OIL_TYPES_LIST:**
WTI Crude Oil / Brent Crude / Natural Gas / Gasoline / Heating Oil

---

## القسم 4 — البيانات البنكية 🏦

**القسم الأول — الحساب البنكي الرئيسي:**

عنوان فرعي:
- Cairo Bold 700 — 13px — `#1E293B`
- الـ margin-bottom: 12px

**الحقول (شبكة 3 أعمدة):**

| المفتاح | التسمية العربية | التسمية الإنجليزية |
|---|---|---|
| bankName | اسم البنك | Bank Name |
| iban | رقم IBAN | IBAN Number |
| accountName | اسم صاحب الحساب | Account Holder Name |
| branch | الفرع | Branch |
| swiftCode | رمز SWIFT | SWIFT Code |
| transferMethod | طريقة التحويل المفضلة | Preferred Transfer Method |

**قائمة BANKS_SA_LIST — أبرز البنوك:**

| العربي | الإنجليزي |
|---|---|
| بنك الراجحي | Al Rajhi Bank |
| البنك الأهلي التجاري | Saudi National Bank |
| بنك الرياض | Riyad Bank |
| بنك سامبا | Samba Financial Group |
| البنك السعودي الفرنسي | Banque Saudi Fransi |
| بنك الجزيرة | Bank Aljazira |
| بنك البلاد | Bank AlBilad |
| إمارات NBD | Emirates NBD |
| بنك دبي الوطني | Dubai National Bank |

**خيارات طريقة التحويل:**
حوالة بنكية / SWIFT / عبر التطبيق / تحويل فوري / أخرى

---

**القسم الثاني — الحساب البنكي الثانوي:**

حد علوي فاصل:
- 1px solid `#E2E8F0`
- الـ padding-top: 16px

**الحقول (شبكة 3 أعمدة):**

| المفتاح | التسمية العربية |
|---|---|
| secondBankName | اسم البنك الثانوي |
| secondIBAN | IBAN الثانوي |
| secondAccountName | اسم الحساب الثانوي |

---

## القسم 5 — المستندات والوثائق 📎

**شبكة 3 أعمدة من بطاقات المستندات:**

كل بطاقة مستند:

**الإطار:**
- الخلفية: `#FFFFFF`
- الحدود: 1px solid `#E2E8F0` (عادي) / `rgba(0,217,126,0.4)` (تم الرفع)
- الزوايا: `radius-xl`
- الـ padding: 12px 14px

**المحتوى:**
صف أفقي — `justify-content: space-between`:

يمين:
- اسم المستند — Cairo SemiBold 600 — 12px — `#1E293B`
- الحالة: "✅ تم الرفع" أو "لم يُرفع بعد" — Cairo Regular 400 — 10px — `#64748B`

يسار:
- زر التبديل:
  - مكتمل: الخلفية `rgba(0,217,126,0.15)` + الحدود `rgba(0,217,126,0.3)` + أيقونة `Check` — `#00D97E`
  - غير مكتمل: الخلفية `#F1F5F9` + الحدود `#E2E8F0` + أيقونة `Upload` — `#64748B`
  - 30px × 30px — `radius-lg`

**المستندات الستة:**

| المفتاح | التسمية العربية | التسمية الإنجليزية |
|---|---|---|
| idCopy | صورة الهوية / الجواز | ID / Passport Copy |
| addressProof | إثبات العنوان | Address Proof |
| bankStatement | كشف حساب بنكي (3 أشهر) | Bank Statement (3 Months) |
| taxForm | نموذج معلومات ضريبية | Tax Information Form |
| riskForm | نموذج المخاطرة الموقّع | Signed Risk Form |
| contractSigned | عقد إدارة المحفظة | Portfolio Management Contract |

---

**حقول KYC (شبكة 3 أعمدة):**

| المفتاح | التسمية العربية | التسمية الإنجليزية | النوع |
|---|---|---|---|
| kycStatus | حالة KYC | KYC Status | HybridSelect |
| verificationDate | تاريخ التحقق | Verification Date | input date |
| verifiedBy | تم التحقق بواسطة | Verified By | HybridSelect بالمستشارين |

**خيارات KYC:**
مكتمل / جزئي / معلق / مرفوض / قيد المراجعة

---

## القسم 6 — ملاحظات المشرف الداخلية 📝

**الحقول:**

ملاحظات داخلية:
- `FlexField` نوع textarea
- placeholder: "ملاحظات خاصة بالفريق..."

شبكة 2 أعمدة:
- شروط خاصة (textarea)
- تعديل الرسوم (input — placeholder: "مثال: 0.8% بدلاً من 1%")

شبكة 3 أعمدة:
- مستوى الأولوية (HybridSelect: عادي / متوسط / عالٍ / VIP / طارئ)
- تاريخ المتابعة التالية (input date)
- وسوم / Tags (input — placeholder: "VIP, حساس, عميل قديم...")

---

## شريط الحفظ السفلي

يظهر في أسفل النموذج — `position: sticky` — `bottom: 0`:

**الإطار:**
- الخلفية: `#F8FAFC`
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-xl`
- الـ padding: 16px 20px
- صف أفقي — `justify-content: space-between` — `gap: 12px`

**يمين — نص توضيحي:**
- "جميع الحقول اختيارية — فقط الحقول التي اخترت **إظهارها** ستظهر في لوحة العميل."
- Cairo Regular 400 — 12px — `#64748B`

**يسار — الأزرار:**

زر الإلغاء:
- الخلفية: شفافة
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-lg`
- الـ padding: 10px 20px
- "إلغاء" / "Cancel"
- Cairo Regular 400 — 13px — `#64748B`

زر الحفظ:
- الخلفية: `linear-gradient(135deg, #0EA5E9, #38BDF8)`
- الزوايا: `radius-lg`
- الـ padding: 10px 24px
- `display: flex` — `align-items: center` — `gap: 6px`

الحالة الطبيعية:
- أيقونة `Save` — 16px — أبيض
- "💾 حفظ المحفظة" / "💾 Save Portfolio"
- Cairo Bold 700 — 13px — أبيض

حالة التحميل:
- "⏳ جارٍ الحفظ..." — معطّل — opacity 70%

حالة النجاح (2 ثانية):
- أيقونة `Check` — أبيض
- "✓ تم الحفظ!" / "✓ Saved!"
- الخلفية تتحول للأخضر مؤقتاً

---

# 4.5.4 — الميزات الإضافية

---

## رسم بياني أداء المحفظة

يظهر في بطاقة المحفظة عند الضغط على "عرض الأداء":

**الإطار:**
- Modal بعرض 800px
- الخلفية: `#FFFFFF`
- الزوايا: `radius-2xl`

**المحتوى:**
- العنوان: "أداء محفظة [اسم العميل]"
- AreaChart بارتفاع 220px
- بيانات محاكاة تعكس نمو المحفظة منذ تاريخ الإنشاء
- نفس تصميم الرسم البياني في تبويب الأداء بلوحة العميل

---

## مقارنة المحافظ

Modal يُتيح مقارنة محفظتين أو أكثر:

**الاختيار:**
- `select` متعدد الاختيار بأسماء المحافظ

**الجدول المقارن:**

| المحفظة | القيمة | العائد | المخاطر | التنويع |
|---|---|---|---|---|
| PF-001 | $1.28M | +12.4% | متوسط | 5 فئات |
| PF-002 | $0.85M | +8.2% | منخفض | 3 فئات |

---

## تنبيه انخفاض المحفظة

قسم في بطاقة/صفحة ملف العميل:

**إعداد التنبيه:**
- نسبة الانخفاض التي تُطلق التنبيه: `input number` — placeholder: "15"
- قناة التنبيه: البريد / SMS / الموقع
- زر الحفظ

**عرض حالة التنبيه:**
- "تنبيه نشط: عند انخفاض 15% من القمة"
- شريط تقدم يعرض المسافة للمستوى المحدد

---

## نسخ محفظة كقالب

زر في أدوات بطاقة المحفظة:
- أيقونة `Copy` + "نسخ كقالب" / "Copy as Template"

Modal:
- اختيار العميل الجديد من `select`
- تعديل الكود
- الخيارات: "نسخ كل البيانات" / "نسخ الاستثمارات فقط" / "نسخ البيانات الشخصية فقط"
- زر "إنشاء من القالب" / "Create from Template"

---

## تقرير PDF للمحفظة

زر في أدوات بطاقة/صفحة المحفظة:
- أيقونة `FileDown` + "تقرير PDF" / "PDF Report"

يُولَّد تقرير PDF يحتوي:
- معلومات العميل
- توزيع الأصول
- قائمة الاستثمارات
- البيانات البنكية المُخفاة جزئياً
- توقيع المستشار

---

## Toast الإشعارات

يظهر في أسفل يمين الشاشة:
- الـ padding: 12px 20px
- الزوايا: `radius-xl`
- الظل: `0 8px 30px rgba(0,0,0,0.2)`
- الخلفية:
  - نجاح: `#00D97E`
  - خطأ: `#FF4560`
- النص: Cairo Bold 700 — 13px — أبيض
- يختفي بعد 3 ثوان

---

## السلوكيات التقنية للصفحة كاملة

| الميزة | التفاصيل |
|---|---|
| **التحميل** | `getPortfolios()` + `getClients({limit:500})` بالتوازي |
| **التعديل** | يملأ كل حقول النموذج من `portfolio_data` |
| **الحفظ** | يجمع الـ 6 أقسام في كائن `portfolio_data` واحد |
| **الـ FlexField** | كل حقل له `value` + `visible` في `FS` |
| **الـ HybridSelect** | يكتشف تلقائياً إذا كانت القيمة مخصصة |
| **الـ InvestmentTable** | يعمل بشكل مستقل لكل نوع أصول |
| **VisibilityToggle** | يُغير `visible` فقط دون المساس بـ `value` |
| **SectionNote** | تُخزن في `sectionNotes` كائن منفصل |
| **Accordion** | حالة الفتح تُحفظ في `openSections` state |
| **الـ Toast** | يظهر 3 ثوان ثم يختفي تلقائياً |
| **حذف المحفظة** | Modal تأكيد + `deletePortfolio()` |
| **تقرير PDF** | يُرسل للـ API ويُنزَّل |
| **نسخ القالب** | يُنشئ محفظة جديدة ببيانات المحفظة المصدر |
| **الـ ARIA** | `role="form"` + `aria-expanded` على الـ Accordions |

---

> ✅ انتهى **4.5 Portfolios المحافظ الاستثمارية**
>
> التالي: **4.6 Transactions + 4.7 Messages** — هل أكمل؟ 🎯
