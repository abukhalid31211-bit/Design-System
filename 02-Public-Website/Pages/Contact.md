# 2.9 — صفحة التواصل `/contact`

---

## الوصف العام

صفحة التواصل هي نقطة التحول الأهم في رحلة الزائر — اللحظة التي يقرر فيها الانتقال من المتفرج إلى العميل. مصممة لتجعل عملية التواصل سهلة وممتعة وتُزيل كل عائق نفسي أمام الإرسال، مع تقديم خيارات تواصل متعددة لكل نوع من الزوار.

---

## الهيكل العام

```
┌─────────────────────────────────────────┐
│         2.9.1  Hero التواصل            │
├─────────────────────────────────────────┤
│   ┌──────────────────────┬───────────┐  │
│   │  2.9.2  نموذج        │  2.9.3   │  │
│   │  التواصل المتقدم     │  معلومات │  │
│   │                      │  التواصل │  │
│   └──────────────────────┴───────────┘  │
├─────────────────────────────────────────┤
│         2.9.4  خريطة الموقع            │
├─────────────────────────────────────────┤
│         2.9.5  شريط وسائل التواصل      │
└─────────────────────────────────────────┘
```

---

# 2.9.1 — Hero صفحة التواصل

---

## الإطار العام

- الخلفية: `gradient-hero-light` في النهاري — `gradient-hero-dark` في الليلي
- الشبكة الهندسية الخلفية: نفس التصميم
- الـ padding العمودي: `space-28`
- المحتوى متمركز أفقياً

---

## المحتوى

**التسمية:**
- العربي: "نحن هنا لك"
- الإنجليزي: "WE ARE HERE FOR YOU"
- نفس تنسيق التسميات — `gold-deep`

**العنوان H1:**
- العربي: "تحدث مع خبرائنا الماليين المعتمدين"
- الإنجليزي: "Talk to Our Certified Financial Experts"
- Cairo Black 900 — 52px (موبايل: 34px)
- `text-primary`

**فقرة الوصف:**
- العربي: "استشارتك الأولى مجانية تماماً وبلا أي التزامات. سواء كان لديك سؤال بسيط أو تريد البدء فوراً، فريقنا جاهز للإجابة والمساعدة في غضون 24 ساعة"
- الإنجليزي: "Your first consultation is completely free with no obligations whatsoever. Whether you have a simple question or want to start immediately, our team is ready to answer and assist within 24 hours"
- Cairo Regular 400 — 17px — `text-secondary`
- العرض الأقصى: 600px

---

## شريط ضمانات التواصل

أربعة عناصر أفقية مع فواصل:

**الأول:**
- أيقونة `Clock` — `gold-primary` — 18px
- العربي: "رد خلال 24 ساعة مضمون"
- الإنجليزي: "Response Guaranteed Within 24 Hours"
- Cairo SemiBold 600 — 13px — `text-secondary`

**الثاني:**
- أيقونة `Shield` — `gold-primary`
- العربي: "بياناتك محمية وسرية تماماً"
- الإنجليزي: "Your Data is Fully Protected & Confidential"

**الثالث:**
- أيقونة `Star` — `gold-primary`
- العربي: "مستشار معتمد مخصص لك"
- الإنجليزي: "A Certified Advisor Dedicated to You"

**الرابع:**
- أيقونة `CheckCircle` — `gold-primary`
- العربي: "لا التزامات بعد الاستشارة"
- الإنجليزي: "No Obligations After Consultation"

---

## شريط حالة الفريق

بطاقة صغيرة مرتكزة:
- الخلفية: `success-light`
- الحدود: 1px solid `success` شفاف
- الزوايا: `radius-full`
- الـ padding: `space-2` عمودي — `space-5` أفقي
- نقطة خضراء تنبض
- العربي: "فريقنا متاح الآن — الرد المتوسط أقل من ساعتين"
- الإنجليزي: "Our team is available now — Average reply under 2 hours"
- Cairo SemiBold 600 — 13px — `success`

---

# 2.9.2 — نموذج التواصل المتقدم

---

## الإطار العام

- الخلفية: `bg-primary`
- الـ padding العمودي: `space-16`

---

## التخطيط — عمودان

