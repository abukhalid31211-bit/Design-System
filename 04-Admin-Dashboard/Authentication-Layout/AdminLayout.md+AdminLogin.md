# 4.1 — `AdminLogin` شاشة تسجيل دخول المشرف

---

## الوصف العام

شاشة تسجيل الدخول للمشرفين مصممة لتكون بوابة أمنية صارمة تعكس الطابع المؤسسي الاحترافي لثروة كابيتال. تختلف بصرياً عن صفحة دخول العميل لتميزها كمنطقة إدارية محمية وتبث الثقة في كل من يستخدمها.

---

## الهيكل العام

```
┌─────────────────────────────────────────┐
│   4.1.1  خلفية وزخرفة الشاشة           │
├─────────────────────────────────────────┤
│   4.1.2  بطاقة تسجيل الدخول            │
│   ┌─────────────────────────────────┐   │
│   │   رأس البطاقة — هوية الإدارة   │   │
│   │   النموذج                       │   │
│   │   شريط الأمان                   │   │
│   └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

---

# 4.1.1 — خلفية وزخرفة الشاشة

---

## الإطار العام

الشاشة كاملة:
- `min-height: 100vh`
- `display: flex`
- `align-items: center`
- `justify-content: center`
- الخلفية: تدرج from `#EFF6FF` → to `#F0F9FF` — اتجاه 135°
- الـ padding: `space-5` أفقي

---

## العناصر الزخرفية

**الشبكة الهندسية:**
- خطوط متقاطعة: `rgba(14,165,233,0.06)` شفاف
- المسافة: 40px بين الخطوط

**الكرات الضوئية:**

الكرة الأولى:
- الموضع: أعلى اليمين 20%
- التدرج: `rgba(14,165,233,0.12)` → شفاف
- blur: 80px
- الحجم: 300px × 300px
- حركة: `float` بطيئة

الكرة الثانية:
- الموضع: أسفل اليسار 20%
- التدرج: `rgba(59,130,246,0.10)` → شفاف
- blur: 60px
- الحجم: 200px × 200px
- حركة: `float` بتأخير 2s

---

# 4.1.2 — بطاقة تسجيل الدخول

---

## الإطار العام

- العرض: 460px
- العرض الأقصى: 94vw
- الخلفية: `#FFFFFF`
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-2xl`
- الظل: `0 4px 32px rgba(14,165,233,0.12), 0 1px 4px rgba(0,0,0,0.06)`
- overflow: hidden

**الخط الذهبي العلوي:**
- ارتفاع: 2px
- الخلفية: تدرج from شفاف → `#C9A84C` → `#E8C96A` → `#C9A84C` → شفاف
- يمتد بعرض البطاقة كاملاً

**حركة الظهور:**
- `fade-up` + `scale-in`
- مدة: 400ms `ease-spring`

**حركة الاهتزاز عند الخطأ:**
- translateX متذبذب: 0 → -8px → +8px → -5px → +5px → 0
- مدة: 500ms
- يُشغَّل عند كل محاولة فاشلة

---

## رأس البطاقة

الـ padding: `space-8` أفقي — `space-8` علوي — `space-4` سفلي
محتوى متمركز

---

### الأيقونة الرئيسية

دائرة:
- الحجم: 64px × 64px
- `radius-full`
- الخلفية: `linear-gradient(135deg, rgba(14,165,233,0.2), rgba(14,165,233,0.05))`
- الحدود: 2px solid `rgba(14,165,233,0.3)`
- الظل: `0 4px 16px rgba(14,165,233,0.2)`

المحتوى:
- إيموجي 🔰 — 28px
- في المنتصف

حركة الظهور: `scale-in` — 300ms — تأخير 100ms

---

### النصوص

**العنوان:**
- العربي: "لوحة تحكم المشرفين"
- الإنجليزي: "Admin Control Panel"
- Cairo Bold 700 — 20px — `#1E293B`
- الـ margin-top: `space-4`

**النص الفرعي:**
- العربي: "منطقة مقيدة — للمشرفين المعتمدين فقط"
- الإنجليزي: "Restricted Area — Authorized Admins Only"
- Cairo Regular 400 — 13px — `#64748B`
- الـ margin-top: `space-2`

