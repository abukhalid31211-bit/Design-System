# 4.13 — `Settings` إعدادات المنصة

---

## الوصف العام

صفحة الإعدادات تُتيح للـ Super Admin التحكم الكامل في كل جانب من جوانب المنصة — من اسم الموقع وبيانات الشركة لإعدادات البريد والإشعارات ومفاتيح API والنسخ الاحتياطي. مصممة كصفحة إدارة مؤسسية شاملة.

---

## الهيكل العام

```
┌─────────────────────────────────────────┐
│   4.13.1  رأس الصفحة                   │
├─────────────────────────────────────────┤
│   4.13.2  التخطيط — Sidebar + محتوى    │
│   ├── قائمة التنقل الجانبية            │
│   └── منطقة المحتوى المتغيرة           │
│       ├── قسم اسم الموقع               │
│       ├── معلومات المنصة               │
│       ├── إعدادات النظام               │
│       ├── الهيكل المالي                │
│       ├── المظهر والألوان              │
│       ├── إعدادات البريد               │
│       ├── إعدادات الإشعارات            │
│       ├── SEO الكامل                   │
│       ├── مفاتيح API                   │
│       └── النسخ الاحتياطي             │
└─────────────────────────────────────────┘
```

---

# 4.13.1 — رأس الصفحة

---

## الإطار العام

صف أفقي — `justify-content: space-between`

---

## الجانب الأيمن

**العنوان:**
- "إعدادات المنصة" / "Platform Settings"
- Cairo Black 900 — 22px — `#1E293B`

**النص الفرعي:**
- "تخصيص وإدارة منصة Golden Horizon" / "Customize and manage the Golden Horizon platform"
- Cairo Regular 400 — 12px — `#64748B`

---

## الجانب الأيسر

**زر حفظ التغييرات:**

الحالة العادية:
- الخلفية: `linear-gradient(135deg, #0EA5E9, #38BDF8)`
- الحدود: بلا
- الزوايا: `radius-lg`
- الـ padding: 9px 20px
- "💾 حفظ التغييرات" / "💾 Save Changes"
- Cairo Bold 700 — 13px — `#F1F5F9`

حالة النجاح (بعد الحفظ — 2 ثانية):
- الخلفية: `rgba(0,217,126,0.2)`
- الحدود: 1px solid `rgba(0,217,126,0.4)`
- "✓ تم الحفظ" / "✓ Saved"
- Cairo Bold 700 — 13px — `#00D97E`

---

# 4.13.2 — التخطيط الرئيسي

---

## الإطار العام

`display: grid` — `grid-template-columns: 200px 1fr` — `gap: 20px` — `align-items: start`

---

## قائمة التنقل الجانبية

**الإطار:**
- الخلفية: `#F8FAFC`
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-xl`
- overflow: hidden

---

### قائمة الأقسام الثمانية

كل قسم:

**الحالة العادية:**
- `width: 100%`
- `display: flex` — `align-items: center` — `gap: 10px`
- الـ padding: 11px 14px
- الخلفية: شفافة
- الحدود اليمنى: 2px solid شفاف
- `border-left: none`
- اللون: `#475569`
- Cairo Regular 400 — 13px
- الـ font-family: Cairo
- الحد السفلي: (ما عدا الأخير) `rgba(203,213,225,0.5)`
- عند hover: الخلفية `rgba(14,165,233,0.04)` + اللون `#0EA5E9`

**الحالة النشطة:**
- الخلفية: `rgba(14,165,233,0.08)`
- الحدود اليمنى: 2px solid `#C9A84C`
- اللون: `#0EA5E9`

**الإيموجي:** 16px

---

### الأقسام الثمانية

| الإيموجي | العربي | الإنجليزي | المفتاح |
|---|---|---|---|
| 🏢 | عام | General | general |
| 🎨 | المظهر | Appearance | appearance |
| 📧 | البريد | Email | email |
| 💰 | المالية | Financial | financial |
| 🔔 | الإشعارات | Notifications | notifications |
| 🌐 | SEO | SEO | seo |
| 🔗 | API والتكامل | API & Integration | api |
| 💾 | النسخ الاحتياطي | Backup | backup |

---

## منطقة المحتوى الرئيسية

`display: flex` — `flex-direction: column` — `gap: 16px`

---

### قسم عام — `general`

---

#### بطاقة اسم الموقع ✏️

**الإطار:**
- الخلفية: `#F8FAFC`
- الحدود: **2px solid `#0EA5E9`** (مميزة)
- الزوايا: `radius-xl`
- الـ padding: 20px

**رأس البطاقة:**

صف أفقي — `justify-content: space-between` — `margin-bottom: 16px`:

يمين:
- "✏️ اسم الموقع" / "✏️ Site Name"
- Cairo Bold 700 — 14px — `#1E293B`
- "يُطبَّق في جميع أقسام الموقع والتطبيق فور الحفظ" / "Applied across all site and app sections upon saving"
- Cairo Regular 400 — 11px — `#64748B`
- الـ margin-top: 3px

يسار:
- **زر "حفظ الاسم"** مستقل:

الحالة العادية:
- الـ padding: 8px 18px
- الخلفية: `linear-gradient(135deg, #0EA5E9, #38BDF8)`
- الحدود: بلا
- الزوايا: `radius-lg`
- "حفظ الاسم" / "Save Name"
- Cairo Bold 700 — 13px — أبيض
- `flex-shrink: 0`

حالة النجاح:
- الخلفية: `rgba(0,217,126,0.15)`
- الحدود: 1px solid `rgba(0,217,126,0.4)`
- "✓ تم الحفظ" / "✓ Saved"
- `#00D97E`

**حقلا الاسم:**

`display: grid` — `grid-template-columns: 1fr 1fr` — `gap: 14px`

الاسم بالعربية:
- label: "الاسم بالعربية" / "Arabic Name" — Cairo SemiBold 600 — 11px — `#64748B` — `margin-bottom: 6px`
- `input text`
  - `value: siteNameAr`
  - `onChange: e => setSiteNameArState(e.target.value)`
  - placeholder: "ثروة كابيتال"
  - `width: 100%` — `padding: 10px 12px`
  - الخلفية: `#FFFFFF`
  - الحدود: 1px solid `#0EA5E9`
  - الزوايا: `radius-lg`
  - Cairo Bold 700 — 15px — `#1E293B`
  - `box-sizing: border-box` — `outline: none`

الاسم بالإنجليزية:
- label: "Site Name (English)"
- نفس التصميم مع `dir="ltr"`
- `value: siteNameEnState`

**بانر المعلومات:**

- الـ margin-top: 12px
- الخلفية: `rgba(14,165,233,0.06)`
- الحدود: 1px solid `rgba(14,165,233,0.2)`
- الزوايا: `radius-lg`
- الـ padding: 10px 14px
- `display: flex` — `align-items: flex-start` — `gap: 8px`

المحتوى:
- النص العربي: `"الاسم الحالي: [siteNameAr] / [siteNameEnState] — يتغير في: الهيدر، الفوتر، لوحة التحكم، لوحة العميل، صفحة الدخول للإدارة."`
- الإنجليزي: `"Current Name: [siteNameAr] / [siteNameEnState] — Changes in: Header, Footer, Dashboard, Client Panel, Admin Login page."`
- Cairo Regular 400 — 11px — `#0EA5E9`
- المسافة: 1.7

---

#### بطاقة معلومات المنصة 🏢

**الإطار:**
- الخلفية: `#F8FAFC`
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-xl`
- الـ padding: 20px

**العنوان:**
- "🏢 معلومات المنصة" / "🏢 Platform Information"
- Cairo Bold 700 — 14px — `#1E293B`
- الـ margin-bottom: 16px

**شبكة الحقول:**

`display: grid` — `grid-template-columns: 1fr 1fr` — `gap: 14px`

**مكوّن `Field` الداخلي:**

كل حقل:
```javascript
function Field({ label, value, placeholder, type='text' }) {
  const [v, setV] = useState(value)
  return (
    <div>
      <div style={{ fontSize:'0.72rem', color:'#64748B', fontWeight:600, marginBottom:6 }}>
        {label}
      </div>
      <input
        type={type} value={v}
        onChange={e => setV(e.target.value)}
        placeholder={placeholder}
        style={{
          width:'100%', padding:'10px 12px',
          background:'#F1F5F9', border:'1px solid #E2E8F0',
          borderRadius:8, fontSize:'0.82rem',
          fontFamily:"'Cairo',sans-serif",
          boxSizing:'border-box', outline:'none', color:'#1E293B'
        }}
        onFocus={e => e.target.style.borderColor='#0EA5E9'}
        onBlur={e => e.target.style.borderColor='#E2E8F0'}
      />
    </div>
  )
}
```

**الحقول:**

| التسمية العربية | التسمية الإنجليزية | القيمة الافتراضية |
|---|---|---|
| اسم المنصة | Platform Name | Golden Horizon Investments |
| البريد الرسمي | Official Email | info@goldenhorizon.com |
| رقم الهاتف | Phone Number | +966 11 234 5678 |
| الموقع الجغرافي | Geographic Location | الرياض، المملكة العربية السعودية |

حقل العنوان — يمتد عمودين:
- "العنوان" / "Address"
- القيمة: "طريق الملك فهد، حي العليا، الرياض 12211"

حقل وصف المنصة — يمتد عمودين:
- `textarea` — 3 صفوف
- "وصف المنصة" / "Platform Description"
- القيمة الافتراضية: "منصة Golden Horizon للاستثمارات المالية..."
- `resize: none`

---

#### بطاقة إعدادات النظام ⚙️

**الإطار:**
- نفس البطاقات السابقة

**العنوان:** "⚙️ إعدادات النظام" / "⚙️ System Settings"

**قائمة الإعدادات:**

