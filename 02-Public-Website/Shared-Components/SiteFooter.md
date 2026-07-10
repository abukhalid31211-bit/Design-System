# 1.2 — SiteFooter التذييل

---

## الوصف العام

تذييل شامل يمتد بعرض الصفحة الكامل، مقسم إلى خمس مناطق متدرجة من الأعلى للأسفل. مصمم ليكون المحطة النهائية الغنية بالمعلومات والروابط والدعوة للتسجيل، مع الحفاظ على الأناقة والتنظيم البصري.

---

## الهيكل العام

┌─────────────────────────────────────────┐
│      شريط الإعلانات العاجلة             │
├─────────────────────────────────────────┤
│         قسم CTA الرئيسي                │
├─────────────────────────────────────────┤
│      شبكة المعلومات — 4 أعمدة          │
├─────────────────────────────────────────┤
│      شريط النشرة البريدية               │
├─────────────────────────────────────────┤
│      شريط الحقوق والروابط القانونية     │
└─────────────────────────────────────────┘
---

## 1. شريط الإعلانات العاجلة

يظهر في أعلى الفوتر تماماً عند وجود إعلان مهم مُدخل من لوحة التحكم.

### التصميم
- الخلفية: gradient-gold
- الارتفاع: ثابت يتمدد حسب المحتوى
- الـ padding: space-3 عمودي، space-5 أفقي

### المحتوى — صف أفقي
المنتصف:
- أيقونة 📢 صغيرة
- نص الإعلان — Cairo SemiBold 600 — 14px — أبيض
- رابط "اعرف المزيد ←" بجانبه — Cairo Bold 700 — 14px — أبيض — خط سفلي

الطرف الآخر:
- زر إغلاق X — أيقونة صغيرة — أبيض بشفافية 80%
- عند hover: opacity 100%

### السلوك
- يختفي بـ slide-up — 300ms عند الإغلاق
- لا يعود للظهور في نفس الجلسة — يُحفظ في sessionStorage
- إذا لم يوجد إعلان نشط لا يأخذ أي مساحة

---

## 2. قسم CTA الرئيسي

بطاقة واسعة بتدرج ذهبي كامل تمتد بعرض الصفحة.

### العناصر الزخرفية في الخلفية
- دائرة ضوئية كبيرة في الزاوية العلوية اليمنى — أبيض بشفافية 8%
- دائرة ضوئية متوسطة في الزاوية السفلية اليسرى — أبيض بشفافية 5%
- خطوط هندسية متقاطعة خفيفة جداً — أبيض بشفافية 4%

### المحتوى — متمركز أفقياً وعمودياً

التسمية العلوية:
- النص العربي: "ابدأ اليوم"
- النص الإنجليزي: "GET STARTED"
- Cairo Black 900 — 11px — حروف كبيرة — تباعد 0.3em — أبيض بشفافية 85%

العنوان الرئيسي:
- النص العربي: "استثمارك يستحق أفضل رعاية"
- النص الإنجليزي: "Your Investments Deserve the Best Care"
- Cairo Black 900 — 48px (تابلت: 36px، موبايل: 28px)
- أبيض

فقرة الوصف:
- النص العربي: "احجز استشارتك المجانية مع أحد خبرائنا الماليين المعتمدين واكتشف كيف يمكننا مضاعفة ثروتك بأمان واحترافية"
- النص الإنجليزي: "Book your free consultation with one of our certified financial experts and discover how we can grow your wealth safely and professionally"
- Cairo Regular 400 — 18px — أبيض بشفافية 85%
- عرض أقصى: 600px

الأزرار:

زر رئيسي:
- الخلفية: #FFFFFF
- النص العربي: "احجز استشارة مجانية"
- النص الإنجليزي: "Book Free Consultation"
- الخط: Cairo Bold 700 — 15px — gold-deep
- أيقونة Mail — gold-deep
- الزوايا: radius-md
- الظل: 0 8px 24px rgba(0,0,0,0.15)
- عند hover: translateY(-3px) + ظل يكبر

زر ثانوي:
- الخلفية: شفافة
- الحدود: 2px solid أبيض بشفافية 50%
- النص العربي: "تواصل عبر واتساب"
- النص الإنجليزي: "Chat on WhatsApp"
- Cairo Bold 700 — 15px — أبيض
- أيقونة واتساب
- عند hover: خلفية أبيض بشفافية 12%

شريط الثقة أسفل الأزرار:
أربعة عناصر أفقية مع flex-wrap:
- أيقونة CheckCircle2 صغيرة + النص
- العناصر:
  - "استشارة مجانية بلا التزام"
  - "فريق معتمد دولياً"
  - "أصول مُدارة تتجاوز $2 مليار"
  - "رد خلال 24 ساعة"
