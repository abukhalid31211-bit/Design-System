# 0.1 — النظام التصميمي العالمي
## ثروة كابيتال — Tharwah Capital

---

## الهوية البصرية للمنصة



## 1. نظام الألوان الكامل

### المظهر النهاري — Light Mode (الافتراضي)

#### الخلفيات
bg-primary:     #FFFFFF   — الخلفية الرئيسية الأبيض النقي
bg-secondary:   #FFFBF0   — الخلفية الثانوية الأبيض الدافئ
bg-tertiary:    #FFF8E1   — الخلفية الثالثة الكريمي الخفيف
bg-elevated:    #FFFEF7   — الخلفية المرتفعة للبطاقات
bg-overlay:     #00000060 — خلفية الـ Modals
#### الذهبي — اللون الرئيسي
gold-primary:   #F5C518   — الذهبي الأساسي الفاتح
gold-deep:      #E6AF00   — الذهبي العميق للنصوص
gold-dark:      #C9920A   — الذهبي الداكن للـ hover
gold-light:     #FFF3CC   — الذهبي الفاتح جداً للخلفيات
gold-subtle:    #F5C51815 — الذهبي الشفاف للخلفيات الشفافة
#### النصوص
text-primary:   #1A1A2E   — النص الرئيسي الكحلي العميق
text-secondary: #4A4A6A   — النص الثانوي الكحلي المتوسط
text-muted:     #8A8AAA   — النص الخفيف الرمادي البنفسجي
text-disabled:  #C4C4D8   — النص المعطل
text-inverse:   #FFFFFF   — النص المعكوس على الخلفيات الداكنة
text-gold:      #C9920A   — النص الذهبي
#### الحدود
border-light:   #F0F0F8   — حدود خفيفة جداً
border-default: #E8E8F0   — حدود عادية
border-medium:  #D8D8E8   — حدود متوسطة
border-gold:    #F5C51840 — حدود ذهبية شفافة
border-gold-solid: #F5C518 — حدود ذهبية صلبة
#### الحالات
success:        #00B894   — أخضر النجاح والربح
success-light:  #E8FBF7   — خلفية النجاح
success-text:   #007A60   — نص النجاح

error:          #E17055   — أحمر الخطأ والخسارة
error-light:    #FEF0EC   — خلفية الخطأ
error-text:     #C0392B   — نص الخطأ

warning:        #F39C12   — برتقالي التحذير
warning-light:  #FEF9EC   — خلفية التحذير
warning-text:   #9A6600   — نص التحذير

info:           #3498DB   — أزرق المعلومات
info-light:     #EBF5FB   — خلفية المعلومات
info-text:      #1A6FA8   — نص المعلومات
---

### المظهر الليلي — Dark Mode

#### الخلفيات
bg-primary:     #0D0D1A   — الخلفية الرئيسية الأسود البنفسجي
bg-secondary:   #13132A   — الخلفية الثانوية الكحلي العميق
bg-tertiary:    #1A1A3A   — الخلفية الثالثة الكحلي المتوسط
bg-elevated:    #20203A   — الخلفية المرتفعة للبطاقات
bg-overlay:     #00000080 — خلفية الـ Modals
#### الذهبي — نفس اللون مع تعديل طفيف
gold-primary:   #F5C518   — الذهبي الأساسي
gold-deep:      #FFD700   — الذهبي أكثر إشراقاً في الداكن
gold-dark:      #E6AF00   — الذهبي للـ hover
gold-light:     #F5C51820 — الذهبي الشفاف
gold-subtle:    #F5C51810 — الذهبي الشفاف جداً
#### النصوص
text-primary:   #F0F0FF   — الأبيض البنفسجي الخفيف
text-secondary: #9090B0   — الرمادي البنفسجي
text-muted:     #5A5A7A   — الرمادي الداكن
text-disabled:  #3A3A5A   — المعطل
text-gold:      #F5C518   — الذهبي المضيء
#### الحدود
border-light:   #1E1E38   — حدود خفيفة جداً
border-default: #2A2A4A   — حدود عادية
border-medium:  #3A3A5A   — حدود متوسطة
border-gold:    #F5C51830 — حدود ذهبية شفافة
---

### التدرجات — Gradients

gradient-gold:
  from: #F5C518 → to: #E6AF00
  اتجاه: 135°
  الاستخدام: الأزرار الرئيسية، الـ CTA

gradient-gold-light:
  from: #FFF3CC → to: #FFFBF0
  اتجاه: 135°
  الاستخدام: خلفيات البطاقات المميزة في النهاري