```
┌──────────────────────────────┬──────────────────┐
│   نموذج التواصل (يمين)       │  معلومات التواصل │
│   (60%)                     │  (يسار — 40%)    │
└──────────────────────────────┴──────────────────┘
```

---

## نموذج التواصل

### الإطار
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-2xl`
- الظل: `shadow-md`
- الـ padding: `space-8`

### عنوان النموذج

صف أفقي:
- أيقونة `MessageSquare` داخل مربع `gradient-gold` — `radius-md`
- العنوان العربي: "أرسل لنا رسالتك"
- العنوان الإنجليزي: "Send Us Your Message"
- Cairo Bold 700 — 22px — `text-primary`
- الوصف: العربي: "وسيتواصل معك أحد خبرائنا قريباً" / الإنجليزي: "And one of our experts will contact you soon"
- Cairo Regular 400 — 14px — `text-muted`

---

### تبويبات نوع الطلب

ثلاثة تبويبات أفقية:

| العربي | الإنجليزي | الأيقونة |
|---|---|---|
| استشارة مجانية | Free Consultation | `Calendar` |
| سؤال استفسار | Inquiry | `HelpCircle` |
| شكوى أو اقتراح | Complaint or Suggestion | `MessageCircle` |

تصميم الأزرار:
- نفس تصميم تبويبات صفحة الأسواق
- النشط: `gradient-gold` + أبيض
- الخامل: حدود + `text-secondary`

---

### حقول النموذج

---

#### الصف الأول — الاسم والبريد

**حقل الاسم الكامل:**
- التسمية العربية: "الاسم الكامل *"
- التسمية الإنجليزية: "Full Name *"
- placeholder العربي: "أدخل اسمك الكريم"
- placeholder الإنجليزي: "Enter your full name"
- أيقونة `User` داخل الحقل — `text-muted` — 14px

**حقل البريد الإلكتروني:**
- التسمية العربية: "البريد الإلكتروني *"
- التسمية الإنجليزية: "Email Address *"
- placeholder: "email@example.com"
- أيقونة `Mail` داخل الحقل

**تصميم الحقول:**
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-default`
- الزوايا: `radius-md`
- الـ padding: `space-3` عمودي — `space-4` أفقي — `space-10` أفقي للجانب الآخر (الأيقونة)
- Cairo Regular 400 — 15px — `text-primary`
- عند التركيز: الحدود `border-gold` + ظل `0 0 0 3px gold-subtle`
- عند الخطأ: الحدود `border-error` + رسالة خطأ أسفل الحقل

---

#### الصف الثاني — الهاتف والخدمة

**حقل رقم الهاتف:**
- التسمية العربية: "رقم الهاتف (اختياري)"
- التسمية الإنجليزية: "Phone Number (Optional)"

مكوّن اختيار الدولة:

زر اختيار رمز الدولة:
- علم الدولة + رمز الاتصال + `ChevronDown`
- الخلفية: `bg-tertiary`
- الحدود: 1px solid `border-default`
- الزوايا: `radius-md` على الجانب الأيمن فقط
- عند الضغط: Dropdown قائمة الدول

Dropdown الدول:
- الخلفية: `bg-primary`
- الحدود: `border-light`
- الزوايا: `radius-lg`
- الظل: `shadow-lg`
- الـ max-height: 240px قابل للتمرير
- حقل بحث في الأعلى
- كل دولة: علم + الاسم + رمز الاتصال
- الدولة النشطة: `gold-subtle` + `gold-deep`

الدول المتاحة (25 دولة):

