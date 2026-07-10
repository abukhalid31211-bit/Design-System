# 2.10 — صفحة تسجيل الدخول `/login`

---

## الوصف العام

صفحة تسجيل دخول مصممة لتكون بوابة آمنة وأنيقة لعملاء ثروة كابيتال للوصول للوحة تحكمهم. تجمع بين الأمان الحقيقي والتجربة البصرية الاحترافية لتُعزز ثقة العميل بالمنصة في كل مرة يدخل فيها.

---

## الهيكل العام

```
┌─────────────────────────────────────────┐
│   2.10.1  خلفية وزخرفة الصفحة          │
├─────────────────────────────────────────┤
│   2.10.2  بطاقة تسجيل الدخول           │
│   ┌─────────────────────────────────┐   │
│   │   رأس البطاقة                   │   │
│   │   النموذج                       │   │
│   │   شريط الأمان                   │   │
│   └─────────────────────────────────┘   │
├─────────────────────────────────────────┤
│   2.10.3  روابط ونصوص إضافية           │
└─────────────────────────────────────────┘
```

---

# 2.10.1 — خلفية وزخرفة الصفحة

---

## الإطار العام

الصفحة كاملة:
- `min-height: 100vh`
- `display: flex`
- `align-items: center`
- `justify-content: center`
- الـ padding: `space-5` أفقي

---

## المظهر النهاري

**الخلفية الأساسية:**
- تدرج لطيف: from `#FFFBF0` → to `#FFF8E1`
- اتجاه: 160°

**الشبكة الهندسية:**
- خطوط متقاطعة شفافة جداً
- لون الخطوط: `border-gold` بشفافية 5%
- المسافة بين الخطوط: 40px

**الكرات الضوئية الزخرفية:**

الكرة الأولى:
- الموضع: أعلى اليمين
- التدرج الدائري: `gold-primary` بشفافية 12% → شفاف
- blur: 80px
- حركة: `float` بطيئة جداً

الكرة الثانية:
- الموضع: أسفل اليسار
- التدرج: `gold-deep` بشفافية 8% → شفاف
- blur: 60px
- حركة: `float` بتأخير 2s

---

## المظهر الليلي

**الخلفية:**
- تدرج: from `#0D0D1A` → to `#13132A`

**الكرات الضوئية:**
- نفس الموضع مع شفافية أقل قليلاً

---

# 2.10.2 — بطاقة تسجيل الدخول

---

## الإطار العام

