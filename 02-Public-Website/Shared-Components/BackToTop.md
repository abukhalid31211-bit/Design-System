1.3 — BackToTop زر العودة للأعلى


---

الوصف العام

زر عائم ثابت في أسفل يسار الشاشة يظهر بعد تمرير المستخدم لمسافة معينة للأسفل، يتيح العودة لأعلى الصفحة بنقرة واحدة مع تمرير سلس.


---

التصميم

الشكل الأساسي

مربع 44px × 44px

الزوايا: radius-md

الخلفية النهارية: bg-primary

الخلفية الليلية: bg-elevated

الحدود: 1px solid border-gold شفاف

الظل: shadow-md

أيقونة ChevronUp في المنتصف — gold-deep


حالات الظهور والإخفاء

مخفي (أقل من 400px تمرير):

opacity: 0

visibility: hidden

translateY(12px)


ظاهر (أكثر من 400px تمرير):

opacity: 1

visibility: visible

translateY(0)

انتقال: 300ms ease-out


عند hover

الخلفية: gradient-gold

الحدود: border-gold صلبة

الأيقونة: أبيض

translateY(-3px)

الظل: shadow-gold-sm

انتقال: 150ms ease-out


عند الضغط

translateY(0)

الظل يصغر



---

السلوكيات التقنية

الميزة	التفاصيل

مراقبة التمرير	scroll event passive
عتبة الظهور	window.scrollY > 400
التمرير للأعلى	window.scrollTo({ top: 0, behavior: 'smooth' })
الـ ARIA	aria-label="العودة للأعلى"
الموضع	fixed — bottom: 32px — left: 24px
الـ z-index	فوق المحتوى تحت الـ Modals