4 إعدادات مع Toggle:

| التسمية العربية | التسمية الإنجليزية | الافتراضي |
|---|---|---|
| الوضع التجريبي (Maintenance Mode) | Maintenance Mode | false |
| التسجيل مفتوح للعامة | Open Registration | false |
| عرض بيانات حية من السوق | Show Live Market Data | true |
| التوقيع الإلكتروني مطلوب | Electronic Signature Required | true |

**تصميم كل إعداد:**
- `display: flex` — `align-items: center` — `justify-content: space-between`
- الـ padding: 12px 0
- الحد السفلي: `rgba(203,213,225,0.6)` (ما عدا الأخير)

التسمية:
- Cairo Regular 400 — 13px — `#1E293B`

Toggle:
- نفس مكوّن Toggle المعتاد

---

### قسم المالية — `financial`

---

#### بطاقة الهيكل المالي 💰

**الإطار:**
- نفس التصميم

**العنوان:** "💰 الهيكل المالي" / "💰 Financial Structure"

**شبكة الحقول:**

`display: grid` — `grid-template-columns: 1fr 1fr` — `gap: 14px`

| التسمية العربية | التسمية الإنجليزية | القيمة |
|---|---|---|
| رسوم الإدارة % | Management Fees % | 1.5 |
| رسوم الأداء % | Performance Fees % | 20 |
| الحد الأدنى للاستثمار ($) | Minimum Investment ($) | 10,000 |
| الحد الأقصى للسحب اليومي ($) | Max Daily Withdrawal ($) | 500,000 |
| عملة النظام | System Currency | USD |
| المحفظة الافتراضية | Default Portfolio | مختلطة محافظة |

---

#### جدول فئات رسوم الإدارة

**العنوان:**
- "فئات رسوم الإدارة" / "Management Fee Tiers"
- Cairo Bold 700 — 13px — `#1E293B`
- الـ margin-top: 16px — `margin-bottom: 10px`

**الإطار:**
- الخلفية: `#F1F5F9`
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-xl`
- overflow: hidden

**رأس الجدول:**

4 أعمدة: الفئة / الحد الأدنى / الحد الأقصى / الرسوم %
- الخلفية: `#F1F5F9`
- الحد السفلي: `#E2E8F0`
- Cairo SemiBold 600 — 11px — `#64748B`
- الـ padding: 9px 14px

**صفوف البيانات:**

3 صفوف:

| الفئة | الحد الأدنى | الحد الأقصى | الرسوم |
|---|---|---|---|
| عادي | $10K | $100K | 1.5% |
| بريميوم | $100K | $500K | 1.2% |
| VIP | $500K+ | — | 0.9% |

**تصميم الصفوف:**
- الـ padding: 9px 14px
- الحد السفلي: (ما عدا الأخير) `rgba(203,213,225,0.6)`

خلية الفئة: Cairo Regular 400 — 13px — `#1E293B`
خلايا الحدود: Cairo Regular 400 — 13px — `#64748B` — `font-family: monospace`
خلية الرسوم: `#0EA5E9` — Cairo Bold 700 — 13px — `font-family: monospace`

---

### قسم API — `api`

---

#### بطاقة مفاتيح API 🔗

**العنوان:** "🔗 مفاتيح API والتكامل" / "🔗 API Keys & Integration"

**3 حقول API:**

```javascript
[
  { label:'مفتاح API الرئيسي', value:'gh_prod_••••••••••••••••••••••••••••••••', masked:true },
  { label:'مفتاح API الاختبار', value:'gh_test_••••••••••••••••••••••••••••••••', masked:true },
  { label:'Webhook URL', value:'https://goldenhorizon.com/api/webhook' },
]
```

**كل حقل:**

label:
- Cairo SemiBold 600 — 11px — `#64748B`
- الـ margin-bottom: 6px

صف أفقي — `gap: 8px`:

القيمة:
- `flex: 1`
- الـ padding: 10px 12px
- الخلفية: `#F1F5F9`
- الحدود: `#E2E8F0`
- الزوايا: `radius-lg`
- Cairo Regular 400 — 13px — `#1E293B`
- `font-family: monospace`

زر نسخ:
- الـ padding: 10px 14px
- الخلفية: `rgba(14,165,233,0.1)`
- الحدود: `rgba(14,165,233,0.2)`
- الزوايا: `radius-lg`
- "نسخ" / "Copy"
- Cairo Regular 400 — 11px — `#0EA5E9`
- `flex-shrink: 0`

زر تجديد (إذا masked):
- الخلفية: `rgba(59,130,246,0.1)`
- الحدود: `rgba(59,130,246,0.2)`
- "تجديد" / "Renew"
- `#3B82F6`

**بانر التحذير الأمني:**

- الـ margin-top: 16px
- الخلفية: `rgba(245,158,11,0.06)`
- الحدود: 1px solid `rgba(245,158,11,0.2)`
- الزوايا: `radius-lg`
- الـ padding: 14px

المحتوى:
- "⚠️ تنبيه أمني" / "⚠️ Security Warning" — Cairo SemiBold 600 — 12px — `#F59E0B` — `margin-bottom: 4px`
- "لا تشارك مفاتيح API مع أي شخص. في حال الاشتباه في اختراق، قم بتجديد المفاتيح فوراً." / "Do not share API keys with anyone. If you suspect a breach, renew the keys immediately."
- Cairo Regular 400 — 12px — `#1E293B` — المسافة: 1.6

---

### الأقسام الأخرى (قريباً)

**للأقسام: appearance / email / notifications / seo / backup:**

```jsx
<div style={{
  background:'#F8FAFC', border:'1px solid #E2E8F0',
  borderRadius:14, padding:40, textAlign:'center'
}}>
  <div style={{ fontSize:'2rem', marginBottom:12 }}>
    {navItems.find(n=>n.k===activeNav)?.icon}
  </div>
  <div style={{ fontSize:'0.9rem', color:'#64748B' }}>
    إعدادات {navItems.find(n=>n.k===activeNav)?.l} — قريباً /
    {navItems.find(n=>n.k===activeNav)?.l} Settings — Coming Soon
  </div>
</div>
```

---

## السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| **تحميل الإعدادات** | `getSettings()` عند التحميل |
| **حفظ اسم الموقع** | `saveSettings({ site_name_ar, site_name_en })` بزر مستقل |
| **حفظ عام** | زر رأس الصفحة يُحدث الحالة محلياً |
| **حالة النجاح** | تختفي بعد 2 ثانية |
| **Toggle النظام** | يُحدث `useState` محلياً |
| **`Field` component** | `useState` داخلي مستقل لكل حقل |
| **الـ ARIA** | `role="form"` + `aria-label` على كل قسم |

---
---

# 4.14-4.21 — صفحات إدارة محتوى الموقع

---

## الوصف العام المشترك

جميع صفحات إدارة محتوى الموقع تتشارك في هيكل تصميمي موحد لكنها تختلف في المحتوى والحقول. كلها تستخدم نمط CMS مبني على `site_settings` كجداول JSON.

---

## المكوّنات المشتركة في كل الصفحات

---

### مكوّن `Toggle` المشترك

```jsx
function Toggle({ on, onChange }) {
  return (
    <div onClick={() => onChange(!on)} style={{
      width:38, height:20, borderRadius:20,
      background: on ? '#0EA5E9' : '#E2E8F0',
      position:'relative', cursor:'pointer',
      transition:'background 0.3s', flexShrink:0
    }}>
      <div style={{
        position:'absolute', top:2,
        left: on ? 'auto' : 2, right: on ? 2 : 'auto',
        width:16, height:16, borderRadius:'50%',
        background:'white', transition:'all 0.3s'
      }}/>
    </div>
  )
}
```

---

### مكوّن `Field` المشترك

```jsx
function Field({ label, value, onChange, rows=0 }) {
  const base = {
    width:'100%', padding:'9px 12px',
    background:'#F1F5F9', border:'1px solid #E2E8F0',
    borderRadius:8, color:'#1E293B',
    fontSize:'0.82rem', fontFamily:"'Cairo',sans-serif",
    boxSizing:'border-box', outline:'none'
  }
  return (
    <div>
      <div style={{ fontSize:'0.7rem', color:'#64748B', fontWeight:600, marginBottom:5 }}>
        {label}
      </div>
      {rows > 0 ? (
        <textarea value={value} onChange={e=>onChange(e.target.value)}
          rows={rows} style={{...base, resize:'vertical'}}
          onFocus={e=>e.currentTarget.style.borderColor='#0EA5E9'}
          onBlur={e=>e.currentTarget.style.borderColor='#E2E8F0'}/>
      ) : (
        <input value={value} onChange={e=>onChange(e.target.value)}
          style={base}
          onFocus={e=>e.currentTarget.style.borderColor='#0EA5E9'}
          onBlur={e=>e.currentTarget.style.borderColor='#E2E8F0'}/>
      )}
    </div>
  )
}
```

---

### مكوّن `SectionCard` المشترك

```jsx
function SectionCard({ title, children, onAdd }) {
  return (
    <div style={{
      background:'#FFFFFF', border:'1px solid #E2E8F0',
      borderRadius:14, padding:20
    }}>
      <div style={{
        display:'flex', justifyContent:'space-between',
        alignItems:'center', marginBottom:16,
        paddingBottom:12, borderBottom:'1px solid #E2E8F0'
      }}>
        <span style={{ fontSize:'0.875rem', fontWeight:700, color:'#1E293B' }}>
          {title}
        </span>
        {onAdd && (
          <button onClick={onAdd} style={{
            display:'flex', alignItems:'center', gap:4,
            padding:'6px 12px',
            background:'rgba(14,165,233,0.1)',
            border:'1px solid rgba(14,165,233,0.2)',
            borderRadius:7, color:'#0EA5E9',
            fontSize:'0.72rem', cursor:'pointer',
            fontFamily:"'Cairo',sans-serif"
          }}>
            <Plus size={12}/> إضافة
          </button>
        )}
      </div>
      {children}
    </div>
  )
}
```

