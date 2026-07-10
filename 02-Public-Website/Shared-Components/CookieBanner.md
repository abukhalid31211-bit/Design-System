1.5 — CookieBanner شريط ملفات تعريف الارتباط


---

الوصف العام

شريط يظهر في أسفل الشاشة للزوار الجدد الذين لم يوافقوا على سياسة ملفات تعريف الارتباط بعد. يظهر بعد تأخير بسيط ويختفي عند الموافقة أو الرفض.


---

التصميم

الشريط الرئيسي

الموضع: fixed — أسفل الشاشة — عرض كامل

الخلفية النهارية: #FFFFFFFA + blur 16px

الخلفية الليلية: #13132AFA + blur 16px

الحد العلوي: 1px solid border-gold شفاف

الظل: 0 -8px 24px rgba(0,0,0,0.08)

الـ padding: space-4 عمودي — space-5 أفقي


حركة الظهور

يظهر بـ slide-up من الأسفل

مدة الانتقال: 500ms ease-out

تأخير الظهور: 1500ms بعد تحميل الصفحة



---

المحتوى — صف أفقي

منطقة اليمين — النص والأيقونة

أيقونة 🍪 — 20px

العنوان العربي: "نستخدم ملفات تعريف الارتباط"

العنوان الإنجليزي: "We use cookies"

Cairo Bold 700 — 15px — text-primary

الوصف العربي: "نستخدم ملفات تعريف الارتباط لتحسين تجربتك، تحليل أداء الموقع، وتخصيص المحتوى. استمرارك في التصفح يعني موافقتك على"

الوصف الإنجليزي: "We use cookies to improve your experience, analyze website performance, and personalize content. Continuing to browse means you agree to our"

رابط "سياسة الخصوصية" — gold-deep — Cairo Bold 700 — يفتح الـ Modal

Cairo Regular 400 — 13px — text-secondary


منطقة اليسار — الأزرار

زر "الإعدادات"

الخلفية: شفافة

الحدود: 1px solid border-default

الزوايا: radius-md

النص العربي: "إعدادات الخصوصية"

النص الإنجليزي: "Privacy Settings"

Cairo SemiBold 600 — 13px — text-secondary

عند hover:

الحدود: border-gold

النص: gold-deep



زر "قبول الكل"

الخلفية: gradient-gold

الظل: shadow-gold-sm

الزوايا: radius-md

النص العربي: "قبول الكل"

النص الإنجليزي: "Accept All"

Cairo Bold 700 — 13px — أبيض

عند hover:

translateY(-2px)

shadow-gold-md




---

Modal إعدادات الخصوصية

يفتح عند الضغط على "إعدادات الخصوصية".

التصميم

نفس أسلوب Modal سياسة الخصوصية في الفوتر

الزوايا: radius-2xl

العرض الأقصى: 520px


المحتوى

العنوان

أيقونة Settings داخل مربع ذهبي

العربي: "إعدادات الخصوصية"

الإنجليزي: "Privacy Settings"

Cairo Bold 700 — 18px — text-primary


ثلاثة خيارات

خيار 1 — ملفات تعريف ضرورية

Toggle مُعطّل (مفعّل دائماً)

العنوان: "ضرورية للعمل"

الوصف: "هذه الملفات ضرورية لعمل الموقع بشكل صحيح ولا يمكن تعطيلها"


خيار 2 — التحليل

Toggle قابل للتحكم — مفعّل افتراضياً

العنوان: "التحليل والأداء"

الوصف: "تساعدنا في فهم كيفية استخدامك للموقع لتحسين تجربتك"


خيار 3 — التسويق

Toggle قابل للتحكم — معطّل افتراضياً

العنوان: "التسويق والإعلانات"

الوصف: "تُستخدم لعرض إعلانات مناسبة لاهتماماتك"


أزرار Footer الـ Modal

زر "حفظ التفضيلات" — gradient-gold

زر "قبول الكل" — bg-tertiary



---

السلوكيات التقنية

الميزة	التفاصيل

التحقق من الموافقة	يقرأ localStorage مفتاح cookies-accepted
تأخير الظهور	setTimeout لمدة 1500ms
حفظ الموافقة	localStorage.setItem('cookies-accepted', '1')
حفظ التفضيلات	localStorage.setItem('cookie-preferences', JSON)
الإخفاء الكامل	return null إذا سبق الموافقة
الـ ARIA	role="dialog" + aria-live="polite"