| الدولة العربية | الدولة الإنجليزية | الرمز | العلم |
|---|---|---|---|
| السعودية | Saudi Arabia | +966 | 🇸🇦 |
| الإمارات | UAE | +971 | 🇦🇪 |
| الكويت | Kuwait | +965 | 🇰🇼 |
| قطر | Qatar | +974 | 🇶🇦 |
| البحرين | Bahrain | +973 | 🇧🇭 |
| عُمان | Oman | +968 | 🇴🇲 |
| مصر | Egypt | +20 | 🇪🇬 |
| الأردن | Jordan | +962 | 🇯🇴 |
| لبنان | Lebanon | +961 | 🇱🇧 |
| المغرب | Morocco | +212 | 🇲🇦 |
| تونس | Tunisia | +216 | 🇹🇳 |
| الجزائر | Algeria | +213 | 🇩🇿 |
| العراق | Iraq | +964 | 🇮🇶 |
| السودان | Sudan | +249 | 🇸🇩 |
| اليمن | Yemen | +967 | 🇾🇪 |
| ليبيا | Libya | +218 | 🇱🇾 |
| بريطانيا | United Kingdom | +44 | 🇬🇧 |
| أمريكا | USA | +1 | 🇺🇸 |
| ألمانيا | Germany | +49 | 🇩🇪 |
| فرنسا | France | +33 | 🇫🇷 |
| تركيا | Turkey | +90 | 🇹🇷 |
| باكستان | Pakistan | +92 | 🇵🇰 |
| الهند | India | +91 | 🇮🇳 |
| كندا | Canada | +1 | 🇨🇦 |
| أستراليا | Australia | +61 | 🇦🇺 |

حقل الرقم:
- `input tel`
- placeholder: "5X XXX XXXX"
- الزوايا: `radius-md` على الجانب الأيسر فقط

**حقل الخدمة المطلوبة:**
- التسمية العربية: "الخدمة التي تهمك"
- التسمية الإنجليزية: "Service of Interest"
- `select`:

| العربي | الإنجليزي |
|---|---|
| اختر الخدمة... | Select a service... |
| الأسهم الخليجية والعربية | Gulf & Arab Equities |
| الأسهم العالمية | Global Equities |
| العملات الرقمية | Cryptocurrencies |
| صناديق الاستثمار | Investment Funds |
| المعادن والذهب | Metals & Gold |
| النفط والطاقة | Oil & Energy |
| استشارة عامة | General Consultation |
| لست متأكداً — ساعدني في الاختيار | Not Sure — Help Me Choose |

---

#### الصف الثالث — المبلغ المتوقع

**حقل حجم الاستثمار المتوقع:**
- التسمية العربية: "حجم الاستثمار المتوقع (اختياري)"
- التسمية الإنجليزية: "Expected Investment Size (Optional)"
- `select`:

| العربي | الإنجليزي |
|---|---|
| اختر النطاق... | Select range... |
| أقل من 50,000 ريال | Less than SAR 50,000 |
| 50,000 – 200,000 ريال | SAR 50,000 – 200,000 |
| 200,000 – 500,000 ريال | SAR 200,000 – 500,000 |
| 500,000 – 1,000,000 ريال | SAR 500,000 – 1,000,000 |
| أكثر من 1,000,000 ريال | More than SAR 1,000,000 |
| استثمار مؤسسي | Institutional Investment |

ملاحظة صغيرة أسفل الحقل:
- أيقونة `Lock` — `text-muted` — 11px
- العربي: "هذه المعلومة تساعدنا في تخصيص الاستشارة لك — لن تُشارك مع أي طرف ثالث"
- الإنجليزي: "This information helps us customize the consultation for you — will not be shared with any third party"
- Cairo Regular 400 — 11px — `text-muted`

---

#### حقل وقت التواصل المفضل

- التسمية العربية: "الوقت المفضل للتواصل (اختياري)"
- التسمية الإنجليزية: "Preferred Contact Time (Optional)"

Checkboxes أفقية:

| العربي | الإنجليزي |
|---|---|
| صباحاً 8-12 | Morning 8-12 |
| ظهراً 12-4 | Afternoon 12-4 |
| مساءً 4-8 | Evening 4-8 |
| أي وقت | Anytime |