gradient-hero-light:
  from: #FFFFFF → to: #FFFBF0 → to: #FFF8E1
  اتجاه: 160°
  الاستخدام: خلفية صفحات الـ Hero في النهاري

gradient-hero-dark:
  from: #0D0D1A → to: #13132A → to: #1A1A3A
  اتجاه: 160°
  الاستخدام: خلفية الـ Hero في الليلي

gradient-card-light:
  from: #FFFFFF → to: #FFFBF0
  اتجاه: 180°
  الاستخدام: بطاقات مميزة

gradient-success:
  from: #00B894 → to: #00A381
  الاستخدام: مؤشرات الربح

gradient-error:
  from: #E17055 → to: #C0392B
  الاستخدام: مؤشرات الخسارة

gradient-glass-light:
  خلفية: #FFFFFF90 + blur 20px
  الاستخدام: Glassmorphism في النهاري

gradient-glass-dark:
  خلفية: #13132A80 + blur 20px
  الاستخدام: Glassmorphism في الليلي
---

## 2. الخطوط والطباعة

### الخطوط المستخدمة

الخط العربي الرئيسي:    Cairo — Google Fonts
                         الأوزان: 400، 600، 700، 800، 900

الخط الإنجليزي الرئيسي: Inter — Google Fonts
                         الأوزان: 400، 500، 600، 700، 800

خط الأرقام والكود:       JetBrains Mono
                         الأوزان: 400، 500، 700
### التسلسل الهرمي للنصوص

#### العناوين الضخمة — Display
Display XL:
  الحجم: 72px (موبايل: 48px)
  الوزن: Cairo Black 900
  المسافة بين السطور: 1.1
  الاستخدام: الرقم الرئيسي في Hero

Display L:
  الحجم: 56px (موبايل: 40px)
  الوزن: Cairo Black 900
  المسافة بين السطور: 1.1
  الاستخدام: عنوان Hero الرئيسي
#### العناوين — Headings
H1:
  الحجم: 48px (موبايل: 32px)
  الوزن: Cairo Bold 800
  المسافة بين السطور: 1.2
  الاستخدام: عناوين الصفحات الرئيسية

H2:
  الحجم: 36px (موبايل: 28px)
  الوزن: Cairo Bold 700
  المسافة بين السطور: 1.3
  الاستخدام: عناوين الأقسام

H3:
  الحجم: 28px (موبايل: 22px)
  الوزن: Cairo Bold 700
  المسافة بين السطور: 1.4
  الاستخدام: عناوين البطاقات الكبيرة

H4:
  الحجم: 22px (موبايل: 18px)
  الوزن: Cairo SemiBold 600
  المسافة بين السطور: 1.4
  الاستخدام: عناوين البطاقات العادية

H5:
  الحجم: 18px
  الوزن: Cairo SemiBold 600
  الاستخدام: عناوين الأقسام الفرعية

H6:
  الحجم: 16px
  الوزن: Cairo SemiBold 600
  الاستخدام: تسميات وعناوين صغيرة
#### النصوص — Body
Body XL:
  الحجم: 20px
  الوزن: Cairo Regular 400
  المسافة: 1.8
  الاستخدام: مقدمات الصفحات

Body L:
  الحجم: 18px
  الوزن: Cairo Regular 400
  المسافة: 1.8
  الاستخدام: وصف الخدمات والأقسام المهمة

Body M:
  الحجم: 16px
  الوزن: Cairo Regular 400
  المسافة: 1.7
  الاستخدام: النص العام

Body S:
  الحجم: 14px
  الوزن: Cairo Regular 400
  المسافة: 1.6
  الاستخدام: النصوص الثانوية

Caption:
  الحجم: 12px
  الوزن: Cairo Medium 500
  الاستخدام: التسميات والملاحظات

Label:
  الحجم: 11px
  الوزن: Cairo Bold 700
  حروف كبيرة: نعم
  تباعد الحروف: 0.12em
  الاستخدام: تسميات الأقسام وتصنيفات الـ Hero
#### الأرقام المالية — Financial Numbers
Number XL:
  الخط: JetBrains Mono Bold 700
  الحجم: 48px
  الاستخدام: قيمة المحفظة الرئيسية

Number L:
  الخط: JetBrains Mono Bold 700
  الحجم: 32px
  الاستخدام: KPI cards الرئيسية

Number M:
  الخط: JetBrains Mono SemiBold 500
  الحجم: 24px
  الاستخدام: الأسعار في الجداول