**اسم المنصة:**
- "Admin Panel — [اسم الموقع]"
- Cairo Regular 400 — 12px — `#94A3B8`
- حروف كبيرة — تباعد 1.5px

---

## النموذج

الـ padding: `space-6` أفقي — `space-5` عمودي

---

### بانر رسالة الخطأ

يظهر فقط عند الفشل:
- الخلفية: `rgba(255,69,96,0.1)`
- الحدود: 1px solid `rgba(255,69,96,0.3)`
- الزوايا: `radius-lg`
- الـ padding: `space-3` عمودي — `space-4` أفقي
- الـ margin-bottom: `space-5`

المحتوى:
- صف أفقي:
  - أيقونة `AlertTriangle` — `#FF4560` — 15px
  - نص الخطأ — Cairo SemiBold 600 — 13px — `#FF4560`

رسائل الخطأ المحددة:
- "البريد الإلكتروني غير مسجل في النظام" / "Email not registered in system"
- "كلمة المرور غير صحيحة" / "Incorrect password"
- "الحساب موقوف — تواصل مع المشرف الرئيسي" / "Account suspended — contact super admin"
- "تم قفل الحساب بسبب محاولات متعددة — حاول بعد 30 دقيقة" / "Account locked due to multiple attempts — try again in 30 minutes"

---

### حقل البريد الإلكتروني

**التسمية:**
- العربي: "📧 البريد الإلكتروني"
- الإنجليزي: "📧 Email Address"
- Cairo SemiBold 600 — 12px — `#64748B`

**الحقل:**
- الخلفية: `#F1F5F9`
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-md`
- الـ padding: `space-3` عمودي — `space-10` أفقي (جانب الأيقونة) — `space-4` الجانب الآخر

أيقونة `Mail`:
- موضعها: داخل الحقل على اليمين في العربي
- `#64748B` — 16px
- تتحول لـ `#0EA5E9` عند التركيز

`input type="email"`:
- placeholder: "admin@tharwah.com"
- Cairo Regular 400 — 14px — `#1E293B`
- `autocomplete: "email"`

**عند التركيز:**
- الحدود: `#0EA5E9`
- لا ظل إضافي

---

### حقل كلمة المرور

**التسمية:**
- العربي: "🔒 كلمة المرور"
- الإنجليزي: "🔒 Password"

**الحقل:**
- نفس تصميم حقل البريد

أيقونة `Lock`:
- على اليمين في العربي

`input type="password"` / `type="text"`:
- placeholder: "••••••••"
- `autocomplete: "current-password"`

زر إظهار/إخفاء:
- على اليسار داخل الحقل
- أيقونة `Eye` ↔ `EyeOff` — `#64748B` — 16px
- عند hover: `#0EA5E9`
- `aria-label="إظهار/إخفاء كلمة المرور"`

---

### عداد المحاولات

يظهر بعد أول محاولة فاشلة:
- الخلفية: `rgba(245,158,11,0.08)`
- الحدود: 1px solid `rgba(245,158,11,0.25)`
- الزوايا: `radius-md`
- الـ padding: `space-3`

المحتوى:
- أيقونة `AlertOctagon` — `#F59E0B` — 14px
- العربي: "تحذير: باقي X محاولات قبل القفل المؤقت لمدة 30 دقيقة"
- الإنجليزي: "Warning: X attempts remaining before 30-minute temporary lock"
- Cairo SemiBold 600 — 12px — `#9A6600`

---

### زر تسجيل الدخول

**الحالة العادية:**
- الخلفية: `linear-gradient(135deg, #0EA5E9, #38BDF8)`
- الظل: `0 4px 16px rgba(14,165,233,0.35)`
- الزوايا: `radius-lg`
- الـ padding: `space-4` عمودي
- عرض كامل
- إيموجي 🔐 + العربي: "دخول للوحة التحكم" / الإنجليزي: "Enter Admin Panel"
- Cairo Black 900 — 15px — أبيض
- عند hover: `translateY(-2px)` + الظل يكبر

**حالة التحميل:**
- أيقونة دوارة بيضاء صغيرة
- العربي: "⏳ جاري التحقق..." / الإنجليزي: "⏳ Verifying..."
- الزر يُعطّل