تصميم كل Checkbox:
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-default`
- الزوايا: `radius-md`
- الـ padding: `space-2` عمودي — `space-4` أفقي
- عند الاختيار: `gold-subtle` + الحدود `border-gold` + `gold-deep`

---

#### حقل الرسالة

- التسمية العربية: "رسالتك لنا *"
- التسمية الإنجليزية: "Your Message to Us *"
- `textarea` — 5 صفوف
- placeholder العربي: "أخبرنا بأهدافك الاستثمارية وأي استفسار يدور في ذهنك — لا يوجد سؤال بسيط أو معقد جداً"
- placeholder الإنجليزي: "Tell us about your investment goals and any inquiry on your mind — no question is too simple or too complex"
- `resize: vertical`
- الحد الأقصى للأحرف: 1000
- عداد الأحرف في الزاوية السفلية: "234/1000" — `text-muted` — 11px

---

### شريط الموافقة على سياسة الخصوصية

صف أفقي:
- Checkbox
- العربي: "أوافق على سياسة الخصوصية وأُقرّ بأن المعلومات المُدخلة صحيحة. أفهم أن هذا النموذج لأغراض الاستشارة فقط ولا يُنشئ أي علاقة تعاقدية"
- الإنجليزي: "I agree to the Privacy Policy and confirm that the information entered is accurate. I understand this form is for consultation purposes only and creates no contractual relationship"
- Cairo Regular 400 — 12px — `text-muted`
- رابط "سياسة الخصوصية" — `gold-deep` يفتح الـ Modal

---

### زر الإرسال

**الحالة العادية:**
- الخلفية: `gradient-gold`
- الظل: `shadow-gold-md`
- الزوايا: `radius-md`
- الـ padding: `space-4` عمودي — `space-8` أفقي
- أيقونة `Send` — أبيض — 18px
- العربي: "إرسال وطلب الاستشارة"
- الإنجليزي: "Send and Request Consultation"
- Cairo Black 900 — 16px — أبيض
- عرض كامل
- عند hover: `translateY(-3px)` + `shadow-gold-lg`

**حالة التحميل:**
- spinner أبيض + العربي: "جارٍ الإرسال..." / الإنجليزي: "Sending..."
- الزر يُعطّل

**حالة الخطأ:**
- بانر أحمر أعلى النموذج:
  - أيقونة `AlertTriangle` — `error`
  - رسالة الخطأ — Cairo SemiBold 600 — 14px — `error`

---

### صفحة النجاح — بعد الإرسال

النموذج يختفي بـ `fade-out` ويحل محله:

**إطار:**
- نفس إطار النموذج
- الـ padding: `space-12`
- المحتوى متمركز

**المحتوى:**

دائرة النجاح:
- `radius-full`
- الخلفية: `gradient-gold`
- الظل: `shadow-gold-md`
- أيقونة `CheckCircle` — أبيض — 36px
- حركة: `scale-in` عند الظهور

العنوان:
- العربي: "تم إرسال رسالتك بنجاح! 🎉"
- الإنجليزي: "Your Message Sent Successfully! 🎉"
- Cairo Black 900 — 28px — `text-primary`

الوصف:
- العربي: "شكراً لك يا [الاسم]! سيتواصل معك أحد مستشارينا المعتمدين على [البريد/الهاتف] في غضون 24 ساعة. أرقام المرجع لطلبك: #TH-2025-XXXXX"
- الإنجليزي: "Thank you [Name]! One of our certified advisors will contact you at [email/phone] within 24 hours. Your request reference number: #TH-2025-XXXXX"
- Cairo Regular 400 — 15px — `text-secondary`

بطاقة المرجع:
- الخلفية: `gold-subtle`
- الحدود: `border-gold`
- الزوايا: `radius-lg`
- رقم المرجع: JetBrains Mono Black — 24px — `gold-deep`

في انتظار الرد:
- العربي: "في انتظار الرد يمكنك:"
- الإنجليزي: "While waiting for a reply you can:"
- قائمة روابط:
  - استكشاف خدماتنا → `/services`
  - قراءة أحدث تحليلاتنا → `/news`
  - الاطلاع على الأسئلة الشائعة → `/faq`

زر إرسال رسالة أخرى:
- الخلفية: `bg-secondary`
- الحدود: `border-gold`
- العربي: "إرسال رسالة أخرى"
- الإنجليزي: "Send Another Message"
- `gold-deep`
- عند الضغط: يُعيد تهيئة النموذج

---

# 2.9.3 — معلومات التواصل

---

## الإطار العام

الـ Sidebar:
- `position: sticky` — `top: 100px`
- يظهر بجانب النموذج

---

## البطاقة الأولى — طرق التواصل السريعة

**الإطار:**
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-2xl`
- الـ padding: `space-6`