- العرض: 460px
- العرض الأقصى على الموبايل: 94vw
- الخلفية النهارية: `#FFFFFF`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-2xl`
- الظل: `shadow-xl`
- overflow: hidden
- position: relative

**الخط الذهبي العلوي:**
- ارتفاع: 3px
- الخلفية: `gradient-gold`
- يمتد بعرض البطاقة كاملاً

**حركة الظهور:**
- `fade-up` + `scale-in`
- مدة: 400ms `ease-spring`

**حركة الاهتزاز عند الخطأ:**
- `adminShake` — translateX متذبذب
- مدة: 500ms
- يُشغَّل كل مرة تفشل فيها محاولة الدخول

---

## رأس البطاقة

الـ padding: `space-8` أفقي — `space-8` علوي — `space-4` سفلي

---

### اللوغو

متمركز:

المربع الذهبي:
- `radius-xl`
- الخلفية: `gradient-gold`
- الظل: `shadow-gold-sm`
- حرف "ر" — Cairo Black 900 — 26px — أبيض
- حجم المربع: 60px × 60px

حركة الظهور:
- `scale-in` + `fade-in`
- مدة: 300ms
- تأخير: 100ms

---

### النصوص

متمركزة تحت اللوغو:

العنوان:
- العربي: "بوابة العملاء"
- الإنجليزي: "Client Portal"
- Cairo Black 900 — 24px — `text-primary`
- الـ margin-top: `space-4`

النص الفرعي:
- العربي: "ثروة كابيتال — منصة الاستثمار الذكية"
- الإنجليزي: "Tharwah Capital — Smart Investment Platform"
- Cairo Regular 400 — 14px — `text-muted`
- الـ margin-top: `space-2`

اسم الموقع يُجلب من الـ settings ديناميكياً.

---

## النموذج

الـ padding: `space-6` أفقي — `space-4` عمودي

---

### بانر رسالة الخطأ

يظهر فقط عند فشل تسجيل الدخول:
- الخلفية: `error-light`
- الحدود: 1px solid `error` شفاف
- الزوايا: `radius-lg`
- الـ padding: `space-3` عمودي — `space-4` أفقي
- الـ margin-bottom: `space-5`

المحتوى:
- أيقونة `AlertTriangle` — `error` — 16px
- نص الخطأ — Cairo SemiBold 600 — 14px — `error-text`

رسائل الخطأ:
- يرجى إدخال البريد الإلكتروني وكلمة المرور / Please enter your email and password
- بيانات الدخول غير صحيحة — يرجى المحاولة مجدداً / Incorrect login credentials — please try again
- الحساب موقوف — تواصل مع الإدارة / Account suspended — contact administration
- تم قفل الحساب مؤقتاً بسبب محاولات متعددة — حاول بعد 30 دقيقة / Account temporarily locked due to multiple attempts — try again after 30 minutes

---

### حقل البريد الإلكتروني

**التسمية:**
- العربي: "البريد الإلكتروني"
- الإنجليزي: "Email Address"
- Cairo Bold 700 — 13px — `text-secondary`
- الـ margin-bottom: `space-2`

**الحقل:**

الإطار:
- position: relative

أيقونة `Mail`:
- موضعها: داخل الحقل على اليمين في العربي
- `text-muted` — 16px
- تتحول لـ `gold-primary` عند التركيز

`input type="email"`:
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-default`
- الزوايا: `radius-md`
- الـ padding: `space-3` عمودي — `space-10` أفقي جانب الأيقونة — `space-4` الجانب الآخر
- Cairo Regular 400 — 15px — `text-primary`
- placeholder: "email@example.com"
- `autocomplete: "email"`

حالة التركيز:
- الحدود: 1px solid `gold-primary`
- الظل: `0 0 0 3px gold-subtle`
- انتقال: 200ms

حالة الخطأ:
- الحدود: `error`
- الظل: `0 0 0 3px rgba(225,112,85,0.15)`

حالة النجاح (البريد صحيح الصياغة):
- أيقونة `CheckCircle` صغيرة تظهر داخل الحقل على اليسار — `success`

---

### حقل كلمة المرور

**التسمية:**
صف أفقي:
- يمين: العربي "كلمة المرور" / الإنجليزي "Password" — نفس تنسيق التسمية
- يسار: رابط "نسيت كلمة المرور؟" / "Forgot Password?"
  - Cairo SemiBold 600 — 12px — `gold-deep`
  - عند hover: `gold-dark` + خط سفلي

**الحقل:**

أيقونة `Lock`:
- يمين الحقل
- نفس سلوك أيقونة البريد

`input type="password"` / `type="text"`:
- نفس تصميم حقل البريد
- placeholder: "••••••••"
- `autocomplete: "current-password"`

زر إظهار/إخفاء كلمة المرور:
- موضعه: داخل الحقل على اليسار
- زر خالٍ من الخلفية
- أيقونة `Eye` تتحول لـ `EyeOff` عند الضغط
- `text-muted` في العادي — `gold-primary` عند hover
- الـ ARIA: `aria-label="إظهار كلمة المرور"` / `aria-label="إخفاء كلمة المرور"`

---

### Checkbox تذكرني