**حالة القفل:**
- الخلفية: `#F1F5F9`
- الحدود: 1px solid `rgba(255,69,96,0.3)`
- أيقونة `Lock` — `#FF4560`
- العربي: "🔒 الحساب مقفل — انتظر 30 دقيقة"
- Cairo SemiBold 600 — 13px — `#FF4560`
- `cursor: not-allowed`

---

## شريط الأمان والتحذير

الـ padding: `space-4` أفقي — `space-5` عمودي
الحد العلوي: 1px solid `#E2E8F0`

---

### بطاقة المنطقة المحمية

الخلفية: `rgba(255,180,0,0.06)`
الحدود: 1px solid `rgba(255,180,0,0.2)`
الزوايا: `radius-lg`
الـ padding: `space-3` عمودي — `space-4` أفقي

المحتوى:
- أيقونة `Shield` — `rgba(255,180,0,0.8)` — 14px
- العربي: "هذه منطقة محمية — كل محاولات الوصول غير المصرح به مُراقبة ومُسجَّلة"
- الإنجليزي: "This is a protected area — all unauthorized access attempts are monitored and logged"
- Cairo Regular 400 — 12px — `rgba(255,180,0,0.8)`

---

### نص المساعدة

متمركز:
- العربي: "نسيت كلمة المرور؟ تواصل مع المشرف الرئيسي"
- الإنجليزي: "Forgot password? Contact the super admin"
- Cairo Regular 400 — 12px — `#64748B`
- font-family: monospace

---

## السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| **البحث عن الحساب** | يبحث أولاً في `admins` ثم `sub_admins` |
| **تحقق كلمة المرور** | `bcrypt.compare` مع معالجة `$2a$` → `$2b$` |
| **سجل التدقيق** | يُسجل كل محاولة دخول في `audit_logs` |
| **الـ JWT** | يُنشئ توكن `signToken()` بصلاحية 8 ساعات |
| **دور المشرف** | يُحدد `super` أو `sub` من الاستجابة |
| **القفل** | 5 محاولات فاشلة = قفل 30 دقيقة |
| **الاهتزاز** | يُشغَّل بـ CSS animation عند كل خطأ |
| **Auto-focus** | حقل البريد يأخذ التركيز فور التحميل |
| **Enter Key** | الضغط على Enter يُرسل النموذج |
| **Viewport** | يُغير الـ viewport لـ `width=1280` |
| **SEO** | `noindex, nofollow` |

---
---

# 4.2 — `AdminLayout` الهيكل العام للوحة المشرف

---

## الوصف العام

الهيكل الجامع للوحة تحكم المشرف الذي يضم الـ Sidebar والـ Topbar ومنطقة المحتوى. مصمم ليكون بيئة عمل احترافية كاملة تُتيح للمشرف إدارة كل جوانب المنصة بكفاءة عالية. يدعم نوعين من المشرفين مع تجارب تنقل مختلفة.

---

## خصائص الهيكل العام

```
min-height:   100vh
display:      flex
direction:    RTL في العربي / LTR في الإنجليزي
font-family:  Cairo
color:        #1E293B
background:   #F0F4F8
min-width:    1280px
```

---

## نوعا المشرفين

| النوع | التفاصيل |
|---|---|
| **Super Admin** | وصول كامل لكل الأقسام — `role: 'super'` |
| **Sub Admin** | وصول محدود حسب الصلاحيات — `role: 'sub'` |

---

# 4.2.1 — Sidebar الشريط الجانبي الثابت

---

## الأبعاد والسلوك

```
العرض الموسّع:   220px
العرض المطوي:    64px
الموضع:          sticky — يمين في العربي / يسار في الإنجليزي
الارتفاع:        100vh
overflow:        hidden X / auto Y
الانتقال:        250ms ease
```

---

## الإطار العام

- الخلفية: `#FFFFFF`
- الحدود الخارجية: 1px solid `#E2E8F0`
- الظل: خفيف على الجانب الخارجي

---

## القسم الأول — اللوغو

### الارتفاع
60px — الحد السفلي: 1px solid `#E2E8F0`
الـ padding: `space-3` أفقي
`display: flex` — `align-items: center` — `justify-content: space-between`