---

### نمط رأس الصفحة المشترك

كل صفحة إدارة موقع تحتوي:

صف أفقي — `justify-content: space-between`:

يمين:
- العنوان — Cairo Black 900 — 22px — `#1E293B`
- النص الفرعي — Cairo Regular 400 — 12px — `#64748B`

يسار:
- زر معاينة `Eye`:
  - الخلفية: `rgba(14,165,233,0.1)`
  - الحدود: 1px solid `rgba(14,165,233,0.3)`
  - الزوايا: `radius-lg`
  - اللون: `#0EA5E9`
  - يفتح الصفحة المقابلة في تبويب جديد

- زر حفظ:
  - الحالة العادية: `linear-gradient(135deg, #0EA5E9, #38BDF8)` + أبيض
  - النجاح: `rgba(0,217,126,0.15)` + حدود خضراء + "✓ تم الحفظ"

---

# 4.14 — `HeroManager` إدارة قسم البطل

---

## الوصف العام

صفحة تُتيح تعديل كل محتوى قسم الـ Hero في الصفحة الرئيسية — النصوص والأزرار والبيانات المالية العائمة والإحصائيات وشارات الثقة.

---

## العنوان والنص الفرعي

- "إدارة القسم الرئيسي" / "Manage Hero Section"
- "Hero Section • شارات الثقة • الإحصائيات"

---

## شريط التبويبات الداخلي

3 تبويبات:

| الإيموجي | العربي | الإنجليزي | المفتاح |
|---|---|---|---|
| 🦸 | قسم البطل | Hero Section | hero |
| 🛡️ | شارات الثقة | Trust Badges | badges |
| 📊 | الإحصائيات | Statistics | stats |

---

## تبويب قسم البطل 🦸

---

### بطاقة الشارة العلوية 🏷️

**العنوان:** "🏷️ الشارة العلوية" / "🏷️ Top Badge"

حقل واحد:
- "نص الشارة (الشريط الأعلى)" / "Badge Text (Top Strip)"
- `Field` مكوّن

---

### بطاقة النصوص الرئيسية 📝

**العنوان:** "📝 النصوص الرئيسية"

`display: grid` — `grid-template-columns: 1fr 1fr` — `gap: 12px`

| الحقل | التسمية العربية | التسمية الإنجليزية |
|---|---|---|
| typewriterText | الكلمة المتحولة (Typewriter) | Typewriter Word |
| line2 | السطر الثاني | Second Line |
| line3 | السطر الثالث (الوصف المختصر) — عمودين | Third Line (Brief Description) |
| description | الوصف الطويل (الفقرة) — عمودين — textarea rows=3 | Long Description |

---

### بطاقة أزرار CTA 🔘

**العنوان:** "🔘 أزرار الاستدعاء (CTA)"

`display: grid` — `grid-template-columns: 1fr 1fr` — `gap: 12px`

| الحقل | التسمية |
|---|---|
| btn1Text | نص الزر الأول |
| btn1Link | رابط الزر الأول |
| btn2Text | نص الزر الثاني |
| btn2Link | رابط الزر الثاني |

---

### بطاقة البيانات المالية العائمة 💼

**العنوان:** "💼 بيانات المحفظة العائمة"

`display: grid` — `grid-template-columns: 1fr 1fr 1fr 1fr` — `gap: 12px`

| الحقل | التسمية |
|---|---|
| portfolioValue | قيمة المحفظة |
| portfolioChange | التغيير |
| floatingCard1Symbol | البطاقة العائمة 1 (رمز) |
| floatingCard1Change | البطاقة العائمة 1 (نسبة) |
| floatingCard2Symbol | البطاقة العائمة 2 (رمز) |
| floatingCard2Change | البطاقة العائمة 2 (نسبة) |

---

## تبويب شارات الثقة 🛡️

---

### بطاقة Trust Badges

**العنوان:** "🛡️ شارات الثقة (Trust Badges)"

قائمة عمودية — `gap: 10px`

**كل شارة:**

`display: grid` — `grid-template-columns: 60px 1fr 80px` — `gap: 12px` — `align-items: center`
الخلفية: `#F8FAFC`
الحدود: `#E2E8F0`
الزوايا: `radius-xl`
الـ padding: 10px 14px

العمود الأول — حقل الأيقونة:
- `input text`
- الـ padding: 8px
- الخلفية: شفافة
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-md`
- `font-size: 1.3rem` — `text-align: center`
- `outline: none`

العمود الثاني — حقل النص:
- `input text`
- نفس التصميم

العمود الثالث — Toggle الإظهار:
- `display: flex` — `align-items: center` — `justify-content: center`
- مكوّن Toggle

**زر إضافة شارة:**
- عرض كامل
- الـ padding: 9px
- الخلفية: `rgba(14,165,233,0.06)`
- الحدود: 1px dashed `rgba(14,165,233,0.3)`
- الزوايا: `radius-xl`
- "+ إضافة شارة" / "+ Add Badge"
- Cairo Regular 400 — 12px — `#0EA5E9`

---

## تبويب الإحصائيات 📊

---

### بطاقة الإحصائيات

**العنوان:** "📊 إحصائيات القسم الرئيسي"

قائمة عمودية — `gap: 10px`

**كل إحصائية:**

`display: grid` — `grid-template-columns: 60px 80px 1fr 100px 80px 80px` — `gap: 10px`
الخلفية + الحدود + الزوايا + الـ padding نفس شارات الثقة

الأعمدة:
1. حقل البادئة (prefix) — `font-family: monospace` — `text-align: center` — لون `#0EA5E9`
2. حقل القيمة (number) — `type="number"` — `text-align: center`
3. حقل التسمية (label) — نص عادي
4. حقل اللاحقة (suffix) — monospace — مركزي
5. حقل المدة (duration ms) — رقم — مركزي
6. Toggle الإظهار

**صف تسميات الأعمدة:**
`display: grid` — نفس columns
- بادئة / قيمة / تسمية / لاحقة / مدة (ms) / ظاهر
- `font-size: 0.62rem` — `#94A3B8` — `font-weight: 600` — `text-align: center`

---

## السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| **تحميل** | `getSettings()` — يستخرج `hero_data`, `trust_badges`, `site_stats` |
| **حفظ** | `saveSettings({ hero_data, trust_badges, site_stats })` |
| **معاينة** | `window.open('/', '_blank')` |
| **إضافة شارة** | `setBadges([...badges, {id:Date.now(), icon:'🌟', text:'شارة جديدة', visible:true, order:n+1}])` |

---
---

# 4.15 — `ServicesManager` إدارة الخدمات

---

## الوصف العام

صفحة تُتيح إنشاء وتعديل وحذف خدمات ثروة كابيتال الظاهرة في الموقع مع التحكم الكامل في محتوى كل خدمة.

---

## العنوان والنص الفرعي

- "إدارة الخدمات" / "Services Management"
- `"${services.length} خدمة — ${services.filter(s=>s.visible).length} ظاهرة"`

---

## شبكة الإحصائيات الأربع

| الإيموجي | التسمية | القيمة |
|---|---|---|
| 📋 | إجمالي الخدمات | services.length |
| 👁️ | ظاهرة | الظاهرة |
| 🙈 | مخفية | المخفية |
| ✅ | ميزات إجمالية | مجموع كل features |

---

## شبكة بطاقات الخدمات

`display: grid` — `grid-template-columns: 1fr 1fr` — `gap: 16px`

---

### تصميم كل بطاقة خدمة

**الإطار:**
- الخلفية: `#FFFFFF`
- الحدود: 1px solid (مرئية: `#E2E8F0` — مخفية: `rgba(203,213,225,0.6)`)
- الزوايا: `radius-xl`
- الـ padding: 20px
- `display: flex` — `flex-direction: column` — `gap: 14px`
- `opacity: visible ? 1 : 0.6`

**الصف العلوي:**

صف أفقي — `align-items: center` — `gap: 12px`

مربع الأيقونة:
- 48px × 48px — `radius-xl`
- الخلفية: `linear-gradient(135deg, rgba(14,165,233,0.15), rgba(14,165,233,0.05))`
- الحدود: 1px solid `rgba(14,165,233,0.2)`
- `display: flex` — `align-items: center` — `justify-content: center`
- الإيموجي: 24px

عمود المعلومات:
- `flex: 1`
- عنوان الخدمة / العنوان الفرعي

Toggle + نص الحالة:
- `display: flex` — `flex-direction: column` — `gap: 4px` — `align-items: flex-end`
- نص: "ظاهر" / "مخفي" — 10px — `#059669` أو `#94A3B8`

**شبكة البيانات:**

`display: grid` — `grid-template-columns: 1fr 1fr 1fr` — `gap: 8px`

3 بطاقات صغيرة:

| البطاقة | التسمية | اللون |
|---|---|---|
| العائد | العائد المتوقع | `#3B82F6` |
| المخاطر | مستوى المخاطر | يتغير حسب النص |
| الحد الأدنى | الحد الأدنى للاستثمار | `#0EA5E9` |

كل بطاقة:
- الخلفية: `#F8FAFC`
- الزوايا: `radius-lg`
- الـ padding: 8px 10px
- `text-align: center`
- التسمية: 9px — `#94A3B8`
- القيمة: JetBrains Mono Bold — 12px — لون البطاقة — `font-family: monospace`

**قائمة المميزات:**

- التسمية: "المميزات ([عدد])" / "Features ([count])" — 10px — `#94A3B8` — `margin-bottom: 6px`
- `display: flex` — `flex-wrap: wrap` — `gap: 4px`