Number S:
  الخط: JetBrains Mono Regular 400
  الحجم: 14px
  الاستخدام: الأسعار الثانوية والإحصائيات
---

## 3. نظام الفراغ

space-1:   4px   — الفراغ الأصغر
space-2:   8px   — بين العناصر الصغيرة جداً
space-3:   12px  — بين العناصر الصغيرة
space-4:   16px  — padding البطاقات الصغيرة
space-5:   20px  — padding أفقي الصفحات
space-6:   24px  — بين عناصر البطاقة
space-8:   32px  — padding البطاقات الكبيرة
space-10:  40px  — بين البطاقات
space-12:  48px  — padding الأقسام الصغيرة
space-16:  64px  — بين الأقسام
space-20:  80px  — padding الأقسام المتوسطة
space-24:  96px  — padding الأقسام الكبيرة
space-32:  128px — padding أقسام Hero
---

## 4. الزوايا المستديرة

radius-xs:   4px   — badges صغيرة
radius-sm:   8px   — أزرار وحقول صغيرة
radius-md:   12px  — الأزرار والحقول العادية
radius-lg:   16px  — البطاقات الصغيرة
radius-xl:   20px  — البطاقات الكبيرة
radius-2xl:  28px  — بطاقات Hero
radius-full: 9999px — avatars وchips ودوائر
---

## 5. الظلال

shadow-xs:
  0 1px 2px rgba(26,26,46,0.06)
  الاستخدام: عناصر بارزة قليلاً

shadow-sm:
  0 2px 8px rgba(26,26,46,0.08)
  الاستخدام: بطاقات بسيطة

shadow-md:
  0 4px 16px rgba(26,26,46,0.10)
  الاستخدام: بطاقات عادية

shadow-lg:
  0 8px 32px rgba(26,26,46,0.14)
  الاستخدام: Dropdowns وبطاقات مرتفعة

shadow-xl:
  0 16px 48px rgba(26,26,46,0.18)
  الاستخدام: Modals

shadow-2xl:
  0 24px 80px rgba(26,26,46,0.24)
  الاستخدام: Modals الكبيرة

shadow-gold-sm:
  0 4px 16px rgba(245,197,24,0.20)
  الاستخدام: الأزرار الذهبية

shadow-gold-md:
  0 8px 32px rgba(245,197,24,0.28)
  الاستخدام: البطاقات المميزة

shadow-gold-lg:
  0 16px 48px rgba(245,197,24,0.35)
  الاستخدام: Hero elements مميزة

shadow-success:
  0 4px 16px rgba(0,184,148,0.25)

shadow-error:
  0 4px 16px rgba(225,112,85,0.25)
---

## 6. الحركات والانتقالات

### مبادئ الحركة
- هادفة — كل حركة توجه الانتباه لعنصر مهم
- سريعة — لا تعطيل تجربة المستخدم
- ناعمة — cubic-bezier طبيعي

### منحنيات التسارع
ease-default:  cubic-bezier(0.4, 0, 0.2, 1)   — الحركات العامة
ease-in:       cubic-bezier(0.4, 0, 1, 1)      — دخول العناصر
ease-out:      cubic-bezier(0, 0, 0.2, 1)      — خروج العناصر
ease-spring:   cubic-bezier(0.34, 1.56, 0.64, 1) — حركات نابضة
ease-linear:   linear                           — spinners والـ ticker
### مدد الانتقالات
duration-instant:  100ms  — feedback فوري
duration-fast:     150ms  — hover states
duration-normal:   250ms  — transitions عامة
duration-slow:     350ms  — page transitions
duration-slower:   500ms  — تبديل المظهر
duration-animation:800ms  — رسوم بيانية
duration-long:     1200ms — count-up animations
### مكتبة الحركات
fade-in:
  opacity: 0 → 1
  المدة: 250ms ease-out

fade-up:
  opacity: 0 → 1 + translateY(16px → 0)
  المدة: 350ms ease-out

fade-down:
  opacity: 0 → 1 + translateY(-16px → 0)
  المدة: 300ms ease-out

slide-in-right:
  opacity: 0 → 1 + translateX(20px → 0)
  المدة: 300ms ease-out

scale-in:
  opacity: 0 → 1 + scale(0.96 → 1)
  المدة: 200ms ease-spring

hover-lift:
  translateY(0 → -3px)
  shadow يكبر
  المدة: 150ms ease-out

hover-glow:
  shadow-gold يظهر تدريجياً
  المدة: 200ms ease-out

float:
  translateY(0 → -8px → 0)
  المدة: 3000ms ease-in-out infinite