- Cairo Regular 400 — 13px — أبيض بشفافية 80%

---

## 3. شبكة المعلومات الرئيسية

### الإطار العام
- الخلفية النهارية: bg-secondary (#FFFBF0)
- الخلفية الليلية: bg-secondary (#13132A)
- الحد العلوي: border-gold شفاف
- الـ padding العمودي: space-20

### شبكة 4 أعمدة

---

### العمود الأول — هوية الشركة

اللوغو:
- نفس لوغو الهيدر تماماً

فقرة التعريف:
- النص العربي: "ثروة كابيتال شركة استثمارية رائدة متخصصة في إدارة الثروات وتنويع المحافظ الاستثمارية في الأسواق العربية والعالمية. نخدم عملاءنا بخبرة تمتد لأكثر من خمسة عشر عاماً"
- النص الإنجليزي: "Tharwah Capital is a leading investment firm specializing in wealth management and portfolio diversification across Arab and global markets, serving clients with over fifteen years of expertise"
- Cairo Regular 400 — 14px — text-secondary
- الـ margin-top: space-4

شارات الثقة:
بطاقتان صغيرتان جنباً لجنب:

بطاقة أولى:
- الخلفية: gold-subtle
- الحدود: 1px solid border-gold
- الزوايا: radius-sm
- أيقونة Shield صغيرة — gold-deep
- النص: "مرخص رسمياً"
- Cairo Bold 700 — 11px — gold-deep

بطاقة ثانية:
- نفس التصميم
- أيقونة Award
- النص: "ISO 27001"

أيقونات التواصل الاجتماعي:
أربعة أزرار أيقونة مربعة:

| المنصة | الأيقونة |
|---|---|
| LinkedIn | Linkedin |
| Twitter/X | Twitter |
| Instagram | Instagram |
| YouTube | Youtube |

تصميم كل زر:
- المربع: 40px × 40px
- الزوايا: radius-md
- الخلفية: bg-tertiary
- الحدود: 1px solid border-default
- الأيقونة: text-secondary
- عند hover: الحدود border-gold + الأيقونة gold-deep + translateY(-2px)
- يفتح في تبويب جديد مع noopener noreferrer

---

### العمود الثاني — روابط الشركة

العنوان:
- النص العربي: "الشركة"
- النص الإنجليزي: "Company"
- Cairo Black 900 — 11px — حروف كبيرة — تباعد 0.2em — gold-deep
- حد سفلي: 1px solid border-gold شفاف
- الـ padding-bottom: space-3

قائمة الروابط:

| العربي | الإنجليزي | الوجهة |
|---|---|---|
| من نحن | About Us | /about |
| خدماتنا | Our Services | /services |
| الأسواق | Markets | /markets |
| الأخبار والتحليلات | News & Analysis | /news |
| الأسئلة الشائعة | FAQ | /faq |
| تواصل معنا | Contact Us | /contact |
| المدونة الاستثمارية | Investment Blog | /blog |
| الشراكات المؤسسية | Partnerships | /partnerships |

تصميم كل رابط:
- Cairo Regular 400 — 14px — text-secondary
- الـ padding: 6px 0
- عند hover: gold-deep + يتحرك 6px للداخل — 150ms ease-out

---

### العمود الثالث — خدماتنا

العنوان:
- النص العربي: "خدماتنا"
- النص الإنجليزي: "Our Services"
- نفس تنسيق عنوان العمود الثاني

قائمة الروابط:

| العربي | الإنجليزي | الوجهة |
|---|---|---|
| الأسهم الخليجية والعربية | Gulf & Arab Equities | /service/gulf-stocks |
| الأسهم العالمية | Global Equities | /service/global-stocks |
| العملات الرقمية | Cryptocurrencies | /service/crypto |
| صناديق الاستثمار | Investment Funds | /service/funds |
| المعادن والذهب | Metals & Gold | /service/metals |
| النفط والطاقة | Oil & Energy | /service/energy |

نفس تصميم روابط العمود الثاني.

بطاقة المستثمر المؤسسي:
تظهر في أسفل العمود:
- الخلفية: gold-subtle
- الحدود: 1px solid border-gold
- الزوايا: radius-lg
- الـ padding: space-4
- النص العربي: "هل أنت مستثمر مؤسسي؟"
- النص الإنجليزي: "Are you an institutional investor?"
- Cairo SemiBold 600 — 13px — text-primary
- رابط: "تواصل مع فريق المؤسسات ←"
- Cairo Bold 700 — 13px — gold-deep
- عند hover: يتحرك 4px للأمام

---

### العمود الرابع — التواصل

العنوان:
- النص العربي: "تواصل معنا"
- النص الإنجليزي: "Get in Touch"
- نفس التنسيق

قائمة معلومات التواصل:
كل عنصر في صف أفقي مع gap: space-3:

العنوان:
- أيقونة MapPin — gold-primary
- التسمية: "العنوان" — Cairo Bold 700 — 11px — text-muted
- القيمة: "برج المركز المالي، شارع الشيخ زايد، دبي، الإمارات العربية المتحدة" — Cairo Regular 400 — 13px — text-secondary

الهاتف:
- أيقونة Phone — gold-primary
- التسمية: "هاتف" — نفس التنسيق
- القيمة: "+971 4 123 4567" — رابط tel: — JetBrains Mono — 14px — text-primary
- عند hover: gold-deep

البريد:
- أيقونة Mail — gold-primary
- التسمية: "البريد الإلكتروني"
- القيمة: "info@tharwahcapital.com" — رابط mailto: — 13px — text-primary
- عند hover: gold-deep

ساعات العمل:
- أيقونة Clock — gold-primary
- التسمية: "ساعات العمل"
- القيمة: "الأحد – الخميس: 9 صباحاً – 6 مساءً / الجمعة: 9 صباحاً – 12 ظهراً" — 13px — text-secondary

الموقع الإلكتروني:
- أيقونة Globe — gold-primary
- التسمية: "الموقع"
- القيمة: "www.tharwahcapital.com" — رابط خارجي — 13px — gold-deep

بطاقة الاستجابة السريعة:
تظهر أسفل القائمة:
- الخلفية: gold-subtle
- الحدود: 1px solid border-gold
- الزوايا: radius-lg
- الـ padding: space-4
- السطر الأول: ⚡ "نرد على جميع الاستفسارات خلال 24 ساعة" — Cairo SemiBold 600 — 13px — text-primary
- السطر الثاني: زر واتساب صغير
  - الخلفية: #25D366 (أخضر واتساب)
  - أيقونة واتساب أبيض صغيرة
  - النص: "تحدث معنا الآن" — أبيض — 12px
  - الزوايا: radius-sm
  - يفتح في تبويب جديد

---

## 4. شريط النشرة البريدية

### الإطار العام
- الخلفية النهارية: bg-tertiary (#FFF8E1)
- الخلفية الليلية: bg-tertiary (#1A1A3A)
- الحدود العلوية والسفلية: 1px solid border-gold شفاف
- الـ padding: space-12 عمودي

### التخطيط — عمودان متساويان

العمود الأيمن:
- أيقونة ✉️ داخل دائرة خلفيتها gold-subtle
- العنوان العربي: "اشترك في نشرتنا الأسبوعية"
- العنوان الإنجليزي: "Subscribe to Our Weekly Newsletter"
- Cairo Bold 700 — 22px — text-primary
- الوصف العربي: "تحليلات مالية معمّقة، أخبار الأسواق، وفرص استثمارية مختارة — مباشرةً إلى بريدك كل أسبوع"
- الوصف الإنجليزي: "In-depth financial analysis, market news, and curated investment opportunities — delivered to your inbox every week"
- Cairo Regular 400 — 14px — text-secondary

العمود الأيسر:

حقل البريد + زر في صف واحد:
- حقل البريد:
  - الخلفية: bg-primary
  - الحدود: 1px solid border-default
  - الزوايا: radius-md على اليمين فقط
  - الـ placeholder العربي: "أدخل بريدك الإلكتروني"
  - الـ placeholder الإنجليزي: "Enter your email address"
  - Cairo Regular 400 — 14px
  - عند التركيز: الحدود border-gold
- زر الاشتراك:
  - الخلفية: gradient-gold
  - النص العربي: "اشتراك"
  - النص الإنجليزي: "Subscribe"
  - Cairo Bold 700 — 14px — أبيض
  - الزوايا: radius-md على اليسار فقط

حالات الإرسال:

التحميل:
- الزر يتحول لـ spinner
- الحقل يُعطّل

النجاح:
- الحقل والزر يختفيان بـ fade-out
- رسالة تحل محلهما بـ fade-in:
  - أيقونة CheckCircle — success
  - العربي: "تم الاشتراك بنجاح! سنتواصل معك قريباً"
  - الإنجليزي: "Successfully subscribed! We'll be in touch soon"

الخطأ:
- رسالة تحت الحقل — error-text — 12px

نص الخصوصية:
- العربي: "لن نرسل spam أبداً. يمكن إلغاء الاشتراك في أي وقت"
- الإنجليزي: "We never send spam. Unsubscribe anytime"
- Cairo Regular 400 — 12px — text-muted
- أيقونة Shield صغيرة بجانبه — text-muted

---

## 5. شريط الحقوق السفلي

### الإطار العام
- الخلفية النهارية: bg-secondary (#FFFBF0)
- الخلفية الليلية: bg-primary (#0D0D1A)
- الحد العلوي: 1px solid border-light
- الـ padding: space-5 عمودي

### التخطيط — 3 مناطق أفقية

المنطقة اليمنى — حقوق النشر:
- النص العربي: "© 2024 ثروة كابيتال. جميع الحقوق محفوظة"
- النص الإنجليزي: "© 2024 Tharwah Capital. All Rights Reserved"
- السنة تُحسب ديناميكياً: new Date().getFullYear()
- Cairo Regular 400 — 13px — text-muted

المنطقة الوسطى — وسائل الدفع:
صف أفقي من أيقونات الدفع المقبولة:
- Visa
- Mastercard
- Mada
- Apple Pay
- STC Pay

كل أيقونة:
- خلفية bg-tertiary
- الحدود: 1px solid border-light
- الزوايا: radius-sm
- الـ padding: 4px 8px
- لون رمادي محايد
- عند hover: تظهر بألوانها الأصلية — 200ms

المنطقة اليسرى — الروابط القانونية:
ثلاثة روابط نصية:

| العربي | الإنجليزي | السلوك |
|---|---|---|
| سياسة الخصوصية | Privacy Policy | يفتح Modal |
| الشروط والأحكام | Terms & Conditions | رابط داخلي |
| الإفصاحات | Disclosures | رابط داخلي |

تصميم كل رابط:
- Cairo Regular 400 — 13px — text-muted
- فاصل عمودي خفيف بين الروابط
- عند hover: gold-deep — 150ms

---

## 6. Modal سياسة الخصوصية

### الخلفية
- bg-overlay مع blur 8px
- تفتح بـ fade-in — 200ms

### البطاقة
- الخلفية النهارية: bg-primary
- الخلفية الليلية: bg-elevated
- الزوايا: radius-2xl
- الظل: shadow-2xl
- العرض الأقصى: 680px
- الارتفاع الأقصى: 85vh
- تفتح بـ scale-in + fade-up — 300ms

### Header النافذة
- الخلفية: bg-secondary
- الحد السفلي: 1px solid border-light
- الـ padding: space-5 space-6

يسار:
- مربع ذهبي صغير: أيقونة Shield أبيض — gradient-gold
- العنوان العربي: "سياسة الخصوصية"
- العنوان الإنجليزي: "Privacy Policy"
- Cairo Bold 700 — 18px — text-primary

يمين:
- زر X دائري — bg-tertiary
- عند hover: خلفية error-light + أيقونة error

### محتوى النافذة
- الـ padding: space-6 space-8
- قابل للتمرير عمودياً
- النص بتنسيق واضح مع عناوين فرعية H4
- فقرات منظمة مع مسافة كافية
- إذا لم يوجد نص:
  - أيقونة Shield كبيرة — text-muted
  - العربي: "سيتم إضافة سياسة الخصوصية قريباً"
  - الإنجليزي: "Privacy policy will be added soon"

### Footer النافذة
- الحد العلوي: 1px solid border-light
- الـ padding: space-4 space-6

يمين:
- أيقونة Calendar — text-muted
- النص العربي: "آخر تحديث: يناير 2024"
- النص الإنجليزي: "Last updated: January 2024"
- Cairo Regular 400 — 12px — text-muted

يسار:
- زر "إغلاق"
- الخلفية: gradient-gold
- الظل: shadow-gold-sm
- Cairo Bold 700 — 14px — أبيض
- عند hover: translateY(-2px) + shadow-gold-md

### السلوكيات
- Escape يغلق النافذة
- الضغط على الـ overlay يغلقها
- يمنع تمرير الصفحة خلفها overflow: hidden على الـ body

---

## 7. السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| Modal الخصوصية | تُجلب من getPrivacyPolicy() مع fallback نص افتراضي |
| النشرة البريدية | تحقق من regex البريد قبل الإرسال |
| السنة الحالية | new Date().getFullYear() ديناميكياً |
| روابط خارجية | target="_blank" + rel="noopener noreferrer" |
| الإعلان العاجل | يُحفظ إغلاقه في sessionStorage بمفتاح يتضمن الـ id |
| وضع الطباعة | @media print يُخفي الأزرار ويُبسط التخطيط |
| اتجاه اللغة | الروابط والنصوص وعلامات الأسهم تعكس حسب اللغة |
| الـ ARIA | role="dialog" و aria-modal="true" على الـ Modal |

---

> ✅ انتهى 1.2 SiteFooter
>
> التالي: 1.3 BackToTop + 1.4 WhatsappButton + 1.5 CookieBanner — هل أكمل؟ 🎯