كل ميزة:
- الخلفية: `rgba(203,213,225,0.8)`
- الزوايا: `radius-sm`
- الـ padding: 2px 7px
- "✅ [نص الميزة]"
- Cairo Regular 400 — 10px — `#1E293B`

إذا > 4 مميزات: "+X" — `#64748B`

**شريط الإجراءات:**

`display: flex` — `gap: 6px` — `border-top: 1px solid #E2E8F0` — `padding-top: 12px`

زر تعديل:
- `flex: 1`
- الخلفية: `rgba(14,165,233,0.1)`
- الحدود: `rgba(14,165,233,0.2)`
- الزوايا: `radius-md`
- أيقونة `Edit` + "تعديل" / "Edit"
- `#0EA5E9` — 11px

زر إظهار/إخفاء:
- 32px × 32px
- صاعد: `rgba(107,132,168,0.1)` + `EyeOff` — `#94A3B8`
- نازل: `rgba(0,217,126,0.1)` + `Eye` — `#00D97E`

زر حذف:
- 32px × 32px
- `rgba(255,69,96,0.1)` + `Trash2` — `#FF4560`

---

## Modal تعديل الخدمة

**الإطار:**
- العرض: 680px
- الـ max-height: 90vh
- overflow-y: auto

**رأس الـ Modal:**
- "خدمة جديدة" أو "تعديل الخدمة"
- زر `X`

**محتوى النموذج:**

`display: flex` — `flex-direction: column` — `gap: 16px`

**الصف الأول:**

`display: grid` — `grid-template-columns: 80px 1fr 1fr` — `gap: 12px`

- حقل الإيموجي — `text-align: center`
- حقل عنوان الخدمة
- حقل العنوان الفرعي

**حقل الوصف:** textarea — 3 صفوف

**الصف الثاني:**

`display: grid` — `grid-template-columns: 1fr 1fr 1fr` — `gap: 12px`

- معدل العائد المتوقع
- مستوى المخاطر
- الحد الأدنى للاستثمار

**قسم المميزات:**

label: "المميزات" — `margin-bottom: 8px`

قائمة عمودية — `gap: 6px`

كل ميزة:
- `display: flex` — `gap: 6px`
- `input text` — `flex: 1` — الحدود + الزوايا المعتادة
- زر حذف `X`:
  - 32px × 32px
  - `rgba(255,69,96,0.1)` + `#FF4560`

زر إضافة ميزة:
- عرض كامل
- `rgba(14,165,233,0.06)` + `1px dashed rgba(14,165,233,0.3)`
- "+ إضافة ميزة"

**شريط الإظهار:**

`display: flex` — `justify-content: space-between` — `padding: 12px 0` — `border-top: 1px solid #E2E8F0`

- "إظهار الخدمة في الموقع" / "Show Service on Website"
- Toggle

**زر الحفظ:** "💾 حفظ الخدمة" — `gradient-blue` — عرض كامل

---

## السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| **تحميل** | `getServices()` |
| **إنشاء** | `createService(svc)` |
| **تعديل** | `updateService(id, svc)` |
| **حذف** | `deleteService(id)` مباشرة |
| **Toggle** | `updateService(id, { visible })` |
| **معاينة** | `window.open('/services', '_blank')` |

---
---

# 4.16 — `MarketsManager` إدارة الأسواق

---

## الوصف العام

صفحة إدارة بيانات الأسواق المالية الظاهرة في الموقع — الأصول المالية والشريط المتحرك والفئات.

---

## العنوان والنص الفرعي

- "إدارة الأسواق" / "Markets Management"
- "الأصول المالية • الشريط المتحرك • الفئات"

---

## شريط التبويبات

3 تبويبات:

| الإيموجي | العربي | المفتاح |
|---|---|---|
| 📊 | الأصول | assets |
| 📡 | الشريط المتحرك | ticker |
| 🏷️ | الفئات | categories |

---

## تبويب الأصول 📊

---

### شريط فلتر الفئات

`display: flex` — `gap: 6px` — `flex-wrap: wrap`

أزرار دائرية للفئات المتاحة + "الكل"

---

### جدول الأصول

**رأس الجدول (8 أعمدة):**

| العمود | العربي |
|---|---|
| الأصل | Asset |
| الرمز | Symbol |
| السعر | Price |
| التغيير | Change |
| الحجم | Volume |
| الفئة | Category |
| الظهور | Visibility |
| الإجراءات | Actions |

**الأصول المطوية (عند التعديل):**
الصف يبقى لكن يتحول لحقول تعديل inline للـ Ticker — أما للأصول تفتح Modal.

---

### Modal تعديل الأصل

**الإطار:** 560px

**شبكة الحقول (عمودان):**

| الحقل | التسمية |
|---|---|
| name | اسم الأصل |
| symbol | الرمز (Symbol) |
| price | السعر |
| change | التغيير % — `input number step=0.1` |
| volume | حجم التداول |
| marketCap | القيمة السوقية |
| category | الفئة — `select` |
| visible | Toggle الإظهار |

---

## تبويب الشريط المتحرك 📡

---

### Header الجدول

- `"📡 الشريط المتحرك — ${tickers.filter(t=>t.visible).length} ظاهر"`
- "يُحدّث تلقائياً كل 30 ثانية"

---

### جدول الـ Ticker

**6 أعمدة:** الرمز / السعر / التغيير % / الاتجاه / الظهور / الإجراءات

**التعديل مباشرة في الصف:**

عند الضغط على `Edit`:
- خلايا الصف تتحول لـ `input` مع حدود `border-gold`
- آخر عمود: زر "حفظ" (أخضر) + زر `X` (مغلق)

عند الحفظ:
- `saveTicker(editTicker)` → `setTickers` + `saveAll()`
- `setEditTicker(null)`

---

### زر إضافة للشريط

رأس الصفحة يسار:
- "+ إضافة للشريط" / "+ Add to Ticker"
- عند الضغط: يضيف `{id:Date.now(), symbol:'NEW', price:'0', change:0, dir:'up', visible:true, order:n+1}`

---

## تبويب الفئات 🏷️

---

### قائمة الفئات

`display: flex` — `flex-direction: column` — `gap: 12px`

**كل فئة:**

- الخلفية: `#FFFFFF`
- الحدود: `#E2E8F0`
- الزوايا: `radius-xl`
- الـ padding: 12px 16px
- صف أفقي

اسم الفئة — `flex: 1`
عدد الأصول — `${assets.filter(a=>a.category===c.name).length} أصل`
Toggle الإظهار
نص الحالة: "ظاهر" / "مخفي"

---

### زر إضافة فئة

- الخلفية: `rgba(14,165,233,0.06)`
- الحدود: `1px dashed rgba(14,165,233,0.3)`
- "+ إضافة فئة"
- عند الضغط: `setCategories([...categories, {id:Date.now(), name:'فئة جديدة', visible:true, order:n+1}])`

---

## السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| **تحميل** | `getSettings()` → `market_assets`, `market_tickers`, `market_categories` |
| **حفظ** | `saveAll()` يحفظ الـ 3 بالتوازي |
| **حفظ تلقائي** | بعد كل `toggle` أو `del` أو `saveTicker` |
| **معاينة** | `window.open('/markets', '_blank')` |

---
---

# 4.17 — `FAQManager` إدارة الأسئلة الشائعة

---

## الوصف العام

صفحة إدارة أسئلة قسم FAQ في الموقع مع نظام تصنيف وأقسام.

---

## العنوان والنص الفرعي

- "إدارة الأسئلة الشائعة" / "FAQ Management"
- `"${faqs.length} سؤال في ${cats.length} قسم"`

---

## شبكة الإحصائيات

4 بطاقات:

| الإيموجي | التسمية | القيمة |
|---|---|---|
| ❓ | إجمالي الأسئلة | faqs.length |
| ✅ | مفعّل | visible |
| 🙈 | مخفي | !visible |
| 📂 | الأقسام | cats.length |

---

## شريط التبويبات

| الإيموجي | العربي | المفتاح |
|---|---|---|
| ❓ | الأسئلة | faqs |
| 📂 | الأقسام | categories |

---

## تبويب الأسئلة ❓

---

### شريط فلتر الأقسام

`display: flex` — `gap: 6px` — `flex-wrap: wrap`

- زر "الكل" + زر لكل قسم
- كل زر: اسم القسم + `(عدد الأسئلة)`
- النشط: `rgba(14,165,233,0.12)` + `rgba(14,165,233,0.3)`
- الخامل: شفاف + `#E2E8F0`

---

### قائمة الأسئلة — Accordion

`display: flex` — `flex-direction: column` — `gap: 8px`

**كل سؤال:**

**الإطار:**
- الخلفية: `#FFFFFF`
- الحدود: مرئي `#E2E8F0` — مخفي `rgba(203,213,225,0.6)`
- الزوايا: `radius-xl`
- overflow: hidden
- `opacity: visible ? 1 : 0.6`

**شريط السؤال:**

- الـ padding: 14px 16px
- `display: flex` — `align-items: center` — `gap: 12px`
- cursor: pointer — `user-select: none`
- عند الضغط: `setExpanded(expanded===faq.id ? null : faq.id)`

مربع الترتيب:
- 28px × 28px — `radius-lg`
- الخلفية: `rgba(14,165,233,0.1)`
- الترتيب — `#0EA5E9` — JetBrains Mono Bold — 11px

نص السؤال:
- `flex: 1`
- Cairo SemiBold 600 — 14px — `#1E293B`

Badge القسم:
- `#94A3B8` — `rgba(203,213,225,0.8)` — 10px
- `border-radius: 20px` — padding: 2px 8px

الأزرار:
- زر `Edit` — 26px × 26px — `#0EA5E9`
- Toggle مُدمج
- زر `Trash2` — `#FF4560`

