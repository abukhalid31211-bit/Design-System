1.4 — WhatsappButton زر واتساب العائم


---

الوصف العام

زر عائم دائم في أسفل يسار الشاشة يتيح للزوار التواصل الفوري عبر واتساب. مصمم ليلفت الانتباه دون أن يزعج تجربة التصفح، يعمل جنباً لجنب مع زر العودة للأعلى.


---

التصميم

الشكل الأساسي

الزوايا: radius-2xl

الخلفية: #25D366 (الأخضر الرسمي لواتساب)

الظل: 0 8px 24px rgba(37,211,102,0.40)

الـ padding: 14px 20px

يمتد أفقياً حسب المحتوى


المحتوى — صف أفقي

أيقونة واتساب — أبيض — 22px

النص: مخفي افتراضياً بـ max-width: 0 و overflow: hidden


حالة hover

النص ينزلق للظهور:

النص العربي: "تحدث معنا"

النص الإنجليزي: "Chat with us"

Cairo Bold 700 — 14px — أبيض

max-width: 120px

انتقال: 400ms ease-out


translateY(-3px)

الظل يتضخم: 0 12px 32px rgba(37,211,102,0.55)


حركة النبض المستمر

pulse-gold animation بألوان واتساب

box-shadow يتنفس بشكل دوري

مدة: 2500ms ease-in-out infinite



---

الموضع والتنسيق مع BackToTop

WhatsappButton: bottom: 32px — left: 24px

BackToTop: bottom: 88px — left: 24px

عندما يظهر BackToTop يرتفع WhatsappButton تلقائياً:

bottom: 32px → 88px — 300ms ease-out



---

السلوكيات التقنية

الميزة	التفاصيل

الرابط	https://wa.me/97141234567
يفتح في	تبويب جديد target="_blank"
الأمان	rel="noopener noreferrer"
الـ ARIA	aria-label="تواصل معنا عبر واتساب"
رقم الواتساب	يُجلب من الإعدادات — fallback رقم افتراضي
الـ z-index	نفس BackToTop