**العنوان:**
- أيقونة `Phone` داخل مربع `gradient-gold`
- العربي: "تواصل معنا الآن"
- الإنجليزي: "Contact Us Now"
- Cairo Bold 700 — 18px — `text-primary`

---

### زر واتساب

- الخلفية: `#25D366`
- الظل: `0 4px 16px rgba(37,211,102,0.3)`
- الزوايا: `radius-lg`
- الـ padding: `space-4`
- أيقونة واتساب — أبيض — 22px
- صف عمودي:
  - العربي: "واتساب — رد فوري"
  - الإنجليزي: "WhatsApp — Instant Reply"
  - Cairo Black 900 — 15px — أبيض
  - "الرد خلال 15 دقيقة خلال أوقات العمل" / "Reply within 15 minutes during business hours"
  - Cairo Regular 400 — 11px — أبيض بشفافية 80%
- عرض كامل
- عند hover: `translateY(-2px)` + ظل يكبر

---

### معلومات الاتصال

قائمة عمودية:

**الهاتف:**
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-lg`
- الـ padding: `space-4`
- صف أفقي:
  - مربع أيقونة: `gradient-gold` — `Phone` أبيض — `radius-md`
  - عمود نصي:
    - التسمية العربية: "هاتف" / الإنجليزية: "Phone"
    - Cairo Regular 400 — 11px — `text-muted`
    - الرقم: "+971 4 123 4567"
    - JetBrains Mono Bold — 16px — `text-primary`
    - رابط `tel:`
- عند hover: الحدود `border-gold`

**البريد الإلكتروني:**
- نفس التصميم
- أيقونة `Mail`
- التسمية: "بريد إلكتروني" / "Email"
- القيمة: "info@tharwahcapital.com"
- رابط `mailto:`

**العنوان:**
- أيقونة `MapPin`
- التسمية: "عنواننا" / "Our Address"
- القيمة العربية: "برج المركز المالي، شارع الشيخ زايد، دبي، الإمارات العربية المتحدة"
- القيمة الإنجليزية: "Financial Centre Tower, Sheikh Zayed Road, Dubai, United Arab Emirates"
- Cairo Regular 400 — 13px — `text-primary`
- سطرين

**ساعات العمل:**
- أيقونة `Clock`
- التسمية: "ساعات العمل" / "Business Hours"
- القيمة العربية: "الأحد – الخميس: 8 صباحاً – 8 مساءً\nالجمعة: 8 صباحاً – 12 ظهراً"
- القيمة الإنجليزية: "Sunday – Thursday: 8AM – 8PM\nFriday: 8AM – 12PM"
- Badge: نقطة خضراء تنبض + "مفتوح الآن" / "Open Now" — `success`

**الموقع الإلكتروني:**
- أيقونة `Globe`
- التسمية: "موقعنا" / "Website"
- القيمة: "www.tharwahcapital.com"
- رابط خارجي — `gold-deep`

---

## البطاقة الثانية — الفروع والمكاتب

**الإطار:**
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-2xl`
- الـ padding: `space-6`

**العنوان:**
- أيقونة 🏢
- العربي: "مكاتبنا حول العالم"
- الإنجليزي: "Our Offices Around the World"
- Cairo Bold 700 — 16px — `text-primary`

قائمة المكاتب:

**المكتب الرئيسي — دبي:**
- Badge: "المقر الرئيسي" / "HQ" — `gradient-gold` — أبيض
- العنوان: برج المركز المالي، الطابق 45
- الهاتف: +971 4 123 4567

**مكتب الرياض:**
- العنوان: طريق الملك فهد، حي العليا، الطابق 22
- الهاتف: +966 11 234 5678

**مكتب الكويت:**
- العنوان: برج الكويت التجاري، شارع التحرير
- الهاتف: +965 2234 5678

**مكتب لندن:**
- العنوان: 25 Old Broad Street, Level 15, EC2N 1HQ
- الهاتف: +44 20 7123 4567

**مكتب سنغافورة:**
- العنوان: One Raffles Place, Level 28, Singapore 048616
- الهاتف: +65 6123 4567