`ChevronUp`/`ChevronDown` — 14px — `#64748B`

**محتوى الإجابة (عند الفتح):**

- `border-top: 1px solid rgba(203,213,225,0.6)`
- الـ padding: 0 16px 14px — padding-top: 12px
- Cairo Regular 400 — 13px — `#64748B`
- المسافة: 1.8

---

## تبويب الأقسام 📂

---

### بطاقة إضافة قسم جديد

**الإطار:**
- الخلفية: `#FFFFFF`
- الحدود: `#E2E8F0`
- الزوايا: `radius-xl`
- الـ padding: 16px

**العنوان:** "إضافة قسم جديد" / "Add New Category"

**النموذج:**

`display: flex` — `gap: 8px`

`input text`:
- placeholder: "اسم القسم..."
- الخلفية: `#F1F5F9`
- الحدود: `#E2E8F0`
- الزوايا: `radius-lg`
- `flex: 1`
- `onKeyDown: e.key==='Enter' && addCat()`

زر إضافة:
- الـ padding: 9px 18px
- `gradient-blue`
- "إضافة" / "Add"

---

### قائمة الأقسام الحالية

`display: flex` — `flex-direction: column` — `gap: 12px`

**كل قسم:**

- الخلفية: `#FFFFFF`
- الحدود: `#E2E8F0`
- الزوايا: `radius-xl`
- الـ padding: 12px 16px
- صف أفقي — `gap: 12px`

مربع ترقيم (i+1):
- 28px × 28px — `rgba(14,165,233,0.1)` — `#0EA5E9`

اسم القسم:
- `flex: 1`
- Cairo SemiBold 600 — 14px — `#1E293B`

عدد الأسئلة:
- `"${faqs.filter(f=>f.categoryId===c.id).length} سؤال"`
- `#64748B` — 12px

Toggle الإظهار

زر حذف `Trash2` — 26px × 26px — `#FF4560`

---

## Modal تعديل السؤال

**الإطار:** 580px

**الحقول:**

قائمة منسدلة القسم:
- `select` بكل الأقسام

حقل السؤال:
- `input text` — `font-weight: 600`
- placeholder: "اكتب السؤال هنا..."

حقل الإجابة:
- `textarea` — 4 صفوف

شريط الإظهار:
- Toggle + "إظهار السؤال في الموقع"

زر الحفظ: "💾 حفظ السؤال" — `gradient-blue`

---

## السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| **تحميل** | `getFAQs()` |
| **إنشاء** | `createFAQ(f)` |
| **تعديل** | `updateFAQ(f.id, f)` |
| **حذف** | `deleteFAQ(id)` مباشرة |
| **Toggle** | `updateFAQ(id, { visible })` |
| **Accordion** | سؤال واحد مفتوح |
| **معاينة** | `window.open('/faq', '_blank')` |

---
---

# 4.18 — `TestimonialsManager` إدارة الشهادات

---

## الوصف العام

صفحة إدارة شهادات العملاء الظاهرة في الموقع.

---

## العنوان والنص الفرعي

- "إدارة الشهادات والتقييمات" / "Testimonials Management"
- `"${items.length} شهادة — متوسط ${avgRating} ⭐"`

---

## شبكة الإحصائيات

4 بطاقات:

| الإيموجي | التسمية | القيمة |
|---|---|---|
| 💬 | إجمالي الشهادات | items.length |
| ✅ | ظاهرة | visible |
| ⭐ | تقييم 5 نجوم | rating===5 |
| 📊 | متوسط التقييم | avgRating |

```javascript
avgRating = items.length 
  ? (items.reduce((s,i)=>s+i.rating,0)/items.length).toFixed(1) 
  : '0.0'
```

---

## شبكة بطاقات الشهادات

`display: grid` — `grid-template-columns: 1fr 1fr` — `gap: 16px`

---

### تصميم كل بطاقة

**الإطار:**
- الخلفية: `#FFFFFF`
- الحدود: مرئي `#E2E8F0` — مخفي `rgba(203,213,225,0.6)`
- الزوايا: `radius-xl`
- الـ padding: 20px
- `display: flex` — `flex-direction: column` — `gap: 14px`
- `opacity: visible ? 1 : 0.6`

**الصف العلوي:**

صف أفقي — `gap: 12px`

Avatar:
- 48px × 48px — `radius-full`
- الخلفية: `linear-gradient(135deg, rgba(14,165,233,0.2), rgba(14,165,233,0.05))`
- الحدود: 1px solid `rgba(14,165,233,0.2)`
- الحرف الأول / "?" — Cairo Bold 800 — 19px — `#0EA5E9`

عمود المعلومات:
- `flex: 1`
- الاسم — Cairo Bold 700 — 14px
- الوظيفة + المدينة — Cairo Regular 400 — 11px — `#64748B`

Toggle الإظهار

**شريط النجوم:**

`display: flex` — `gap: 2px`

5 أيقونات `Star`:
- مملوءة: `fill="#0EA5E9"` + `color="#0EA5E9"` — 14px
- فارغة: `fill="transparent"` + `color="rgba(203,213,225,0.8)"` — 14px

**نص الشهادة:**

- `font-size: 13px` — Cairo Regular 400 — `#64748B`
- المسافة: 1.8
- `flex: 1`
- `"${item.text}"` — بعلامتي اقتباس

**شريط الإجراءات:**

`display: flex` — `gap: 6px` — `border-top: 1px solid #E2E8F0` — `padding-top: 12px`

زر تعديل:
- `flex: 1`
- `rgba(14,165,233,0.1)` + `Edit` + "تعديل"

زر حذف:
- 32px × 32px — `rgba(255,69,96,0.1)` + `Trash2`

---

## Modal تعديل الشهادة

**الإطار:** 560px

**الحقول:**

`display: grid` — `grid-template-columns: 1fr 1fr` — `gap: 12px`

- الاسم الكامل
- المدينة

الوظيفة — عرض عمودين كامل

نص الشهادة — textarea 4 صفوف — عرض كامل

قسم التقييم:
- label: "التقييم" — `margin-bottom: 8px`
- مكوّن `StarRating`:

```jsx
function StarRating({ value, onChange }) {
  return (
    <div style={{ display:'flex', gap:4 }}>
      {[1,2,3,4,5].map(n => (
        <button key={n} onClick={()=>onChange(n)} style={{
          background:'none', border:'none', cursor:'pointer',
          padding:0, fontSize:'1.2rem',
          color: n<=value ? '#0EA5E9' : 'rgba(203,213,225,0.8)',
          transition:'color 0.2s'
        }}>★</button>
      ))}
    </div>
  )
}
```

شريط الإظهار: Toggle + نص

زر الحفظ: "💾 حفظ الشهادة"

---
---

# 4.19 — `AboutManager` إدارة صفحة من نحن

---

## الوصف العام

صفحة إدارة محتوى صفحة "من نحن" بكل أقسامها — الخط الزمني، القيم، الفريق، كيف نعمل، الإحصائيات.

---

## العنوان والنص الفرعي

- "صفحة من نحن" / "About Page"
- "التاريخ • القيم • لماذا نحن • كيف نعمل"

---

## شريط التبويبات

5 تبويبات:

| الإيموجي | العربي | المفتاح |
|---|---|---|
| 🕐 | التاريخ | timeline |
| 💎 | القيم | values |
| 🏆 | لماذا نحن | why |
| ⚙️ | كيف نعمل | how |
| 📊 | إحصائيات | stats |

---

## مكوّن `ItemCard` المشترك

يُستخدم في كل التبويبات:

```jsx
function ItemCard({ type, id, title, sub, icon, visible, onEdit }) {
  return (
    <div style={{
      display:'flex', alignItems:'center', gap:12,
      padding:'12px 14px', background:'#F8FAFC',
      borderRadius:10, border:'1px solid #E2E8F0',
      opacity: visible ? 1 : 0.5
    }}>
      {icon && <span style={{ fontSize:'1.3rem', flexShrink:0 }}>{icon}</span>}
      <div style={{ flex:1 }}>
        <div style={{ fontSize:'0.82rem', fontWeight:600, color:'#1E293B' }}>
          {title || '(بدون عنوان)'}
        </div>
        <div style={{ fontSize:'0.7rem', color:'#64748B', marginTop:2 }}>{sub}</div>
      </div>
      <div style={{ display:'flex', gap:6, alignItems:'center' }}>
        <Toggle on={visible} onChange={()=>toggleItem(type, id)}/>
        <button onClick={onEdit} style={{ /* Edit button */ }}><Edit size={11}/></button>
        <button onClick={()=>del(type, id)} style={{ /* Delete button */ }}><Trash2 size={11}/></button>
      </div>
    </div>
  )
}
```

---

## تبويب التاريخ 🕐

**بطاقة SectionCard:**
- العنوان: "🕐 أحداث التاريخ" / "🕐 Historical Events"
- زر "إضافة" في الرأس

**القائمة:** عمودية — `gap: 8px`

كل حدث: `ItemCard` مع:
- title: عنوان الحدث
- sub: `"${year} — ${description.slice(0,60)}..."`

---

## تبويب القيم 💎

**بطاقة SectionCard:**
- العنوان: "💎 القيم الجوهرية"

**الشبكة:** `grid-template-columns: 1fr 1fr` — `gap: 10px`

---

## تبويب لماذا نحن 🏆

**بطاقة SectionCard:**
- "🏆 لماذا تختارنا"

**الشبكة:** نفس القيم

---

## تبويب كيف نعمل ⚙️

**بطاقة SectionCard:**
- "⚙️ كيف نعمل"

**القائمة:** عمودية

كل خطوة: `ItemCard` مع:
- title: `"الخطوة ${step}: ${title}"`

---

## تبويب الإحصائيات 📊