صف أفقي:
- Checkbox مخصص:
  - المربع: 18px × 18px — `radius-sm`
  - الحدود: 1px solid `border-default`
  - عند التحقق: الخلفية `gradient-gold` + أيقونة ✓ أبيض
  - انتقال: 200ms `ease-spring`
- النص العربي: "تذكرني لمدة 30 يوماً"
- النص الإنجليزي: "Remember me for 30 days"
- Cairo Regular 400 — 13px — `text-secondary`

---

### زر تسجيل الدخول

**الحالة العادية:**
- الخلفية: `gradient-gold`
- الظل: `shadow-gold-md`
- الزوايا: `radius-md`
- الـ padding: `space-4` عمودي
- عرض كامل
- أيقونة `LogIn` — أبيض — 18px
- العربي: "دخول لمحفظتي"
- الإنجليزي: "Enter My Portfolio"
- Cairo Black 900 — 16px — أبيض
- عند hover: `translateY(-2px)` + `shadow-gold-lg`

**حالة التحميل:**
- spinner أبيض دائري
- العربي: "جارٍ التحقق..."
- الإنجليزي: "Verifying..."
- الزر يُعطّل — `opacity: 70%`
- `cursor: not-allowed`

**حالة القفل (بعد 5 محاولات فاشلة):**
- الخلفية: `bg-tertiary`
- الحدود: `border-error`
- أيقونة `Lock` — `error`
- العربي: "الحساب مقفل مؤقتاً — انتظر 30 دقيقة"
- الإنجليزي: "Account Temporarily Locked — Wait 30 Minutes"
- Cairo SemiBold 600 — 14px — `error`
- `cursor: not-allowed`

---

### عداد المحاولات

يظهر بعد أول محاولة فاشلة:
- الخلفية: `warning-light`
- الحدود: `warning` شفاف
- الزوايا: `radius-md`
- الـ padding: `space-3`
- أيقونة `AlertOctagon` — `warning`
- العربي: "تحذير: باقي X محاولات قبل القفل المؤقت"
- الإنجليزي: "Warning: X attempts remaining before temporary lockout"
- Cairo SemiBold 600 — 13px — `warning-text`

---

### فاصل "أو"

صف أفقي:
- خط: 1px solid `border-light`
- النص: "أو" / "OR"
- Cairo Regular 400 — 12px — `text-muted`
- الخط على كلا الجانبين

---

### زر الدخول عبر رقم الحساب

بديل لمن لا يتذكر البريد:
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-default`
- الزوايا: `radius-md`
- الـ padding: `space-3` عمودي
- عرض كامل
- أيقونة `Hash` — `text-muted` — 16px
- العربي: "الدخول برقم الحساب"
- الإنجليزي: "Sign In with Account Number"
- Cairo SemiBold 600 — 14px — `text-secondary`
- عند hover: الحدود `border-gold` + `gold-deep`

عند الضغط:
- حقل البريد يتحول لحقل رقم الحساب
- placeholder: "TH-XXXXXXXX"
- البريد يختفي بـ `fade-out` ويحل محله رقم الحساب بـ `fade-in`

---

## شريط الأمان

الـ padding: `space-6` أفقي — `space-5` عمودي

---

### الشريط الرئيسي

**الإطار:**
- الخلفية: `bg-tertiary` في النهاري / `bg-secondary` في الليلي
- الحد العلوي: 1px solid `border-light`

**المحتوى — متمركز:**

صف أفقي:
- أيقونة `Shield` — `success` — 16px
- العربي: "اتصال آمن ومشفر بتقنية TLS 1.3"
- الإنجليزي: "Secure encrypted connection with TLS 1.3"
- Cairo Regular 400 — 12px — `text-muted`

---

### مؤشرات الأمان

صف أفقي من ثلاثة عناصر متمركزة:

**الأول:**
- أيقونة 🔒 صغيرة
- العربي: "SSL محمي"
- الإنجليزي: "SSL Protected"
- Cairo Regular 400 — 11px — `text-muted`

**الثاني:**
- أيقونة 🛡️
- العربي: "2FA متاح"
- الإنجليزي: "2FA Available"

**الثالث:**
- أيقونة ✅
- العربي: "مرخص رسمياً"
- الإنجليزي: "Officially Licensed"

---

### Badge شهادة الأمان

متمركز في الأسفل:
- أيقونة `Lock` صغيرة — `success`
- العربي: "محمي بـ ISO 27001"
- الإنجليزي: "Protected by ISO 27001"
- Cairo Regular 400 — 11px — `text-muted`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-full`
- الـ padding: 3px 10px