---

### الحالة الموسّعة

صف أفقي:

**الأيقونة:**
- مربع 32px × 32px — `radius-lg`
- الخلفية: `linear-gradient(135deg, #0EA5E9, #0284C7)`
- إيموجي ⚡ — 16px — في المنتصف

**النصوص:**
- السطر الأول: "Golden Horizon" — Cairo Bold 800 — 13px — `#1E293B`
- السطر الثاني: "Admin Panel" — Cairo Regular 400 — 10px — `#0EA5E9`

**زر الطي:**
- أيقونة `ChevronRight` في العربي / `ChevronLeft` في الإنجليزي
- `#94A3B8` — 15px
- عند الضغط: يطوي الـ Sidebar

---

### الحالة المطوية

- الأيقونة ⚡ فقط — متمركزة
- زر `Menu` — 15px — يفتح الـ Sidebar

---

## القسم الثاني — Badge الدور

**الحالة الموسّعة فقط:**

- الـ margin: `space-2` `space-3`
- الـ padding: 5px 10px
- الزوايا: `radius-lg`

**Super Admin:**
- الخلفية: `rgba(201,168,76,0.12)`
- الحدود: 1px solid `rgba(201,168,76,0.3)`
- النص: "👑 Super Admin"
- Cairo Bold 700 — 10px — `#C9A84C`

**Sub Admin:**
- الخلفية: `rgba(14,165,233,0.08)`
- الحدود: 1px solid `rgba(14,165,233,0.2)`
- النص: "🔵 مدير نظام" / "🔵 System Admin"
- Cairo Bold 700 — 10px — `#0EA5E9`

---

## القسم الثالث — القائمة الرئيسية

`flex: 1` — `overflow-y: auto` — `overflow-x: hidden`
الـ padding: 4px 0
`scrollbar-width: none`

---

### مجموعات القائمة — Super Admin

---

**مجموعة الرئيسية:**

عنوان المجموعة (الحالة الموسّعة):
- Cairo Bold 700 — 9px — حروف كبيرة — تباعد 1.5px — `#94A3B8`
- الـ padding: 8px 14px 4px

العنصر: لوحة التحكم
- الأيقونة: `Home`

---

**مجموعة إدارة العملاء ومحافظهم:**

4 عناصر:
- العملاء والحسابات — `Users` — Badge 3
- المحافظ الاستثمارية — `Briefcase`
- العمليات — `CreditCard` — Badge 7
- الرسائل — `MessageSquare` — Badge ديناميكي

---

**مجموعة المنصة:**

3 عناصر:
- المحتوى — `FileText`
- التقارير — `BarChart2`
- الفريق — `UserCheck`

---

**مجموعة إدارة الموقع:**

8 عناصر:
- قسم البطل — `Layout`
- الخدمات — `Ticket`
- الأسواق — `TrendingUp`
- الأسئلة الشائعة — `HelpCircle`
- الشهادات — `Star`
- من نحن — `Info`
- التصميم والتنقل — `Palette`
- سياسة الخصوصية — `ShieldCheck`

---

**مجموعة النظام:**

3 عناصر:
- الإشعارات — `BellIcon` — Badge عدد غير المقروء
- الإعدادات — `Settings`
- الأمان — `Lock`

---

**مجموعة إدارة الصلاحيات:**

عنصر واحد خاص:
- إضافة مشرف — `UserCog`
- تصميم مختلف: حدود ذهبية خفية + خلفية ذهبية شفافة
- يُظهر امتيازاً خاصاً

---

### القائمة — Sub Admin

يرى فقط الأقسام المصرح بها:

**مجموعة واحدة: "الأقسام المتاحة"**

الأقسام المتاحة تُقرأ من `localStorage` مفتاح `admin_permissions`:

| الأقسام الممكنة |
|---|
| clients — العملاء |
| portfolios — المحافظ |
| transactions — العمليات |
| messages — الرسائل |
| content — المحتوى |
| reports — التقارير |

---

### تصميم كل عنصر قائمة