**بطاقة SectionCard:**
- "📊 إحصائيات صفحة من نحن"

**الشبكة:** `grid-template-columns: repeat(2, 1fr)` — `gap: 10px`

**كل إحصائية** (تصميم مختلف):

`display: flex` — `align-items: center` — `gap: 12px`
الخلفية + الحدود + padding

- إيموجي الإحصائية — 29px
- عمود:
  - القيمة — JetBrains Mono Black — 18px — `#0EA5E9`
  - التسمية — 11px — `#64748B`
- Toggle الإظهار
- زر Edit
- زر Trash2

---

## Modal التعديل الموحد

نافذة واحدة تتكيف حسب النوع:

| النوع | الحقول |
|---|---|
| timeline | السنة + العنوان + الوصف (textarea) |
| value/feature | الأيقونة + العنوان + الوصف |
| step | رقم الخطوة + الأيقونة + العنوان + الوصف |
| stat | الأيقونة + القيمة + التسمية |

**مشترك في كل الأنواع:**
- Toggle "إظهار في الموقع"
- زر "💾 حفظ"

---

## السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| **تحميل** | `getSettings()` → `about_timeline`, `about_values`, etc. |
| **حفظ** | `saveSettings()` بكل الأقسام الخمسة |
| **الحفظ التلقائي** | بعد كل `saveModal` |
| **معاينة** | `window.open('/about', '_blank')` |

---
---

# 4.20 — `SiteDesign` التصميم والتنقل

---

## الوصف العام

صفحة إدارة هيكل الموقع — روابط التنقل الرئيسية والفوتر والأزرار العائمة وإعدادات SEO.

---

## العنوان والنص الفرعي

- "تصميم الموقع والتنقل" / "Site Design & Navigation"
- "القائمة الرئيسية • الفوتر • الأزرار العائمة"

---

## شريط التبويبات

4 تبويبات:

| الإيموجي | العربي | المفتاح |
|---|---|---|
| 🧭 | القائمة | nav |
| 🦶 | الفوتر | footer |
| ⚡ | عائمة | floating |
| 🌐 | SEO | seo |

---

## تبويب القائمة 🧭

---

### بطاقة القائمة الرئيسية

**رأس البطاقة مع زر "+ رابط جديد"**

**قائمة الروابط:**

`display: flex` — `flex-direction: column` — `gap: 8px`

**كل رابط:**

`display: grid` — `grid-template-columns: 28px 1fr 160px 80px 60px 80px` — `gap: 10px`
الخلفية: `#F8FAFC` + الحدود + الزوايا
`opacity: visible ? 1 : 0.5`

**الأعمدة:**

1. أيقونة `GripVertical` — 14px — `#64748B` — cursor: grab — للترتيب
2. عمود المعلومات:
   - النص — Cairo SemiBold 600 — 13px — `#1E293B`
   - الـ URL — JetBrains Mono Regular — 10px — `#64748B`
3. Badges:
   - إذا `hasMega`: "Mega Menu" — `rgba(59,130,246,0.1)` — `#3B82F6` — 10px
   - نوع الرابط — `rgba(203,213,225,0.8)` — `#64748B` — 10px
4. الأزرار:
   - زر `Edit` — 26px × 26px — `#0EA5E9`
   - زر `Trash2` — `#FF4560`
5. Toggle الإظهار
6. رقم الترتيب — JetBrains Mono — 11px — `#64748B` — `text-align: center`

---

## تبويب الفوتر 🦶

---

6 بطاقات SectionCard:

### بطاقة معلومات الشركة 🏢

`display: grid` — `grid-template-columns: 1fr 1fr` — `gap: 12px`

| الحقل | التسمية |
|---|---|
| companyName | اسم الشركة (عربي) |
| companyNameEn | اسم الشركة (إنجليزي) |
| description — عمودين | الوصف — textarea 2 صفوف |
| badge1 | شارة 1 (ترخيص) |
| badge2 | شارة 2 (معيار) |

---

### بطاقة معلومات التواصل 📞

| الحقل | التسمية |
|---|---|
| phone | رقم الهاتف |
| email | البريد الإلكتروني |
| address — عمودين | العنوان |
| workHours — عمودين | أوقات العمل — textarea |

---

### بطاقة التواصل الاجتماعي 📲

| الحقل | التسمية | placeholder |
|---|---|---|
| linkedin | LinkedIn | https://linkedin.com/... |
| twitter | Twitter / X | https://twitter.com/... |
| instagram | Instagram | https://instagram.com/... |
| youtube | YouTube | https://youtube.com/... |

---

### بطاقة الروابط القانونية 📋

| الحقل |
|---|
| privacyLink |
| termsLink |
| disclosuresLink |
| copyright — عمودين |

---

### بطاقة قسم CTA 🎯

| الحقل |
|---|
| ctaTitle — عمودين |
| ctaDesc — textarea — عمودين |
| ctaBtn1 |
| ctaBtn1Link |
| ctaBtn2 |
| ctaBtn2Link |

---

### بطاقة النشرة البريدية 📧

| الحقل |
|---|
| newsletterTitle — عمودين |

---

## تبويب الأزرار العائمة ⚡

---

3 بطاقات:

### بطاقة واتساب 💬

شريط التفعيل:
- `display: flex` — `justify-content: space-between`
- إيموجي 💬 + "تفعيل زر واتساب" + وصف صغير
- Toggle

`display: grid` — `grid-template-columns: 1fr 1fr` — `gap: 12px`

| الحقل | التسمية | placeholder |
|---|---|---|
| whatsapp | رقم واتساب (بدون +) | 97141234567 |
| whatsappText | نص الزر | تحدث معنا |

---

### بطاقة العودة للأعلى ⬆️

شريط التفعيل فقط:
- إيموجي ⬆️ + "تفعيل زر العودة للأعلى" + وصف
- Toggle

---

### بطاقة الكوكيز 🍪

شريط التفعيل:
- إيموجي 🍪 + Toggle

`Field`:
- "نص البانر" / "Banner Text"
- `value: cookieText` — `onChange: setCookieText`
- textarea — 2 صفوف

---

## تبويب SEO 🌐

---

3 بطاقات SectionCard:

### الصفحة الرئيسية 🏠

`display: flex` — `flex-direction: column` — `gap: 10px`

| التسمية | القيمة الافتراضية |
|---|---|
| العنوان (Title) | Golden Horizon Investments | استثمر بثقة |
| الوصف (Meta Description) | شركة استثمار رائدة في الخليج... |
| الكلمات المفتاحية | استثمار، أسهم، ذهب، عملات رقمية |

كل حقل:
- label — `margin-bottom: 4px`
- `input text` — `defaultValue` — الخلفية `#F8FAFC` — الحدود `#E2E8F0` — الزوايا `radius-lg`

---

### صفحة من نحن 📄

| التسمية |
|---|
| العنوان |
| الوصف |
| الكلمات المفتاحية |

---

### صفحة الخدمات 🛠

نفس الهيكل

---

## Modal تعديل رابط القائمة

**الإطار:** 500px

**الحقول:**

`display: grid` — `grid-template-columns: 1fr 1fr` — `gap: 12px`

| الحقل | التسمية | النوع |
|---|---|---|
| label | النص | input |
| url | الرابط | input |
| type | النوع | select: داخلي/خارجي |
| target | الفتح في | select: نفس التبويب/جديد |

`display: flex` — `gap: 16px`:
- Toggle Mega Menu + نص
- Toggle ظاهر + نص

زر: "💾 حفظ الرابط"

---

## السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| **تحميل** | `getSettings()` → nav_links, footer, float settings |
| **حفظ** | `saveSettings()` بكل الحقول |
| **معاينة** | `window.open('/', '_blank')` |
| **Drag & Drop** | `GripVertical` — يمكن ربطه بـ `dnd-kit` |

---
---

# 4.21 — `PrivacyPolicyManager` سياسة الخصوصية

---

## الوصف العام

صفحة بسيطة لتحرير نص سياسة الخصوصية مع معاينة فورية.

---

## العنوان والنص الفرعي

- "إدارة سياسة الخصوصية" / "Privacy Policy Management"
- "النص الذي يظهر للزوار عند الضغط على 'سياسة الخصوصية' في تذييل الموقع"

---

## الأزرار

3 أزرار:

**زر المعاينة/التعديل:**
- النشط: الخلفية `rgba(59,130,246,0.1)` + `#3B82F6`
- الخامل: شفاف + `#64748B`
- أيقونة `Eye`
- "معاينة" / "تعديل"

**زر الاستعادة:**
- شفاف + حدود `#E2E8F0`
- `#94A3B8`
- أيقونة `RotateCcw`
- "استعادة" / "Restore"
- عند الضغط: `confirm()` ثم `setText(DEFAULT_POLICY)`

**زر الحفظ:**

الحالة العادية:
- `linear-gradient(135deg, #0EA5E9, #38BDF8)` + أبيض
- أيقونة `Save`
- "حفظ التغييرات" / "Save Changes"

حالة النجاح (2.5 ثانية):
- `#00D97E`
- "✅ تم الحفظ!" / "✅ Saved!"

---

## بانر المعلومات

- الخلفية: `rgba(14,165,233,0.06)`
- الحدود: `rgba(14,165,233,0.2)`
- الزوايا: `radius-xl`
- الـ padding: 12px 16px
- `display: flex` — `align-items: flex-start` — `gap: 10px`

المحتوى:
- إيموجي ℹ️ — 16px — `flex-shrink: 0` — `margin-top: 1px`
- النص: "التغييرات التي تحفظها هنا تظهر فوراً للزوار عند الضغط على رابط 'سياسة الخصوصية' في تذييل الموقع. لا تحتاج إعادة تشغيل." / "Changes you save here appear immediately to visitors when they click the 'Privacy Policy' link in the website footer. No restart needed."
- Cairo Regular 400 — 13px — `#0EA5E9`
- المسافة: 1.7