---

# 2.10.3 — روابط ونصوص إضافية

---

## خارج البطاقة — أسفلها

---

### نص الترحيب بالعملاء الجدد

متمركز:
- العربي: "لست عميلاً بعد؟"
- الإنجليزي: "Not a client yet?"
- Cairo Regular 400 — 14px — `text-muted`
- مسافة " "
- رابط: العربي "تواصل معنا للبدء" / الإنجليزي "Contact us to get started"
- Cairo Bold 700 — 14px — `gold-deep`
- عند hover: `gold-dark` + خط سفلي
- وجهة: `/contact`

---

### رابط العودة للموقع

صف أفقي متمركز:
- أيقونة `ArrowRight` في العربي / `ArrowLeft` في الإنجليزي — `text-muted` — 14px
- العربي: "العودة للموقع الرئيسي"
- الإنجليزي: "Return to Main Website"
- Cairo Regular 400 — 13px — `text-muted`
- عند hover: `gold-deep`
- وجهة: `/`

---

### نص حقوق النشر

متمركز في أقصى الأسفل:
- العربي: "© 2025 ثروة كابيتال — جميع الحقوق محفوظة"
- الإنجليزي: "© 2025 Tharwah Capital — All Rights Reserved"
- Cairo Regular 400 — 11px — `text-muted`
- السنة تُحسب ديناميكياً

---

## صفحة نسيت كلمة المرور

تظهر عند الضغط على "نسيت كلمة المرور؟" — تحل محل بطاقة تسجيل الدخول بـ `fade` ناعم.

---

### رأس بطاقة الاسترداد

**الإطار:**
- نفس إطار بطاقة تسجيل الدخول

**اللوغو:**
- نفس اللوغو

**العنوان:**
- أيقونة `KeyRound` داخل دائرة `gold-subtle`
- العربي: "استعادة كلمة المرور"
- الإنجليزي: "Password Recovery"
- Cairo Black 900 — 22px — `text-primary`

**الوصف:**
- العربي: "أدخل بريدك الإلكتروني المسجل وسنُرسل لك رابطاً لإعادة تعيين كلمة المرور"
- الإنجليزي: "Enter your registered email and we will send you a link to reset your password"
- Cairo Regular 400 — 14px — `text-muted`

---

### نموذج الاسترداد

**حقل البريد الإلكتروني:**
- نفس تصميم حقل البريد في بطاقة الدخول

**زر الإرسال:**
- الخلفية: `gradient-gold`
- أيقونة `Mail` — أبيض
- العربي: "إرسال رابط الاسترداد"
- الإنجليزي: "Send Recovery Link"
- عرض كامل

**حالة النجاح:**

البطاقة تُحدَّث بـ `fade`:
- أيقونة 📧 — 48px
- العنوان العربي: "تم إرسال الرابط بنجاح"
- العنوان الإنجليزي: "Link Sent Successfully"
- Cairo Black 900 — 20px — `success`
- الوصف العربي: "تحقق من بريدك الإلكتروني — أرسلنا لك رابط إعادة التعيين. الرابط صالح لمدة 24 ساعة"
- الوصف الإنجليزي: "Check your email — we sent you the reset link. The link is valid for 24 hours"
- Cairo Regular 400 — 14px — `text-secondary`
- ملاحظة: العربي: "لم تجده؟ تحقق من مجلد الـ Spam أو تواصل مع الدعم" / الإنجليزي: "Didn't find it? Check your Spam folder or contact support"
- Cairo Regular 400 — 12px — `text-muted`