تصميم كل مكتب:
- الحد السفلي: 1px solid `border-light`
- الـ padding: `space-3` عمودي
- العلم + اسم المدينة — Cairo Bold 700 — 14px — `text-primary`
- العنوان — Cairo Regular 400 — 12px — `text-muted`
- الهاتف — JetBrains Mono — 12px — `text-secondary`

---

## البطاقة الثالثة — وقت الاستجابة المضمون

**الإطار:**
- الخلفية النهارية: `bg-secondary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-2xl`
- الـ padding: `space-6`

**العنوان:**
- أيقونة ⚡
- العربي: "ضمان الاستجابة السريعة"
- الإنجليزي: "Fast Response Guarantee"
- Cairo Bold 700 — 16px — `text-primary`

**شبكة 2×2 من مؤشرات الأداء:**

الخانة الأولى:
- الرقم: "< 2h" — JetBrains Mono Black — 28px — `gold-deep`
- العربي: "متوسط الرد خلال أوقات العمل"
- الإنجليزي: "Average Reply During Business Hours"
- Cairo Regular 400 — 11px — `text-muted`

الخانة الثانية:
- الرقم: "< 6h"
- العربي: "متوسط الرد خارج أوقات العمل"
- الإنجليزي: "Average Reply Outside Business Hours"

الخانة الثالثة:
- الرقم: "24/7"
- العربي: "واتساب دائماً متاح"
- الإنجليزي: "WhatsApp Always Available"

الخانة الرابعة:
- الرقم: "98.5%"
- العربي: "نسبة حل المشكلات من أول تواصل"
- الإنجليزي: "First Contact Resolution Rate"

**الفواصل:**
- خطوط أفقية وعمودية: 1px solid `border-light`

---

## البطاقة الرابعة — للمستثمرين المؤسسيين

**الإطار:**
- الخلفية: `bg-tertiary` في النهاري / `bg-secondary` في الليلي
- الحدود: 1px solid `border-gold` شفاف
- الزوايا: `radius-2xl`
- الـ padding: `space-6`

**المحتوى:**

أيقونة 🏦 — 36px

العنوان:
- العربي: "مستثمر مؤسسي؟"
- الإنجليزي: "Institutional Investor?"
- Cairo Bold 700 — 16px — `text-primary`

الوصف:
- العربي: "للشركات والصناديق والمؤسسات لدينا فريق متخصص يُقدم حلولاً مخصصة بمتطلبات مختلفة تماماً"
- الإنجليزي: "For companies, funds, and institutions we have a specialized team offering customized solutions with completely different requirements"
- Cairo Regular 400 — 13px — `text-secondary`

البريد المؤسسي:
- "institutional@tharwahcapital.com"
- رابط `mailto:`
- Cairo SemiBold 600 — 14px — `gold-deep`

الهاتف المؤسسي:
- "+971 4 123 4568"
- رابط `tel:`
- JetBrains Mono Bold — 14px — `text-primary`

زر:
- العربي: "تواصل مع فريق المؤسسات"
- الإنجليزي: "Contact Institutional Team"
- الخلفية: `gold-subtle`
- الحدود: `border-gold`
- `gold-deep`
- عرض كامل

---

# 2.9.4 — خريطة الموقع

---

## الوصف العام

قسم يعرض خريطة تفاعلية لموقع المكتب الرئيسي في دبي مع معلومات الوصول.

---

## الإطار العام

- الخلفية: `bg-secondary`
- الحدود العلوية والسفلية: 1px solid `border-light`
- الـ padding العمودي: `space-12`

---

## التخطيط — عمودان

```
┌──────────────────────────────┬──────────────────┐
│   الخريطة (يمين)             │  معلومات الوصول  │
│   (60%)                     │  (يسار — 40%)    │
└──────────────────────────────┴──────────────────┘
```

---

## الجانب الأيمن — الخريطة

**إطار الخريطة:**
- الزوايا: `radius-2xl`
- overflow: hidden
- الحدود: 2px solid `border-gold` شفاف
- الظل: `shadow-md`
- الارتفاع: 400px

**المحتوى:**
- `iframe` Google Maps / OpenStreetMap
- موقع: برج المركز المالي، شارع الشيخ زايد، دبي
- مستوى التكبير: يظهر المنطقة المحيطة بوضوح