pulse-gold:
  opacity: 1 → 0.6 → 1
  shadow-gold يتنفس
  المدة: 2000ms ease-in-out infinite

spinner:
  rotate: 0 → 360deg
  المدة: 1000ms linear infinite

ticker:
  translateX: 0 → -100%
  المدة: 30s linear infinite

count-up:
  قيمة تصاعدية مع easing
  المدة: 2000ms ease-out cubic

shimmer:
  خلفية متحركة loading
  المدة: 1500ms ease infinite

progress-bar:
  width: 0 → 100%
  المدة: 800ms ease-out
---

## 7. المكونات الأساسية

### الأزرار

#### زر رئيسي — Primary Button
الحالة العادية:
  الخلفية: gradient-gold
  النص: #FFFFFF Cairo Bold 600 16px
  الزوايا: radius-md
  الـ padding: 14px 28px
  الظل: shadow-gold-sm

عند hover:
  الخلفية تتحرك بـ 5%
  translateY(-2px)
  shadow-gold-md
  المدة: 150ms

عند الضغط:
  translateY(0)
  الظل يصغر

معطل:
  opacity: 50%
  cursor: not-allowed

مع أيقونة:
  الأيقونة على اليسار في العربي
  gap: 8px
  الأيقونة تتحرك عند hover
#### زر ثانوي — Secondary Button
الحالة العادية:
  الخلفية: شفافة
  الحدود: 2px solid gold-primary
  النص: gold-deep Cairo Bold 600

عند hover:
  الخلفية: gold-subtle
  translateY(-2px)
#### زر شبح — Ghost Button
الحالة العادية:
  الخلفية: شفافة
  الحدود: 1px solid border-default
  النص: text-secondary

عند hover:
  الحدود: border-gold
  النص: text-gold
  الخلفية: gold-subtle
#### زر الخطر — Danger Button
الخلفية: error-light في النهاري
الحدود: 1px solid error
النص: error-text

عند hover:
  الخلفية: #FEE0D8
  الحدود تصبح أغمق
#### زر أيقونة — Icon Button
المربع: 40px × 40px
الزوايا: radius-md
الخلفية: شفافة
الأيقونة: text-secondary

عند hover:
  الخلفية: bg-tertiary
  الأيقونة: text-primary
---

### حقول الإدخال — Inputs

#### حقل نصي عادي
الحالة العادية:
  الخلفية: bg-secondary في النهاري
  الحدود: 1px solid border-default
  الزوايا: radius-md
  الـ padding: 12px 16px
  النص: text-primary Body M
  placeholder: text-muted

عند التركيز:
  الحدود: 2px solid gold-primary
  ظل: 0 0 0 3px gold-subtle
  الخلفية: bg-primary

عند الخطأ:
  الحدود: 2px solid error
  ظل: 0 0 0 3px rgba(225,112,85,0.15)
  رسالة خطأ تحته: error-text Caption

عند النجاح:
  الحدود: 2px solid success
  أيقونة ✓ داخل الحقل على اليسار
#### حقل بحث
أيقونة بحث على اليمين في العربي
حقل نص بدون حدود بارزة
خلفية: bg-tertiary
زوايا: radius-full
#### قائمة منسدلة — Select
نفس تصميم الحقل النصي
أيقونة ChevronDown على اليسار
تدور 180° عند الفتح
---

### البطاقات — Cards

#### بطاقة عادية
الخلفية: bg-primary في النهاري / bg-elevated في الليلي
الحدود: 1px solid border-light
الزوايا: radius-xl
الـ padding: space-8
الظل: shadow-sm
#### بطاقة تفاعلية
نفس البطاقة العادية +
عند hover:
  الحدود: border-gold
  translateY(-3px)
  shadow-gold-sm
  المدة: 200ms
#### بطاقة مميزة
نفس البطاقة التفاعلية +
خط علوي ذهبي بعرض كامل أو
حدود ذهبية كاملة
#### بطاقة زجاجية
الخلفية: gradient-glass-light/dark
blur: 20px
الحدود: 1px solid rgba(255,255,255,0.3) في النهاري
الظل: shadow-lg
#### بطاقة إحصائية — Stat Card
الخلفية: bg-primary
الحدود: 1px solid border-light
زاوية يسرى: 4px solid gold-primary
padding: space-6
رقم ضخم بخط monospace
تسمية نصية أسفله
شريط تقدم رفيع في الأسفل
---

### الـ Badges والتسميات