**رابط العودة:**
- العربي: "العودة لتسجيل الدخول"
- الإنجليزي: "Back to Login"
- `gold-deep` — يُعيد للبطاقة الأساسية

---

## حالات خاصة

---

### حالة انتهاء الجلسة

إذا انتهت جلسة العميل وأُعيد توجيهه لصفحة الدخول:

Banner في أعلى البطاقة:
- الخلفية: `warning-light`
- الحدود: `warning` شفاف
- الزوايا: `radius-lg` علوية فقط
- الـ padding: `space-3`
- أيقونة `Clock` — `warning`
- العربي: "انتهت صلاحية جلستك — يرجى تسجيل الدخول مجدداً"
- الإنجليزي: "Your session has expired — please log in again"
- Cairo SemiBold 600 — 13px — `warning-text`

---

### حالة الحساب الموقوف

عند محاولة الدخول لحساب موقوف:

بطاقة خاصة:
- الخلفية: `error-light`
- الحدود: `error` شفاف
- الزوايا: `radius-xl`
- أيقونة `BanIcon` — `error` — 32px
- العنوان العربي: "هذا الحساب موقوف مؤقتاً"
- العنوان الإنجليزي: "This Account is Temporarily Suspended"
- Cairo Bold 700 — 18px — `error-text`
- الوصف العربي: "تواصل مع فريق الدعم للاستفسار عن سبب الإيقاف وكيفية إعادة التفعيل"
- الوصف الإنجليزي: "Contact our support team to inquire about the reason for suspension and how to reactivate"
- Cairo Regular 400 — 14px — `text-secondary`
- زر: "تواصل مع الدعم" / "Contact Support" — `gradient-gold` — وجهة: `/contact`

---

## السلوكيات التقنية للصفحة كاملة

| الميزة | التفاصيل |
|---|---|
| **التحقق من الجلسة** | عند التحميل يتحقق من وجود جلسة نشطة ويُعيد التوجيه للـ `/dashboard` |
| **تسجيل الدخول** | يستدعي `clientLogin()` ثم يحفظ عبر `saveClientSession()` |
| **بعد النجاح** | يُعيد التوجيه لـ `/dashboard` بـ `navigate` |
| **إظهار كلمة المرور** | تبديل بين `text` و `password` مع `aria-label` |
| **قفل الحساب** | بعد 5 محاولات فاشلة يُجمّد النموذج 30 دقيقة |
| **تذكرني** | يُخزن في `localStorage` مع token مُدته 30 يوماً |
| **نسيت كلمة المرور** | يستدعي API لإرسال بريد الاسترداد |
| **حماية من Brute Force** | `rate limiting` + تأخير متزايد بين المحاولات |
| **الاهتزاز** | `shake animation` عند كل محاولة فاشلة |
| **Auto-focus** | حقل البريد يأخذ التركيز فور تحميل الصفحة |
| **Enter Key** | الضغط على Enter يُرسل النموذج |
| **الـ ARIA** | `role="alert"` على رسائل الخطأ + `aria-live="polite"` |
| **SEO** | `noindex, nofollow` — صفحة خاصة لا تُفهرس |
| **الاستجابة** | البطاقة تمتد لعرض كامل على الموبايل |
| **Viewport خاص** | لوحة الإدارة تُغير الـ viewport لعرض ثابت 1280px |

---

> ✅ انتهت **2.10 صفحة تسجيل الدخول**
>
> ✅ انتهى **القسم الثاني كاملاً — الموقع العام**
>
> التالي: **القسم الثالث — 3.1 الهيكل العام للوحة العميل** — هل أكمل؟ 🎯