**أزرار التحكم:**
- زر "عرض الخريطة الكاملة":
  - يفتح Google Maps في تبويب جديد
  - الخلفية: `bg-primary`
  - الحدود: `border-gold`
  - أيقونة `ExternalLink` — `gold-deep`
- زر "الاتجاهات":
  - يفتح Google Maps Directions
  - `gradient-gold`
  - أيقونة `Navigation` — أبيض

---

## الجانب الأيسر — معلومات الوصول

**عنوان القسم:**
- أيقونة `MapPin` داخل مربع `gradient-gold`
- العربي: "كيف تصل إلينا"
- الإنجليزي: "How to Reach Us"
- Cairo Bold 700 — 20px — `text-primary`

---

### بالسيارة

**الإطار:**
- الخلفية: `bg-primary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-lg`
- الـ padding: `space-4`

**المحتوى:**
- أيقونة 🚗
- العنوان العربي: "بالسيارة"
- العنوان الإنجليزي: "By Car"
- Cairo Bold 700 — 14px — `text-primary`
- الوصف العربي: "ابحث عن 'برج المركز المالي دبي' في Google Maps. مواقف سيارات مجانية للزوار في مبنى B للمدة الأولى من زيارتك"
- الوصف الإنجليزي: "Search for 'Financial Centre Tower Dubai' on Google Maps. Free visitor parking in Building B for the first hour of your visit"
- Cairo Regular 400 — 13px — `text-secondary`

---

### بالمترو

**نفس الإطار:**
- أيقونة 🚇
- العنوان العربي: "بمترو دبي"
- العنوان الإنجليزي: "By Dubai Metro"
- الوصف العربي: "أقرب محطة: محطة Financial Centre — الخط الأحمر. مشياً 3 دقائق من المحطة للمبنى"
- الوصف الإنجليزي: "Nearest station: Financial Centre Station — Red Line. 3-minute walk from the station to the building"

---

### بالتاكسي أو أوبر

- أيقونة 🚕
- العنوان: "تاكسي / أوبر" / "Taxi / Uber"
- الوصف العربي: "قل للسائق: 'برج المركز المالي، شارع الشيخ زايد، مقابل مركز دبي المالي العالمي DIFC'"
- الوصف الإنجليزي: "Tell the driver: 'Financial Centre Tower, Sheikh Zayed Road, opposite Dubai International Financial Centre DIFC'"

---

### معلومات إضافية

**بطاقة المعلومات:**
- الخلفية: `gold-subtle`
- الحدود: `border-gold`
- الزوايا: `radius-lg`
- الـ padding: `space-4`

أيقونة ℹ️ + العربي: "ملاحظة مهمة: يُرجى إبلاغنا مسبقاً بزيارتك لنُضيف اسمك لقائمة الزوار المرحب بهم ولتسهيل دخولك للمبنى" / الإنجليزي: "Important Note: Please notify us in advance of your visit so we can add your name to the welcome visitor list and facilitate your entry to the building"

Cairo Regular 400 — 13px — `gold-deep`

---

# 2.9.5 — شريط وسائل التواصل الاجتماعي

---

## الإطار العام

- الخلفية: `bg-primary`
- الحدود العلوية والسفلية: 1px solid `border-light`
- الـ padding: `space-10` عمودي

---

## التخطيط — متمركز

---

## رأس القسم

**العنوان H3:**
- العربي: "تابعنا على وسائل التواصل الاجتماعي"
- الإنجليزي: "Follow Us on Social Media"
- Cairo Bold 700 — 24px — `text-primary`

**الوصف:**
- العربي: "تحليلات يومية، أخبار السوق، ونصائح استثمارية مباشرة على منصاتك المفضلة"
- الإنجليزي: "Daily analysis, market news, and investment tips directly on your favorite platforms"
- Cairo Regular 400 — 14px — `text-muted`

---

## شبكة بطاقات المنصات — 4 بطاقات

شبكة 4 أعمدة على الديسكتوب — 2 على التابلت — 1 على الموبايل

---

### بطاقة LinkedIn