---

## وضع التعديل (الافتراضي)

**بطاقة المحرر:**

- الخلفية: `#FFFFFF`
- الحدود: `#E2E8F0`
- الزوايا: `radius-xl`
- overflow: hidden

**Header المحرر:**

`display: flex` — `align-items: center` — `gap: 8px`
الخلفية: `#F8FAFC` — الحد السفلي: `#E2E8F0`
الـ padding: 10px 16px

3 دوائر ملونة (macOS style):
- 10px × 10px — `radius-full`
- `#FF5F57` (أحمر)
- `#FEBC2E` (أصفر)
- `#28C840` (أخضر)

نص: "محرر سياسة الخصوصية" / "Privacy Policy Editor"
- Cairo Regular 400 — 12px — `#64748B`
- `margin-right: 8px`

**`textarea` المحرر:**

- `value: text` — `onChange: e => setText(e.target.value)`
- `dir: "rtl"`
- `width: 100%` — `min-height: 520px`
- الـ padding: 24px
- الخلفية: `#FEFEFE`
- الحدود: بلا — `outline: none`
- Cairo Regular 400 — 14px — `#1E293B`
- المسافة: 2.0
- `resize: vertical`
- `box-sizing: border-box`
- placeholder: "اكتب نص سياسة الخصوصية هنا..."

**Footer المحرر:**

`border-top: 1px solid #E2E8F0` — `padding: 8px 16px`
الخلفية: `#F8FAFC`

`display: flex` — `justify-content: space-between`

- `"${text.length} حرف"` / `"${text.length} characters"` — `#94A3B8` — 11px
- `"${text.split('\\n').length} سطر"` / `"${text.split('\\n').length} lines"` — `#94A3B8` — 11px

---

## وضع المعاينة

**بطاقة المعاينة:**

- الخلفية: `#FFFFFF`
- الحدود: `#E2E8F0`
- الزوايا: `radius-xl`
- الـ padding: 32px

`max-width: 720px` — `margin: 0 auto`

**رأس المعاينة:**

- "سياسة الخصوصية" / "Privacy Policy"
- Cairo Black 900 — 21px — `#1E293B`
- الـ margin-bottom: 20px
- الـ padding-bottom: 12px
- `border-bottom: 2px solid #E2E8F0`

**النص:**

- `font-size: 0.88rem`
- المسافة: 2.0
- `#475569`
- `white-space: pre-wrap`
- النص يُعرض كما هو مع الحفاظ على المسافات والأسطر

---

## النص الافتراضي `DEFAULT_POLICY`

```
سياسة الخصوصية — ثروة كابيتال

آخر تحديث: يونيو 2026

1. جمع المعلومات
نقوم بجمع المعلومات التي تقدمها لنا مباشرةً عند التسجيل أو استخدام 
خدماتنا، بما يشمل: الاسم، البريد الإلكتروني، رقم الهاتف، والبيانات 
المالية اللازمة لإدارة محفظتك الاستثمارية.

2. استخدام المعلومات
تُستخدم معلوماتك الشخصية لأغراض تشغيل الخدمة، التواصل معك، 
تحسين تجربة المستخدم، والامتثال للمتطلبات القانونية والتنظيمية.

3. حماية البيانات
نلتزم بأعلى معايير حماية البيانات. يتم تشفير جميع المعلومات الحساسة 
ولا يتم مشاركتها مع أطراف ثالثة دون موافقتك الصريحة، إلا في 
حالات يقتضيها القانون.

4. ملفات تعريف الارتباط (Cookies)
نستخدم ملفات تعريف الارتباط لتحسين تجربة التصفح وتذكر تفضيلاتك. 
يمكنك إيقاف تشغيلها من إعدادات المتصفح، لكن ذلك قد يؤثر على 
بعض وظائف الموقع.

5. حقوقك
يحق لك في أي وقت طلب الاطلاع على بياناتك، تصحيحها، أو حذفها.
للتواصل: info@tharwahcapital.com

6. التعديلات
نحتفظ بحق تعديل هذه السياسة في أي وقت. سيتم إشعارك بأي 
تغييرات جوهرية عبر البريد الإلكتروني أو إشعار على المنصة.
```

---

## السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| **التحميل** | `getSettings()` → `settings[SETTING_KEY]` أو `DEFAULT_POLICY` |
| **الحفظ** | `saveSettings({ [SETTING_KEY]: text })` |
| **الاستعادة** | `confirm()` ثم `setText(DEFAULT_POLICY)` |
| **حالة التحميل** | نص "جاري التحميل..." — متمركز — `#64748B` |
| **وضع المعاينة/التعديل** | `setPreview(p => !p)` |

---
---

# 4.22 — `SubAdmins` إدارة المشرفين الفرعيين

---

## الوصف العام

صفحة إدارة المشرفين الفرعيين — إنشاء وتعديل وحذف حسابات Sub Admin مع عرض بيانات الدخول وإدارة الصلاحيات. متاحة للـ Super Admin فقط.

---

## العنوان والنص الفرعي

- "إدارة المشرفين" / "Admins Management"
- "أنشئ حسابات مشرفين فرعيين وحدد صلاحياتهم" / "Create sub-admin accounts and define their permissions"

---

## الأزرار

**زر التحديث:**
- أيقونة `RefreshCw` + "تحديث" / "Refresh"

**زر إضافة مشرف:**
- أيقونة `UserPlus` + "إضافة مشرف جديد" / "Add New Admin"

---

## رسائل الحالة

**رسالة النجاح:**

`display: flex` — `align-items: center` — `gap: 10px`
الخلفية: `rgba(0,217,126,0.1)`
الحدود: `rgba(0,217,126,0.3)`
الزوايا: `radius-xl`
الـ padding: 12px 16px
الـ margin-bottom: 20px

- أيقونة `CheckCircle` — 16px — `#00A86B`
- النص: `success` — Cairo Regular 400 — 13px — `#00A86B`

**رسالة الخطأ (خارج Modal):**

نفس التصميم بـ `#FF4560` + أيقونة `AlertTriangle`

---

## جدول المشرفين

**الإطار:**
- الخلفية: `#F8FAFC`
- الحدود: 1px solid `#E2E8F0`
- الزوايا: `radius-xl`
- overflow: hidden

---

### رأس الجدول

7 أعمدة:

| العمود | العربي | الإنجليزي |
|---|---|---|
| 1 | الاسم | Name |
| 2 | البريد الإلكتروني | Email |
| 3 | كلمة المرور | Password |
| 4 | الصلاحيات | Permissions |
| 5 | الحالة | Status |
| 6 | تاريخ الإنشاء | Creation Date |
| 7 | إجراءات | Actions |

`min-width: 800px`

---

### حالة التحميل

`padding: 40px` — `text-align: center` — `#64748B` — "⏳ جارٍ التحميل..."

---

### حالة لا يوجد مشرفون

`padding: 40px` — متمركز

- إيموجي 👥 — 40px
- "لا يوجد مشرفون فرعيون حتى الآن" / "No sub-admins yet"
- Cairo Regular 400 — 14px — `#64748B`

---

### صفوف الجدول

**الحالة العادية:**
- الـ padding: 12px 14px
- الحد السفلي: `rgba(203,213,225,0.5)`

---

#### خلية الاسم (1)

`display: flex` — `align-items: center` — `gap: 10px`

Avatar 30px × 30px — `radius-full`:
- `linear-gradient(135deg, #0EA5E9, #38BDF8)`
- الحرف الأول — Cairo Bold 800 — 11px — أبيض

الاسم — Cairo SemiBold 600 — 14px — `#1E293B`

---

#### خلية البريد (2)

- `font-family: monospace`
- Cairo Regular 400 — 12px — `#475569`

---

#### خلية كلمة المرور (3)

**إذا توجد في `storedPasswords[sub.id]`:**

`display: flex` — `align-items: center` — `gap: 6px`

**العرض المقنّع:**

`span`:
- الخلفية: `#F1F5F9`
- الحدود: `#E2E8F0`
- الزوايا: `radius-lg`
- الـ padding: 3px 8px
- `max-width: 120px` — `overflow: hidden` — `text-overflow: ellipsis` — `white-space: nowrap`
- `font-family: monospace` — `font-size: 0.75rem` — `#1E293B`
- النص: `revealId === sub.id ? pw : '••••••••'`

زر الكشف:
- خلفية بلا — حدود بلا — cursor: pointer
- `#94A3B8` — `padding: 2px`
- عند hover: `#1E293B`
- أيقونة `Eye` أو `EyeOff` — 12px
- عند الضغط: `setRevealId(revealId===sub.id ? null : sub.id)`

زر النسخ:
- خلفية بلا — حدود بلا — cursor: pointer
- `#94A3B8` / `#00D97E` (بعد النسخ) — `padding: 2px`
- أيقونة `Copy` / `Check` — 12px
- عند الضغط: `copyPassword(sub.id, pw)`

**إذا لا توجد:**

- "— غير متاحة" / "— Not available"
- Cairo Regular 400 — 11px — `#94A3B8`

---

#### خلية الصلاحيات (4)

`display: flex` — `flex-wrap: wrap` — `gap: 4px`

كل صلاحية:
- الخلفية: `rgba(14,165,233,0.1)`
- الحدود: `rgba(14,165,233,0.2)`
- الزوايا: `radius-full`
- الـ padding: 2px 7px
- `font-size: 0.62rem` — Cairo SemiBold 600 — `#0EA5E9`
- `white-space: nowrap`