**الحالة العادية (موسّع):**
- الـ padding: 9px 14px
- `display: flex` — `align-items: center` — `gap: space-3`
- أيقونة: 16px — `#475569`
- النص: Cairo Regular 400 — 13px — `#475569`
- الخلفية: شفافة
- الحدود: 2px solid شفاف على اليمين في العربي

**عند hover:**
- الخلفية: `rgba(14,165,233,0.04)`
- أيقونة + نص: `#0EA5E9`
- انتقال: 150ms

**الحالة النشطة:**
- الخلفية: `rgba(14,165,233,0.1)`
- الحدود اليمنى في العربي: 2px solid `#C9A84C`
- أيقونة + نص: `#0EA5E9`
- font-weight: 700

**عناصر الصلاحيات (sub_admins, privacy_policy):**
- الخلفية: `rgba(201,168,76,0.05)`
- الحدود: 2px solid `rgba(201,168,76,0.3)`
- النص: `#C9A84C`
- font-weight: 600

**Badge العدد (الموسّع):**
- الخلفية: `#FF4560`
- لون: أبيض
- `radius-full`
- الـ padding: 1px 6px
- Cairo Bold 700 — 9px

**Badge العدد (المطوي):**
- نقطة دائرية 6px × 6px — `#FF4560`
- موضعها: أعلى يمين الأيقونة

**الفواصل بين المجموعات (الموسّع):**
- خط 1px — `rgba(203,213,225,0.5)`
- الـ margin: 4px 12px

---

### الحالة المطوية

كل عنصر:
- مربع 44px متمركز
- أيقونة فقط — 16px
- `title` tooltip يظهر عند hover
- النشط: خلفية `rgba(14,165,233,0.1)` + الحدود اليمنى

---

## القسم الرابع — بطاقة المشرف

الحد العلوي: 1px solid `#E2E8F0`
الـ padding: 10px 8px
position: relative

---

### الحالة الموسّعة

**زر الـ Profile:**
- عرض كامل
- `display: flex` — `align-items: center` — `gap: space-3`
- الـ padding: 8px
- الخلفية: `rgba(14,165,233,0.06)`
- الحدود: 1px solid `rgba(14,165,233,0.15)`
- الزوايا: `radius-lg`
- cursor: pointer

**Avatar:**
- 28px × 28px — `radius-full`
- Super Admin: `linear-gradient(135deg, #C9A84C, #E8C96A)`
- Sub Admin: `linear-gradient(135deg, #0EA5E9, #38BDF8)`
- الحرف الأول — Cairo Bold 800 — 11px — أبيض

**النصوص:**
- الاسم — Cairo Bold 700 — 12px — `#1E293B`
- الدور:
  - Super Admin: "Super Admin" — `#C9A84C` — 9px
  - Sub Admin: "مدير نظام" / "System Admin" — `#0EA5E9` — 9px

**عند الضغط على الزر:**

Dropdown يفتح للأعلى:
- الخلفية: `#FFFFFF`
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-lg`
- الظل: `0 -4px 12px rgba(0,0,0,0.08)`
- الـ z-index: 200

**عناصر الـ Dropdown:**

الإعدادات (Super Admin فقط):
- أيقونة `Settings` — `#64748B` — 13px
- "الإعدادات" / "Settings"
- عند hover: `rgba(14,165,233,0.08)`
- عند الضغط: ينتقل لصفحة الإعدادات

البريد الإلكتروني:
- نص: `#94A3B8` — 11px — font-family: monospace
- حد علوي: 1px solid `#CBD5E1`

الخروج:
- أيقونة `LogOut` — `#FF4560` — 13px
- "خروج" / "Sign Out"
- `#FF4560`
- عند hover: `rgba(255,69,96,0.08)`

---

### الحالة المطوية

Avatar فقط — متمركز

---

# 4.2.2 — Topbar الشريط العلوي

---

## الأبعاد والموضع

```
الارتفاع:    60px
الموضع:      sticky — أعلى — يمتد من Sidebar لنهاية الشاشة
الـ z-index:  90
```

---

## الإطار العام

- الخلفية: `#FFFFFF`
- الحد السفلي: 1px solid `#E2E8F0`
- الـ padding: 0 20px
- `display: flex` — `align-items: center` — `justify-content: space-between`

---