**الإطار:**
- الخلفية: `#F0F7FF`
- الحدود: 1px solid `#0077B5` شفاف
- الزوايا: `radius-xl`
- الـ padding: `space-6`
- نص مركزي
- عند hover: `translateY(-4px)` + ظل أزرق خفيف

**المحتوى:**

أيقونة LinkedIn:
- مربع `radius-lg`
- الخلفية: `#0077B5`
- الظل: `0 4px 12px rgba(0,119,181,0.3)`
- أيقونة Linkedin — أبيض — 24px

العنوان: "LinkedIn"
الـ handle: "@TharwahCapital"
الوصف: العربي: "تحليلات مالية عميقة ومقالات الخبراء" / الإنجليزي: "In-depth financial analysis and expert articles"
العدد: "+2,800 متابع" / "+2,800 Followers"

الزر:
- الخلفية: `#0077B5`
- العربي: "متابعة"
- الإنجليزي: "Follow"
- أيقونة `ExternalLink`
- أبيض

---

### بطاقة Twitter/X

**الإطار:**
- الخلفية: `#F9FAFB`
- الحدود: 1px solid `#1DA1F2` شفاف

**الأيقونة:**
- الخلفية: `#1DA1F2` / `#000000` للـ X الجديد

العنوان: "Twitter / X"
الـ handle: "@Tharwah_Cap"
الوصف: العربي: "أخبار السوق لحظة بلحظة وتغريدات التحليل" / الإنجليزي: "Moment-by-moment market news and analysis tweets"
العدد: "+5,400 متابع" / "+5,400 Followers"

---

### بطاقة Instagram

**الإطار:**
- الخلفية: تدرج خفيف وردي / بنفسجي

**الأيقونة:**
- الخلفية: تدرج Instagram الرسمي
- أيقونة Instagram — أبيض

العنوان: "Instagram"
الـ handle: "@tharwah.capital"
الوصف: العربي: "إنفوجرافيك مالي ونصائح بصرية ملهمة" / الإنجليزي: "Financial infographics and inspiring visual tips"
العدد: "+3,100 متابع" / "+3,100 Followers"

---

### بطاقة YouTube

**الإطار:**
- الخلفية: `#FFF8F8`
- الحدود: 1px solid `#FF0000` شفاف

**الأيقونة:**
- الخلفية: `#FF0000`
- أيقونة Youtube — أبيض

العنوان: "YouTube"
الـ handle: "Tharwah Capital"
الوصف: العربي: "شروحات استثمارية ومقابلات الخبراء بالفيديو" / الإنجليزي: "Investment explanations and expert interviews in video"
العدد: "+1,800 مشترك" / "+1,800 Subscribers"

---

## السلوكيات التقنية للصفحة كاملة

| الميزة | التفاصيل |
|---|---|
| **التحقق من النموذج** | تحقق فوري لكل حقل عند مغادرته |
| **رسائل الخطأ** | تظهر أسفل كل حقل فور الخطأ وتختفي عند الإصلاح |
| **Auto-save مسودة** | يحفظ في `localStorage` كل 30 ثانية لمنع فقدان البيانات |
| **Dropdown الدول** | يغلق عند الضغط خارجه أو عند اختيار دولة |
| **البحث في الدول** | debounce 200ms — يبحث بالاسم والرمز |
| **رقم المرجع** | يُولَّد ديناميكياً عند الإرسال الناجح |
| **الخريطة** | تُحمَّل عند دخول القسم للشاشة لتحسين الأداء |
| **الـ ARIA** | `role="form"` + `aria-required` + `aria-describedby` على الأخطاء |
| **Sticky الـ Sidebar** | `position: sticky` — `top: 100px` |
| **الاستجابة** | الـ Sidebar ينتقل لأسفل النموذج على التابلت والموبايل |
| **SEO** | `schema.org/ContactPage` + `schema.org/Organization` |
| **حماية Spam** | honeypot field مخفي + rate limiting |
| **ربط API** | يُرسل للـ API ويُخزن في قاعدة البيانات |

---

> ✅ انتهت **2.9 صفحة التواصل**
>
> التالي: **2.10 صفحة تسجيل الدخول `/login`** — هل أكمل؟ 🎯