#### Badge حالة
نشط / ربح:
  الخلفية: success-light
  النص: success-text
  نقطة خضراء تنبض بجانبه

خطأ / خسارة:
  الخلفية: error-light
  النص: error-text

تحذير / معلق:
  الخلفية: warning-light
  النص: warning-text

معلومات:
  الخلفية: info-light
  النص: info-text

ذهبي / مميز:
  الخلفية: gold-light
  النص: gold-deep

الشكل العام:
  الزوايا: radius-full
  الـ padding: 4px 12px
  الخط: Cairo SemiBold 600 12px
#### Tag / Chip
الخلفية: bg-tertiary
الحدود: 1px solid border-default
الزوايا: radius-full
الـ padding: 6px 14px
قابل للحذف: × على اليسار
---

### الـ Avatars

صغير (32px):
  دائرة
  gradient-gold أو لون الدور
  الحرف الأول من الاسم
  Cairo Bold 700 14px أبيض

متوسط (44px):
  نفس الصغير
  خط 16px

كبير (64px):
  نفس + ظل shadow-gold-sm
  خط 22px

ضخم (88px):
  للـ Hero في لوحة العميل
  + نقطة حالة في الزاوية:
    أخضر = متصل
    رمادي = غير متصل

مع صورة:
  object-fit: cover
  fallback: الحرف الأول
---

### Toggle
الأبعاد: 44px × 24px
الزوايا: radius-full

مفعل:
  الخلفية: gold-primary
  الدائرة: 20px أبيض على اليمين

معطل:
  الخلفية: border-medium
  الدائرة: 20px أبيض على اليسار

الانتقال: 300ms ease-spring
---

### شريط التقدم — Progress Bar
الحاوية: خلفية border-light، radius-full
الشريط: gradient-gold، radius-full
الحجم: 8px ارتفاع للعادي
       4px للرفيع
       12px للسميك
مع نسبة: رقم % على اليمين
مع نص: تسمية أسفله
---

### Loading States
Skeleton:
  خلفية border-light
  shimmer animation
  نفس شكل العنصر الأصلي

Spinner:
  دائرة منقوصة
  spinner animation
  لون gold-primary

Dots:
  3 نقاط تنبض بتأخر
  لون gold-primary

Button Loading:
  spinner صغير داخل الزر
  النص: "جارٍ التحميل..."
---

## 8. الشبكة والاستجابة

### نقاط الكسر
xs:   0px      — موبايل صغير
sm:   480px    — موبايل عادي
md:   768px    — تابلت
lg:   1024px   — لابتوب صغير
xl:   1280px   — لابتوب / ديسكتوب
2xl:  1536px   — شاشات كبيرة
### الحاويات
الموقع العام:    max-width: 1280px، padding: 20px/32px
لوحة المشرف:    عرض كامل، padding: 24px
لوحة العميل:    max-width: 1440px، padding: 32px
### شبكات شائعة
4 أعمدة:   KPI cards، الإحصائيات
3 أعمدة:   بطاقات الخدمات، الفريق
2 عمود:    التقارير، النماذج الكبيرة
sidebar:   240px + محتوى رئيسي
---

## 9. معايير إمكانية الوصول

تباين الألوان:
  النص على الخلفية الفاتحة: نسبة ≥ 4.5:1
  العناوين الكبيرة: نسبة ≥ 3:1

التنقل بلوحة المفاتيح:
  Tab: التنقل للأمام
  Shift+Tab: التنقل للخلف
  Enter/Space: تفعيل
  Escape: إغلاق القوائم والـ Modals
  Arrow Keys: داخل القوائم

ARIA:
  aria-label: على كل الأزرار غير النصية
  aria-expanded: على القوائم المنسدلة
  aria-current: على الرابط النشط
  role="dialog": على الـ Modals

الرسائل:
  كل حالة تحميل لها رسالة واضحة
  كل خطأ لها وصف تفصيلي
  كل نجاح لها تأكيد مرئي
---

## 10. الأيقونات

المكتبة الأساسية:   Lucide React
الأيقونات الإضافية: الإيموجي للزخرفة فقط

أحجام الأيقونات:
  xs:  12px — داخل badges
  sm:  16px — بجانب النصوص
  md:  20px — الأيقونات العامة
  lg:  24px — الأيقونات البارزة
  xl:  32px — أيقونات القسم
  2xl: 48px — أيقونات Hero

سُمك الخط:
  strokeWidth: 1.5 للعادية
  strokeWidth: 2 للنشطة
  strokeWidth: 2.5 للمؤكدة
---