## الجانب الأيمن — Breadcrumb

صف أفقي:
- "Golden Horizon" — Cairo Regular 400 — 13px — `#64748B`
- `ChevronRight` — 12px — `#64748B`
- اسم الصفحة الحالية — Cairo SemiBold 600 — 13px — `#1E293B`

أسماء الصفحات:

| المفتاح | العربي | الإنجليزي |
|---|---|---|
| overview | لوحة التحكم | Dashboard |
| clients | العملاء | Clients |
| portfolios | المحافظ | Portfolios |
| transactions | العمليات | Transactions |
| messages | الرسائل | Messages |
| content | المحتوى | Content |
| reports | التقارير | Reports |
| team | الفريق | Team |
| notifications | الإشعارات | Notifications |
| settings | الإعدادات | Settings |
| security | الأمان | Security |
| hero | قسم البطل | Hero Section |
| services_mgr | إدارة الخدمات | Manage Services |
| markets_mgr | إدارة الأسواق | Manage Markets |
| faq_mgr | الأسئلة الشائعة | FAQs |
| testimonials | الشهادات | Testimonials |
| site_design | التصميم والتنقل | Design & Navigation |
| about_mgr | صفحة من نحن | About Page |
| sub_admins | إدارة المشرفين | Manage Admins |
| privacy_policy | سياسة الخصوصية | Privacy Policy |

---

## الوسط — حقل البحث

```
flex: 1
max-width: 360px
```

**الحقل:**
- الخلفية: `#F1F5F9`
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-lg`
- الـ padding: 7px 12px
- `display: flex` — `align-items: center` — `gap: space-2`

**المحتوى:**
- أيقونة `Search` — 13px — `#64748B`
- `input` حقل نص — Cairo Regular 400 — 12px — `#1E293B`
- placeholder: "بحث..." / "Search..."
- `kbd` اختصار: "⌘K"
  - الخلفية: `#CBD5E1`
  - الزوايا: `radius-sm`
  - الـ padding: 1px 5px
  - Cairo Regular 400 — 10px — `#94A3B8`

---

## الجانب الأيسر — الأدوات

`display: flex` — `align-items: center` — `gap: space-2`

---

### Badge "مباشر"

- الخلفية: `rgba(0,217,126,0.08)`
- الحدود: 1px solid `rgba(0,217,126,0.2)`
- الزوايا: `radius-sm`
- الـ padding: 5px 10px
- صف أفقي:
  - نقطة 6px × 6px — `#00D97E` — `animation: blink 1.5s infinite`
  - "مباشر" / "Live" — Cairo Regular 400 — 11px — `#00D97E`

---

### زر الإشعارات (Super Admin فقط)

**الزر:**
- 36px × 36px — `radius-lg`
- الخلفية: `#F1F5F9` عادية / `rgba(14,165,233,0.1)` عند الفتح
- الحدود: 1px solid `#E2E8F0` / `rgba(14,165,233,0.3)` عند الفتح
- أيقونة `Bell` — 15px — `#64748B`
- نقطة حمراء 7px في الزاوية إذا يوجد غير مقروء:
  - `#FF4560` + حدود 2px بيضاء

**Dropdown الإشعارات:**
يفتح عند الضغط:
- الخلفية: `#FFFFFF`
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-xl`
- الظل: `0 8px 30px rgba(0,0,0,0.12)`
- العرض: 320px
- overflow: hidden
- الـ z-index: 200

**Header الـ Dropdown:**
- الـ padding: 12px 14px
- الحد السفلي: 1px solid `#E2E8F0`
- صف أفقي:
  - "الإشعارات" / "Notifications" — Cairo Bold 700 — 13px — `#1E293B`
  - "تعليم الكل مقروء" / "Mark All Read" — Cairo Regular 400 — 11px — `#0EA5E9` — cursor: pointer

**قائمة الإشعارات (أول 5):**

كل إشعار:
- الـ padding: 10px 14px
- الحد السفلي: 1px solid `rgba(203,213,225,0.5)`
- cursor: pointer
- غير المقروء: خلفية `rgba(14,165,233,0.03)`
- عند hover: `rgba(14,165,233,0.06)`