```javascript
const PERMISSION_OPTIONS = [
  { key: 'clients',      label: '👥 العملاء والحسابات' },
  { key: 'portfolios',   label: '💼 المحافظ الاستثمارية' },
  { key: 'transactions', label: '💳 العمليات والصفقات' },
  { key: 'messages',     label: '💬 الرسائل' },
  { key: 'content',      label: '📄 المحتوى' },
  { key: 'reports',      label: '📊 التقارير' },
]

const permLabel = (key) => PERMISSION_OPTIONS.find(p=>p.key===key)?.label ?? key

// عرض الصلاحيات
(sub.permissions && sub.permissions.length > 0 
  ? sub.permissions 
  : ['clients','portfolios','transactions']
).map(p => <span>permLabel(p)</span>)
```

---

#### خلية الحالة (5)

Badge:
- نشط: `rgba(0,217,126,0.1)` + `#00D97E` + حدود `rgba(0,217,126,0.3)`
- موقوف: `rgba(255,69,96,0.1)` + `#FF4560` + حدود `rgba(255,69,96,0.3)`
- `radius-full` — padding: 3px 10px
- Cairo Bold 700 — 11px
- "● نشط" / "● موقوف"

---

#### خلية التاريخ (6)

- `new Date(sub.created_at).toLocaleDateString('ar-SA')`
- Cairo Regular 400 — 12px — `#64748B`
- `white-space: nowrap`

---

#### خلية الإجراءات (7)

**الحالة العادية:**

`display: flex` — `gap: 6px`

زر التعديل:
- `display: flex` — `align-items: center` — `gap: 4px`
- الـ padding: 6px 10px
- الخلفية: `rgba(14,165,233,0.08)`
- الحدود: `rgba(14,165,233,0.2)`
- الزوايا: `radius-lg`
- أيقونة `Edit2` — 11px — `#0EA5E9`
- "تعديل" / "Edit" — 11px

زر الحذف:
- نفس التصميم بـ `#FF4560`
- أيقونة `Trash2`
- "حذف" / "Delete"

**حالة تأكيد الحذف (`deleteId===sub.id`):**

`display: flex` — `gap: 5px`

زر تأكيد:
- الـ padding: 5px 10px
- الخلفية: `rgba(255,69,96,0.15)`
- الحدود: `rgba(255,69,96,0.3)`
- الزوايا: `radius-lg`
- "تأكيد الحذف" / "Confirm Delete"
- Cairo Bold 700 — 11px — `#FF4560`
- عند الضغط: `handleDelete(sub.id)`

زر إلغاء:
- الخلفية: `#F1F5F9`
- الحدود: `#E2E8F0`
- "إلغاء" / "Cancel"
- `#475569`
- عند الضغط: `setDeleteId(null)`

---

## Modal إنشاء مشرف جديد

**الإطار:**
- `position: fixed` — `inset: 0` — `z-index: 1000`
- الخلفية Overlay: `rgba(0,0,0,0.4)`
- `display: flex` — `align-items: center` — `justify-content: center`

**البطاقة:**
- الخلفية: `#FFFFFF`
- الزوايا: `radius-2xl`
- الـ padding: 32px
- العرض: 480px — `max-width: 92vw`
- الظل: `0 20px 60px rgba(0,0,0,0.15)`
- `max-height: 90vh` — `overflow-y: auto`

**الرأس:**

`display: flex` — `justify-content: space-between` — `margin-bottom: 20px`

- "إضافة مشرف جديد" / "Add New Admin"
- Cairo Bold 800 — 18px — `#1E293B`

- زر `X`:
  - خلفية بلا — حدود بلا — cursor: pointer
  - `#94A3B8` — `size={18}`

**النموذج:**

`display: flex` — `flex-direction: column` — `gap: 14px`

**حقل الاسم:**

`display: block` — `font-size: 0.78rem` — `font-weight: 600` — `color: #475569` — `margin-bottom: 5px`

`position: relative`:
- أيقونة `Shield` — 14px — `#94A3B8` — `position: absolute` — `right: 12px` — `top: 50%` — `translateY(-50%)`
- `input text`
  - `width: 100%`
  - `padding: 10px 36px 10px 12px`
  - الحدود: 1px solid `#E2E8F0`
  - الزوايا: `radius-lg`
  - Cairo Regular 400 — 14px
  - `box-sizing: border-box` — `outline: none`

**حقل البريد:**
- نفس الهيكل — أيقونة `Mail`

**حقل كلمة المرور:**

`position: relative` — `display: flex` — `gap: 8px`

الحاوية الداخلية (`flex: 1` — `position: relative`):
- أيقونة `Lock` — يمين
- `input type={showPass ? 'text' : 'password'}`
  - `padding: 10px 36px 10px 36px`
- زر إظهار/إخفاء — يسار داخل الحقل

زر "توليد" خارج الحقل:
- الـ padding: 10px 12px
- الخلفية: `#F1F5F9`
- الحدود: `#E2E8F0`
- الزوايا: `radius-lg`
- "توليد" / "Generate"
- Cairo Regular 400 — 11px — `#475569`
- `white-space: nowrap`

```javascript
function generatePassword() {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#'
  let p = ''
  for (let i = 0; i < 10; i++) p += chars[Math.floor(Math.random() * chars.length)]
  setPassword(p)
  setShowPass(true)
}
```

**قسم الصلاحيات:**

label: "الصلاحيات" / "Permissions"

الحاوية:
- `display: flex` — `flex-direction: column` — `gap: 6px`
- الخلفية: `#F8FAFC`
- الحدود: `#E2E8F0`
- الزوايا: `radius-xl`
- الـ padding: 14px

6 خيارات Checkbox:

كل خيار (`label`):
- `display: flex` — `align-items: center` — `gap: 10px`
- cursor: pointer
- الـ padding: 6px 10px
- الزوايا: `radius-lg`
- محدد: الخلفية `rgba(14,165,233,0.08)` + الحدود `rgba(14,165,233,0.25)`
- خامل: الخلفية شفافة + الحدود شفافة

`input type="checkbox"`:
- 16px × 16px — cursor: pointer
- `accentColor: '#0EA5E9'`

نص الصلاحية:
- `font-size: 0.82rem`
- محدد: `#0EA5E9` + Cairo Bold 700
- خامل: `#475569` + Cairo Regular 400

**رسالة الخطأ:**

`color: '#FF4560'` — `font-size: 0.8rem`
`display: flex` — `align-items: center` — `gap: 6px`
أيقونة `AlertTriangle` — 13px

**الأزرار:**

`display: flex` — `gap: 10px` — `margin-top: 6px`

زر الإنشاء:
- `flex: 1` — `padding: 11px`
- `linear-gradient(135deg, #0EA5E9, #38BDF8)`
- الزوايا: `radius-lg`
- Cairo Bold 700 — 14px — أبيض
- `opacity: submitting ? 0.7 : 1`
- `cursor: submitting ? 'not-allowed' : 'pointer'`
- العادي: "إنشاء الحساب" / حالة التحميل: "⏳ جارٍ الإنشاء..."

زر الإلغاء:
- `flex: 1` — `padding: 11px`
- الخلفية: `#F1F5F9`
- الحدود: 1px solid `#E2E8F0`
- "إلغاء" / "Cancel"
- Cairo Bold 700 — 14px — `#475569`

---

## Modal تعديل المشرف

**الإطار:** 440px — نفس هيكل Modal الإنشاء

**الاختلافات:**

العنوان: "تعديل بيانات المشرف" / "Edit Admin Data"

**حقل الاسم الكامل:**
- نفس التصميم

**حقل البريد الإلكتروني:**
- نفس التصميم

**حقل كلمة المرور الجديدة:**

label: "كلمة المرور الجديدة" / "New Password"
`span style={{ color:'#94A3B8', fontWeight:400 }}`: "(اتركها فارغة للإبقاء على القديمة)" / "(leave empty to keep current)"

`position: relative`:
- أيقونة `Lock` — يمين
- `input type={showEditPass ? 'text' : 'password'}`
  - placeholder: "أدخل كلمة مرور جديدة"
- زر إظهار/إخفاء — يسار

**رسالة الخطأ داخل Modal:**

نفس تصميم رسالة الخطأ في Modal الإنشاء

**الأزرار:**

زر الحفظ: "💾 حفظ التعديلات" / "💾 Save Changes"
زر الإلغاء: "إلغاء"

---

## السلوكيات التقنية

| الميزة | التفاصيل |
|---|---|
| **تحميل** | `apiGetSubAdmins()` — `setList(subAdmins)` |
| **إنشاء** | `apiCreateSubAdmin({ name, email, password, permissions })` |
| **حفظ كلمة المرور** | `setStoredPasswords(prev=>({...prev,[subAdmin.id]:password}))` |
| **تعديل** | `apiUpdateSubAdmin(id, { name, email, password? })` |
| **حذف** | `apiDeleteSubAdmin(id)` + كتابة id في `tharwah_force_logout` |
| **نسخ كلمة المرور** | `navigator.clipboard.writeText(pw)` + `setCopiedId` |
| **كشف كلمة المرور** | `setRevealId` toggle |
| **تسجيل خروج إجباري** | `localStorage.setItem('tharwah_force_logout', JSON.stringify([...existing, id]))` |
| **التحقق** | اسم + بريد + كلمة مرور + صلاحية واحدة على الأقل |
| **تحقق البريد** | `/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)` |
| **Success Message** | 4-5 ثوان ثم تختفي |
| **الـ ARIA** | `role="dialog"` + `aria-label` |

---

> ✅ انتهى **4.13 Settings + 4.14-4.22 صفحات إدارة محتوى الموقع**
>
> ✅ انتهى **القسم الرابع كاملاً — لوحة تحكم المشرف**
>
> ✅ انتهى **التصميم الكامل للمنصة بكل أقسامه**
>
> هل تريد أي مراجعة أو إضافة لأي قسم؟ 🎯