صف أفقي:
- إيموجي الإشعار — 17px — `flex-shrink: 0`
- عمود نصي:
  - العنوان — Cairo SemiBold 600 — 12px — `#1E293B`
  - الوصف — Cairo Regular 400 — 11px — `#64748B` — الـ margin-top: 2px
- الوقت — Cairo Regular 400 — 10px — `#94A3B8` — `flex-shrink: 0`

**Footer الـ Dropdown:**
- زر "عرض الكل" / "View All"
- عرض كامل
- الـ padding: 10px
- Cairo Regular 400 — 12px — `#0EA5E9`
- الحد العلوي: 1px solid `#E2E8F0`
- عند الضغط: ينتقل لصفحة الإشعارات

---

# 4.2.3 — منطقة المحتوى الرئيسية

---

## الإطار العام

```
flex: 1
min-width: 0
display: flex
flex-direction: column
padding-top: 60px (ارتفاع Topbar)
```

---

## الـ `<main>` الداخلي

```
flex: 1
padding: 24px
overflow-y: auto
```

---

## الصفحات العشرون

| الصفحة | المفتاح | المكون |
|---|---|---|
| لوحة التحكم | overview | `Overview` |
| العملاء | clients | `Clients` |
| المحافظ | portfolios | `Portfolios` |
| العمليات | transactions | `Transactions` |
| الرسائل | messages | `Messages` |
| المحتوى | content | `Content` |
| التقارير | reports | `Reports` |
| الفريق | team | `Team` |
| الإشعارات | notifications | `Notifications` |
| الإعدادات | settings | `SettingsPage` |
| الأمان | security | `Security` |
| قسم البطل | hero | `HeroManager` |
| الخدمات | services_mgr | `ServicesManager` |
| الأسواق | markets_mgr | `MarketsManager` |
| الأسئلة الشائعة | faq_mgr | `FAQManager` |
| الشهادات | testimonials | `TestimonialsManager` |
| التصميم | site_design | `SiteDesign` |
| من نحن | about_mgr | `AboutManager` |
| المشرفون | sub_admins | `SubAdmins` (Super فقط) |
| سياسة الخصوصية | privacy_policy | `PrivacyPolicyManager` (Super فقط) |

**حماية الصفحات:**
- Sub Admin يُعاد توجيهه للصفحة الأولى المسموحة إذا حاول الوصول لصفحة محمية
- يُحدد `safePage` بناءً على `subAllowed`

---

## الـ CSS المضمّن

```css
@keyframes blink {
  0%, 100% { opacity: 1 }
  50% { opacity: 0.3 }
}

::-webkit-scrollbar { width: 4px; height: 4px }
::-webkit-scrollbar-track { background: transparent }
::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 4px }
```

---

## السلوكيات التقنية للـ Layout كاملاً

| الميزة | التفاصيل |
|---|---|
| **طي الـ Sidebar** | `width` يتغير بـ CSS transition — يُحفظ في `localStorage` |
| **صلاحيات Sub Admin** | تُقرأ من `localStorage` مفتاح `admin_permissions` |
| **عداد الرسائل** | `CustomEvent: tharwah_contact_messages_changed` |
| **تسجيل خروج تلقائي للـ Sub** | يستمع لـ `storage` event + polls الـ API كل 30 ثانية |
| **حماية الصفحات** | `safePage` يعيد توجيه الـ Sub لصفحته الأولى |
| **إغلاق الـ Dropdowns** | `mousedown` على الخارج يغلق كل القوائم |
| **Topbar اسم الصفحة** | يتحدث ديناميكياً مع `safePage` |
| **`@keyframes blink`** | مضمّن في الـ component |
| **Sub logout تلقائي** | يُفحص `tharwah_force_logout` في `localStorage` |
| **الـ ARIA** | `role="navigation"` على الـ Sidebar + `aria-current="page"` |
| **min-width** | `1280px` يضمن ظهور التصميم صحيحاً |
| **RTL** | `direction: rtl` على المكوّن الرئيسي |

---

> ✅ انتهى **4.1 AdminLogin + 4.2 AdminLayout**
>
> التالي: **4.3 Overview لوحة التحكم الرئيسية للمشرف** — هل أكمل؟ 🎯
