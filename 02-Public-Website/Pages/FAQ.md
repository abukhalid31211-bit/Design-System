# 2.8 — صفحة الأسئلة الشائعة `/faq`

---

## الوصف العام

صفحة تُجيب على أكثر الأسئلة شيوعاً في أذهان الزوار والمستثمرين المحتملين. مصممة لإزالة كل عوائق الثقة والتردد وتحويل الزائر المتسائل إلى عميل مُقتنع. التصميم يجعل البحث عن الإجابات سهلاً وممتعاً بدلاً من أن يكون مُرهقاً.

---

## الهيكل العام

```
┌─────────────────────────────────────────┐
│         2.8.1  Hero الأسئلة الشائعة    │
├─────────────────────────────────────────┤
│         2.8.2  حقل البحث الذكي         │
├─────────────────────────────────────────┤
│         2.8.3  شريط التصنيفات          │
├─────────────────────────────────────────┤
│   ┌──────────────────────┬───────────┐  │
│   │  2.8.4  قائمة        │  Sidebar  │  │
│   │  الأسئلة Accordion   │  مساعد   │  │
│   └──────────────────────┴───────────┘  │
├─────────────────────────────────────────┤
│         2.8.5  قسم لم تجد جوابك        │
└─────────────────────────────────────────┘
```

---

# 2.8.1 — Hero صفحة الأسئلة الشائعة

---

## الإطار العام

- الخلفية: `gradient-hero-light` في النهاري — `gradient-hero-dark` في الليلي
- الشبكة الهندسية الخلفية: نفس التصميم
- الـ padding العمودي: `space-28`
- المحتوى متمركز أفقياً

---

## المحتوى

**التسمية:**
- العربي: "مركز المساعدة"
- الإنجليزي: "HELP CENTER"
- نفس تنسيق التسميات — `gold-deep`

**العنوان H1:**
- العربي: "كيف يمكننا مساعدتك اليوم؟"
- الإنجليزي: "How Can We Help You Today?"
- Cairo Black 900 — 52px (موبايل: 34px)
- `text-primary`

**فقرة الوصف:**
- العربي: "وجدنا أن معظم المستثمرين لديهم نفس الأسئلة قبل اتخاذ قرار الاستثمار. جمعنا هنا إجابات واضحة وشفافة لكل ما قد يدور في ذهنك"
- الإنجليزي: "We found that most investors have the same questions before making an investment decision. We have gathered here clear and transparent answers to everything that may be on your mind"
- Cairo Regular 400 — 17px — `text-secondary`
- العرض الأقصى: 580px

---

## شريط الإحصائيات السريعة

ثلاثة عناصر أفقية:

**الأول:**
- الرقم: "48+" — JetBrains Mono Black — 36px — `gold-deep`
- العربي: "سؤال وجواب شامل"
- الإنجليزي: "Comprehensive Q&A"
- Cairo Regular 400 — 13px — `text-muted`

**الثاني:**
- الرقم: "6"
- العربي: "تصنيفات رئيسية"
- الإنجليزي: "Main Categories"

**الثالث:**
- الرقم: "24/7"
- العربي: "دعم مباشر إذا لم تجد إجابتك"
- الإنجليزي: "Direct Support if You Don't Find Your Answer"

---

## بطاقة الوصول السريع

بطاقة أفقية أسفل الإحصائيات:
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-xl`
- الـ padding: `space-4` عمودي — `space-6` أفقي
- الـ max-width: 600px

المحتوى:
- أيقونة ⚡ + العربي: "تحتاج إجابة فورية؟" / الإنجليزي: "Need an Immediate Answer?"
- Cairo SemiBold 600 — 14px — `text-primary`
- زر: "تحدث مع مستشار الآن" / "Talk to an Advisor Now"
- `gradient-gold` + `shadow-gold-sm`
- وجهة: `/contact`

---

# 2.8.2 — حقل البحث الذكي

---

## الإطار العام

- الخلفية: `bg-primary`
- الـ padding: `space-8` عمودي
- الحد السفلي: 1px solid `border-light`

---

## حقل البحث الرئيسي

بطاقة البحث:
- الخلفية: `bg-primary`
- الحدود: 2px solid `border-default`
- الزوايا: `radius-xl`
- الظل: `shadow-sm`
- الـ padding: `space-4` عمودي — `space-5` أفقي
- العرض الأقصى: 680px
- مرتكز أفقياً

**الصف الداخلي:**

أيقونة `Search`:
- `gold-primary` — 20px
- على اليمين في العربي

حقل النص:
- العربي: "ابحث عن سؤالك هنا... مثلاً: ما الحد الأدنى للاستثمار؟"
- الإنجليزي: "Search for your question here... e.g., What is the minimum investment?"
- Cairo Regular 400 — 16px — `text-primary`
- خلفية شفافة بدون حدود
- flex-1

زر "بحث":
- `gradient-gold`
- الزوايا: `radius-lg`
- الـ padding: `space-2` عمودي — `space-5` أفقي
- Cairo Bold 700 — 14px — أبيض
- يظهر فقط عند وجود نص في الحقل

**عند التركيز:**
- الحدود: 2px solid `gold-primary`
- الظل: `0 0 0 4px gold-subtle`
- انتقال: 200ms

---

## نتائج البحث الفورية

تظهر كـ Dropdown أسفل الحقل بـ `fade-down` عند الكتابة:

- الخلفية: `bg-primary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- الظل: `shadow-lg`
- العرض: نفس عرض الحقل
- الـ max-height: 280px قابل للتمرير

**كل نتيجة:**
- أيقونة `HelpCircle` — `gold-primary` — 14px
- نص السؤال يُظهر الكلمة المبحوثة بـ highlight `gold-light`
- Cairo Regular 400 — 14px — `text-primary`
- الـ padding: `space-3` عمودي — `space-5` أفقي
- الحد السفلي: 1px solid `border-light`
- عند hover: `gold-subtle`
- عند الضغط: ينتقل للسؤال المقابل مع فتح Accordion

**لا نتائج:**
- إيموجي 🔍 — 32px
- العربي: "لم نجد سؤالاً مطابقاً — جرب كلمات مختلفة"
- الإنجليزي: "No matching question found — try different words"
- زر "تواصل مع الدعم" — `gold-deep`

---

## الأسئلة الأكثر بحثاً

تظهر أسفل الحقل عند عدم وجود بحث نشط:

**التسمية:**
- أيقونة `TrendingUp` — `text-muted` — 14px
- العربي: "الأكثر بحثاً:"
- الإنجليزي: "Most Searched:"
- Cairo Regular 400 — 12px — `text-muted`

**Chips قابلة للضغط:**

| العربي | الإنجليزي |
|---|---|
| الحد الأدنى للاستثمار | Minimum Investment |
| رسوم الإدارة | Management Fees |
| هل الاستثمار مؤمن؟ | Is the Investment Insured? |
| كيف أسحب أموالي؟ | How to Withdraw My Money? |
| الصناديق الإسلامية | Islamic Funds |

كل Chip:
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-default`
- الزوايا: `radius-full`
- الـ padding: `space-2` عمودي — `space-4` أفقي
- Cairo Regular 400 — 13px — `text-secondary`
- عند hover: `gold-subtle` + الحدود `border-gold` + `gold-deep`
- عند الضغط: يملأ حقل البحث بالكلمة ويُطلق البحث

---

# 2.8.3 — شريط التصنيفات

---

## الإطار العام

- الخلفية: `bg-primary`
- الـ padding: `space-4` عمودي
- `position: sticky` — بعد الهيدر
- الحد السفلي: 1px solid `border-light`
- الظل: `shadow-sm` عند التمرير

---

## التصنيفات

تسعة أزرار أفقية مع تمرير أفقي على الموبايل:

| العربي | الإنجليزي | المفتاح | الإيموجي |
|---|---|---|---|
| الكل | All | all | 📋 |
| البداية والتسجيل | Getting Started | start | 🚀 |
| المحفظة والاستثمار | Portfolio & Investment | portfolio | 💼 |
| الرسوم والتكاليف | Fees & Costs | fees | 💰 |
| إدارة المخاطر | Risk Management | risk | 🛡️ |
| السحب والإيداع | Withdrawals & Deposits | withdrawal | 💳 |
| الأمان والحماية | Security & Protection | security | 🔐 |
| الخدمات الإسلامية | Islamic Services | islamic | ☪️ |
| الدعم الفني | Technical Support | support | 🎧 |

**تصميم كل زر:**

الحالة العادية:
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-default`
- الزوايا: `radius-full`
- الـ padding: `space-2` عمودي — `space-4` أفقي
- الإيموجي — 14px + النص
- Cairo SemiBold 600 — 13px — `text-secondary`
- عداد الأسئلة: Badge صغير — `bg-tertiary` — JetBrains Mono — 10px — `text-muted`

الحالة النشطة:
- الخلفية: `gradient-gold`
- الحدود: بلا
- الظل: `shadow-gold-sm`
- الإيموجي + النص + العداد: أبيض

---

# 2.8.4 — قائمة الأسئلة والإجابات

---

## الإطار العام

- الخلفية: `bg-primary`
- الـ padding العمودي: `space-10`

---

## التخطيط — عمودان

```
┌──────────────────────────────┬──────────────────┐
│   قائمة الأسئلة (يمين)       │  Sidebar مساعد   │
│   (68%)                     │  (يسار — 32%)    │
└──────────────────────────────┴──────────────────┘
```

---

## قائمة الأسئلة — Accordion

---

### التصميم المشترك لكل سؤال

**بطاقة السؤال:**
- الخلفية النهارية: `bg-primary`
- الخلفية الليلية: `bg-elevated`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- overflow: hidden
- الـ margin-bottom: `space-3`
- انتقال الحدود: 200ms

**شريط السؤال (دائماً ظاهر):**
- الخلفية: شفافة
- الـ padding: `space-5` عمودي — `space-6` أفقي
- cursor: pointer
- الـ `user-select: none`

صف أفقي:
- أيقونة `TrendingUp` — `gold-primary` — 16px — `shrink-0`
- نص السؤال — Cairo Bold 700 — 16px — `text-primary`
- أيقونة `ChevronDown` — `text-muted` — 18px
  - تدور 180° عند الفتح — 300ms `ease-spring`

**حالة السؤال المفتوح:**
- الحدود: `border-gold` صلبة
- الخلفية: `gold-subtle` للشريط فقط

**محتوى الإجابة:**
- الحد العلوي: 1px solid `border-light`
- الـ padding: `space-5` عمودي — `space-6` أفقي
- النص — Cairo Regular 400 — 15px — `text-secondary`
- المسافة بين السطور: 1.8

**حركة الفتح والإغلاق:**
- `max-height: 0 → المحتوى` — 350ms `ease-out`
- `opacity: 0 → 1` — 250ms

**سلوك الـ Accordion:**
- فتح سؤال يغلق السؤال المفتوح مسبقاً
- يمكن إلغاء هذا السلوك بضغط Ctrl/Cmd للفتح المتعدد

---

### التصنيف الأول — البداية والتسجيل 🚀

**عنوان التصنيف:**
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-lg`
- الـ padding: `space-3` عمودي — `space-5` أفقي
- الإيموجي + العنوان العربي: "البداية والتسجيل" / "Getting Started"
- Cairo Black 900 — 14px — `gold-deep`
- عداد: "8 أسئلة" / "8 Questions" — JetBrains Mono — 12px — `text-muted`

---

**السؤال 1:**
- العربي: "كيف أبدأ الاستثمار مع ثروة كابيتال؟"
- الإنجليزي: "How do I start investing with Tharwah Capital?"

الإجابة العربية:
"البداية بسيطة وسهلة — ما عليك سوى حجز استشارة مجانية عبر صفحة التواصل معنا. سيتواصل معك أحد مستشارينا الماليين المعتمدين خلال 24 ساعة لتحديد أهدافك المالية ومستوى تحملك للمخاطر وأفق استثمارك الزمني. بعدها نُصمم معك خطة استثمارية مخصصة 100% لاحتياجاتك، وبعد موافقتك عليها نُطلق المحفظة ونُبدأ الإدارة الفعلية"

الإجابة الإنجليزية:
"Getting started is simple and easy — all you need to do is book a free consultation through our contact page. One of our certified financial advisors will reach out within 24 hours to identify your financial goals, risk tolerance, and investment time horizon. We then design a 100% customized investment plan for your needs, and after your approval, we launch the portfolio and begin actual management"

---

**السؤال 2:**
- العربي: "ما هي المستندات المطلوبة لفتح حساب استثماري؟"
- الإنجليزي: "What documents are required to open an investment account?"

الإجابة العربية:
"نحتاج لمستندات بسيطة لإتمام إجراءات التحقق من الهوية (KYC) المطلوبة تنظيمياً: صورة من بطاقة الهوية الوطنية أو جواز السفر الساري، صورة من إثبات العنوان (فاتورة خدمات أو كشف بنكي)، كشف حساب بنكي لآخر 3 أشهر، وفي بعض الحالات نموذج المعلومات الضريبية. الإجراء كله رقمي 100% ولا تحتاج لزيارة أي مكتب"

الإجابة الإنجليزية:
"We need simple documents to complete the regulatory Know Your Customer (KYC) verification procedures: copy of valid national ID or passport, copy of proof of address (utility bill or bank statement), bank statement for the last 3 months, and in some cases a tax information form. The entire process is 100% digital and you don't need to visit any office"

---

**السؤال 3:**
- العربي: "هل أنتم شركة مرخصة ومنظمة رسمياً؟"
- الإنجليزي: "Are you an officially licensed and regulated company?"

الإجابة العربية:
"نعم بالتأكيد. ثروة كابيتال شركة مرخصة ومنظمة من قِبل هيئة الأوراق المالية والسلع في دولة الإمارات العربية المتحدة، وتعمل وفق أعلى معايير الامتثال المالي الدولي ومتطلبات مكافحة غسل الأموال وتمويل الإرهاب. يمكنك التحقق من ترخيصنا مباشرة على الموقع الرسمي للهيئة باستخدام رقم الترخيص المعتمد"

الإجابة الإنجليزية:
"Yes absolutely. Tharwah Capital is licensed and regulated by the Securities and Commodities Authority of the United Arab Emirates, operating according to the highest international financial compliance standards and anti-money laundering and terrorism financing requirements. You can verify our license directly on the Authority's official website using the approved license number"

---

**السؤال 4:**
- العربي: "كم يستغرق فتح الحساب والبدء الفعلي في الاستثمار؟"
- الإنجليزي: "How long does it take to open an account and actually start investing?"

الإجابة العربية:
"عادةً بين 3 و 5 أيام عمل لإتمام الإجراءات كاملة: يوم للاستشارة وجمع المستندات، يومان لمراجعة KYC والموافقة التنظيمية، ثم يوم لتصميم المحفظة ومراجعتها معك، واليوم الأخير للإطلاق الفعلي وبدء التنفيذ. في الحالات الطارئة يمكننا تسريع الإجراء لأقل من 48 ساعة"

الإجابة الإنجليزية:
"Usually between 3 and 5 business days to complete all procedures: one day for consultation and document collection, two days for KYC review and regulatory approval, then one day for portfolio design and review with you, and the final day for actual launch and execution start. In urgent cases we can accelerate the process to less than 48 hours"

---

**السؤال 5:**
- العربي: "هل يمكنني الاستثمار من خارج منطقة الخليج؟"
- الإنجليزي: "Can I invest from outside the Gulf region?"

الإجابة العربية:
"نعم، نخدم المستثمرين العرب في أكثر من 15 دولة حول العالم. إذا كنت مقيماً خارج دول الخليج، ستحتاج لتقديم بعض المستندات الإضافية المتعلقة بإثبات مصدر الأموال ومتطلبات KYC الخاصة ببلد إقامتك. تواصل مع فريقنا وسيُرشدك للإجراء الصحيح بناءً على بلدك"

الإجابة الإنجليزية:
"Yes, we serve Arab investors in more than 15 countries worldwide. If you reside outside Gulf countries, you will need to provide some additional documents related to proof of source of funds and KYC requirements specific to your country of residence. Contact our team and they will guide you through the correct process based on your country"

---

**السؤال 6:**
- العربي: "هل يمكنني الاستثمار باسم شركتي أو مؤسستي؟"
- الإنجليزي: "Can I invest in my company's or institution's name?"

الإجابة العربية:
"نعم، نُقدم خدمات إدارة المحافظ المؤسسية للشركات والمؤسسات والصناديق. للمؤسسات نُقدم حلولاً مخصصة بمتطلبات أعلى من الحد الأدنى للمحافظ الفردية. تواصل مع فريق المؤسسات لدينا للحصول على معلومات تفصيلية"

الإجابة الإنجليزية:
"Yes, we offer institutional portfolio management services for companies, institutions, and funds. For institutions we provide customized solutions with higher requirements than the minimum for individual portfolios. Contact our institutional team for detailed information"

---

**السؤال 7:**
- العربي: "ما هي الأسواق والأصول المتاحة للاستثمار؟"
- الإنجليزي: "What markets and assets are available for investment?"

الإجابة العربية:
"نُغطي ستة فئات رئيسية من الأصول: الأسهم الخليجية والعربية في 7 أسواق رئيسية، الأسهم العالمية في 15+ سوقاً دولياً، العملات الرقمية بأكثر من 50 أصلاً رقمياً، صناديق الاستثمار بمستويات مخاطر متعددة، المعادن النفيسة (ذهب، فضة، بلاتين، بلاديوم)، والنفط والطاقة. يمكن الجمع بين عدة فئات في محفظة واحدة"

الإجابة الإنجليزية:
"We cover six main asset classes: Gulf and Arab equities in 7 major markets, global equities in 15+ international markets, cryptocurrencies with more than 50 digital assets, investment funds with multiple risk levels, precious metals (gold, silver, platinum, palladium), and oil and energy. Multiple classes can be combined in a single portfolio"

---

**السؤال 8:**
- العربي: "هل يمكنني إدارة أكثر من محفظة في نفس الوقت؟"
- الإنجليزي: "Can I manage more than one portfolio at the same time?"

الإجابة العربية:
"نعم، يمكنك امتلاك أكثر من محفظة بأهداف مختلفة — مثلاً محفظة للنمو طويل الأمد ومحفظة للدخل الدوري ومحفظة للمضاربة المحدودة. لكل محفظة مستشار مخصص وخطة مستقلة وتقارير منفصلة، مع إمكانية مشاهدة الصورة الإجمالية لجميع محافظك في لوحة تحكم واحدة"

الإجابة الإنجليزية:
"Yes, you can own more than one portfolio with different goals — for example, a long-term growth portfolio, a periodic income portfolio, and a limited speculation portfolio. Each portfolio has a dedicated advisor, independent plan, and separate reports, with the ability to view the overall picture of all your portfolios in a single dashboard"

---

### التصنيف الثاني — المحفظة والاستثمار 💼

**عنوان التصنيف:**
- العربي: "المحفظة والاستثمار"
- الإنجليزي: "Portfolio & Investment"
- 8 أسئلة

---

**السؤال 1:**
- العربي: "كيف يتم اختيار الأصول في محفظتي الاستثمارية؟"
- الإنجليزي: "How are assets selected for my investment portfolio?"

الإجابة العربية:
"نعتمد منهجية هجينة تجمع بين الذكاء الاصطناعي والخبرة البشرية. خوارزمياتنا المطورة داخلياً تُحلل أكثر من 15 معياراً لكل أصل تشمل: الأداء التاريخي، الزخم السعري، مؤشرات التقييم (P/E، P/B)، التحليل الفني والأساسي، ومستوى المخاطر. ثم يُراجع فريقنا من 30+ محللاً معتمداً التوصيات قبل أي قرار نهائي"

الإجابة الإنجليزية:
"We employ a hybrid methodology combining artificial intelligence and human expertise. Our internally developed algorithms analyze more than 15 criteria for each asset including: historical performance, price momentum, valuation indicators (P/E, P/B), technical and fundamental analysis, and risk level. Our team of 30+ certified analysts then reviews the recommendations before any final decision"

---

**السؤال 2:**
- العربي: "كم مرة تُراجع محفظتي وتُعدَّل؟"
- الإنجليزي: "How often is my portfolio reviewed and adjusted?"

الإجابة العربية:
"نُطبق ثلاثة مستويات من المراجعة: مراجعة يومية تلقائية بواسطة خوارزمياتنا لرصد أي انحراف عن الاستراتيجية المحددة، مراجعة أسبوعية من المستشار المخصص لك لمتابعة التطورات السوقية، ومراجعة ربع سنوية مشتركة معك لتقييم الأداء وتحديث الأهداف. في حالات التقلب الحاد في السوق نتدخل فورياً دون انتظار المراجعات الدورية"

الإجابة الإنجليزية:
"We apply three levels of review: daily automatic review by our algorithms to detect any deviation from the specified strategy, weekly review by your dedicated advisor to track market developments, and a quarterly joint review with you to evaluate performance and update goals. In cases of sharp market volatility we intervene immediately without waiting for periodic reviews"

---

**السؤال 3:**
- العربي: "هل يمكنني الاطلاع على محفظتي في أي وقت؟"
- الإنجليزي: "Can I view my portfolio at any time?"

الإجابة العربية:
"نعم، لديك وصول كامل 24/7 لمحفظتك عبر لوحة التحكم الإلكترونية. تتضمن اللوحة: القيمة الإجمالية الحالية للمحفظة وتفاصيل كل أصل، سجل كامل لكل المعاملات، التقارير الشهرية والربعية، مقارنة الأداء بمؤشرات السوق، ومراسلة مباشرة مع مستشارك. التحديث فوري ومباشر مع تأخير أقصاه 15 دقيقة للأسعار الحية"

الإجابة الإنجليزية:
"Yes, you have full 24/7 access to your portfolio through the electronic dashboard. The dashboard includes: the current total portfolio value and details of each asset, complete record of all transactions, monthly and quarterly reports, performance comparison with market indices, and direct messaging with your advisor. Updates are instant and real-time with a maximum 15-minute delay for live prices"

---

**السؤال 4:**
- العربي: "ما الفرق بين إدارة المحافظ والاستثمار في صندوق استثمار؟"
- الإنجليزي: "What is the difference between portfolio management and investing in an investment fund?"

الإجابة العربية:
"إدارة المحافظ المخصصة تعني أنك تمتلك الأصول مباشرة باسمك وتُدار وفق أهدافك الخاصة حصراً. الصندوق يعني أنك تشتري وحدات في محفظة جماعية مع مستثمرين آخرين ويُدار وفق أهداف الصندوق العامة. الإدارة المخصصة أكثر مرونة وتخصيصاً لكن لها حد أدنى أعلى، بينما الصناديق تتيح البدء بمبالغ أصغر مع تنويع فوري"

الإجابة الإنجليزية:
"Customized portfolio management means you directly own assets in your name and they are managed exclusively according to your personal goals. A fund means you buy units in a collective portfolio with other investors managed according to the fund's general objectives. Customized management is more flexible and personalized but has a higher minimum, while funds allow starting with smaller amounts with immediate diversification"

---

**السؤال 5:**
- العربي: "هل يمكنني اقتراح أسهم أو أصول بعينها للإضافة لمحفظتي؟"
- الإنجليزي: "Can I suggest specific stocks or assets to add to my portfolio?"

الإجابة العربية:
"بالتأكيد. في نموذج الاستشارة التفاعلية يمكنك اقتراح أصول معينة ومناقشتها مع مستشارك. سيُقيّم الفريق الأصل المقترح وفق معاييرنا التحليلية ويُبدي رأيه المهني. القرار النهائي يبقى بيدك دائماً، ومستشارك سيحرص على إبلاغك بأي مخاطر مرتبطة بالأصل المقترح بكل شفافية"

الإجابة الإنجليزية:
"Absolutely. In the interactive consultation model you can suggest specific assets and discuss them with your advisor. The team will evaluate the proposed asset according to our analytical criteria and provide their professional opinion. The final decision always remains in your hands, and your advisor will ensure informing you of any risks associated with the proposed asset with complete transparency"

---

**السؤال 6:**
- العربي: "ما هو متوسط العائد الحقيقي الذي حققتموه لعملائكم؟"
- الإنجليزي: "What is the real average return you have achieved for your clients?"

الإجابة العربية:
"على مدار السنوات الخمس الماضية حققنا متوسط عائد سنوي إجمالي للمحافظ المتنوعة بين 18 و 24%، مع تفاوت حسب مستوى المخاطر والأصول المختارة. المحافظ المحافِظة ذات الدخل الثابت حققت 11-14%، بينما حققت محافظ النمو العدوانية 28-35% في السنوات الجيدة. نُذكّر أن الأداء التاريخي لا يضمن النتائج المستقبلية"

الإجابة الإنجليزية:
"Over the past five years we have achieved an overall average annual return for diversified portfolios between 18 and 24%, varying by risk level and selected assets. Conservative fixed-income portfolios achieved 11-14%, while aggressive growth portfolios achieved 28-35% in good years. We remind you that past performance does not guarantee future results"

---

**السؤال 7:**
- العربي: "كيف تتعاملون مع الخسائر إذا انخفضت قيمة المحفظة؟"
- الإنجليزي: "How do you handle losses if the portfolio value declines?"

الإجابة العربية:
"الشفافية التامة هي سياستنا — إذا انخفضت قيمة المحفظة تُبلَّغ فوراً عبر الإشعارات وتقرير تفصيلي يُوضح أسباب الانخفاض والمناطق المتأثرة. فريقنا يُبادر بالتواصل مع كل عميل في حالات الانخفاض الكبير لمناقشة الخيارات. نُطبق أنظمة Stop-Loss تلقائية محددة مسبقاً حسب مستوى المخاطر المتفق عليه للحد من الخسائر"

الإجابة الإنجليزية:
"Complete transparency is our policy — if the portfolio value declines you are immediately notified through notifications and a detailed report explaining the reasons for the decline and affected areas. Our team proactively reaches out to every client in cases of significant declines to discuss options. We apply pre-set automatic Stop-Loss systems based on the agreed risk level to limit losses"

---

**السؤال 8:**
- العربي: "هل الاستثمار في العملات الرقمية حلال وفق الشريعة الإسلامية؟"
- الإنجليزي: "Is investing in cryptocurrencies halal according to Islamic Sharia?"

الإجابة العربية:
"مسألة حكم الاستثمار في العملات الرقمية لا تزال محل خلاف بين العلماء، وآراء العلماء متباينة حولها. نُقدم لعملائنا المهتمين خيار محافظ العملات الرقمية المصممة وفق المبادئ الإسلامية بقدر الإمكان، مع تجنب العمليات المحرمة كالمضاربة المفرطة والفائدة الربوية. ننصح بالتشاور مع عالم شرعي معتمد قبل اتخاذ القرار"

الإجابة الإنجليزية:
"The issue of the ruling on cryptocurrency investment is still disputed among scholars, with varying scholarly opinions. We offer interested clients the option of cryptocurrency portfolios designed according to Islamic principles as much as possible, while avoiding prohibited transactions such as excessive speculation and usurious interest. We advise consulting a certified Sharia scholar before making a decision"

---

### التصنيف الثالث — الرسوم والتكاليف 💰

**عنوان التصنيف:**
- العربي: "الرسوم والتكاليف"
- الإنجليزي: "Fees & Costs"
- 6 أسئلة

---

**السؤال 1:**
- العربي: "ما هيكل الرسوم لديكم بالتفصيل؟"
- الإنجليزي: "What is your detailed fee structure?"

الإجابة العربية:
"نعتمد نموذج رسوم شفافاً بالكامل يتكون من ثلاثة عناصر: أولاً رسوم الإدارة السنوية تتراوح بين 0.5% و 1.5% من قيمة المحفظة حسب حجمها (كلما كبرت المحفظة كلما انخفضت النسبة). ثانياً رسوم الأداء 10% على الأرباح التي تتجاوز معدل المرجعي المتفق عليه (Hurdle Rate). ثالثاً رسوم التداول مدمجة في رسوم الإدارة ولا تُحتسب بشكل منفصل أبداً"

الإجابة الإنجليزية:
"We employ a completely transparent fee model consisting of three elements: First, annual management fees ranging from 0.5% to 1.5% of portfolio value depending on its size (the larger the portfolio the lower the rate). Second, performance fees of 10% on profits exceeding the agreed benchmark rate (Hurdle Rate). Third, trading fees are embedded in management fees and are never calculated separately"

---

**السؤال 2:**
- العربي: "ما هو الحد الأدنى للاستثمار في كل خدمة؟"
- الإنجليزي: "What is the minimum investment for each service?"

الإجابة العربية:
"يختلف الحد الأدنى حسب الخدمة: إدارة المحافظ المخصصة (أسهم خليجية أو عالمية أو طاقة) تبدأ من 50,000 ريال سعودي، العملات الرقمية من 25,000 ريال، المعادن من 20,000 ريال، وصناديق الاستثمار من 10,000 ريال فقط. للمستثمرين المؤسسيين الحدود الدنيا مختلفة ويُمكن التفاوض عليها"

الإجابة الإنجليزية:
"The minimum varies by service: customized portfolio management (Gulf, global stocks, or energy) starts from SAR 50,000, cryptocurrencies from SAR 25,000, metals from SAR 20,000, and investment funds from only SAR 10,000. For institutional investors the minimums are different and negotiable"

---

**السؤال 3:**
- العربي: "هل توجد رسوم مخفية لم تُذكر؟"
- الإنجليزي: "Are there any hidden fees not mentioned?"

الإجابة العربية:
"لا توجد أي رسوم مخفية على الإطلاق — هذا التزام لا نتنازل عنه. كل الرسوم موضحة بالتفصيل في عقد الخدمة الذي تحصل عليه قبل توقيع أي التزام. ستجد في العقد: رسوم الإدارة بالنسب الدقيقة، رسوم الأداء وشروطها، ورسوم أي خدمات إضافية اخترتها. لا رسوم إدخال، لا رسوم فتح حساب، لا رسوم تحويل"

الإجابة الإنجليزية:
"There are absolutely no hidden fees — this is a commitment we never compromise on. All fees are detailed in the service contract you receive before signing any commitment. You will find in the contract: management fees with exact percentages, performance fees and their conditions, and fees for any additional services you chose. No entry fees, no account opening fees, no transfer fees"

---

**السؤال 4:**
- العربي: "هل رسوم الأداء تُحتسب حتى لو خسرت في فترة سابقة؟"
- الإنجليزي: "Are performance fees calculated even if I lost in a previous period?"

الإجابة العربية:
"لا — نُطبق آلية 'High Water Mark' بالكامل. هذا يعني أننا لن نأخذ رسوم أداء إلا بعد أن تتجاوز محفظتك مستواها السابق الأعلى. إذا خسرت 15% في ربع ما ثم ربحت 20% في الربع التالي، لن تدفع رسوم أداء إلا على الربح الفعلي الصافي فوق أعلى مستوى سابق. هذا يضمن تحقيقنا الربح معك لا على حسابك"

الإجابة الإنجليزية:
"No — we fully apply the High Water Mark mechanism. This means we will not charge performance fees until your portfolio surpasses its previous highest level. If you lost 15% in one quarter then earned 20% in the next, you will only pay performance fees on the actual net profit above the previous highest level. This ensures we profit with you, not at your expense"

---

**السؤال 5:**
- العربي: "هل يمكنني التفاوض على الرسوم؟"
- الإنجليزي: "Can I negotiate the fees?"

الإجابة العربية:
"رسوم الإدارة لديها مقياس متدرج: كلما كبرت قيمة محفظتك كلما انخفضت نسبة الرسوم تلقائياً. للمحافظ التي تتجاوز $500,000 يمكن مناقشة شروط خاصة مع فريق VIP لدينا. الرسوم الأساسية ثابتة لكن هناك مرونة في حالات الاستثمار المؤسسي والمحافظ الضخمة"

الإجابة الإنجليزية:
"Management fees have a tiered scale: the larger your portfolio value the lower the fee percentage automatically. For portfolios exceeding $500,000 special terms can be discussed with our VIP team. Basic fees are fixed but there is flexibility in cases of institutional investment and large portfolios"

---

**السؤال 6:**
- العربي: "كيف تُحسب رسوم الإدارة ومتى تُدفع؟"
- الإنجليزي: "How are management fees calculated and when are they paid?"

الإجابة العربية:
"رسوم الإدارة تُحسب على أساس متوسط القيمة اليومية للمحفظة خلال الفترة، ليس على القيمة في لحظة بعينها. تُحتسب ربع سنوياً وتُخصم تلقائياً من المحفظة في نهاية كل ربع. ستجد في تقرير الربع تفاصيل دقيقة لكيفية الحساب والمبلغ المستقطع"

الإجابة الإنجليزية:
"Management fees are calculated based on the daily average portfolio value over the period, not on the value at a specific moment. They are calculated quarterly and automatically deducted from the portfolio at the end of each quarter. You will find in the quarterly report precise details of how the calculation was made and the amount deducted"

---

### التصنيف الرابع — إدارة المخاطر 🛡️

**عنوان التصنيف:**
- العربي: "إدارة المخاطر"
- الإنجليزي: "Risk Management"
- 6 أسئلة

---

**السؤال 1:**
- العربي: "هل استثماراتي مؤمنة ومحمية؟"
- الإنجليزي: "Are my investments insured and protected?"

الإجابة العربية:
"أصولك محفوظة بثلاثة مستويات من الحماية: أولاً حسابات منفصلة تماماً لدى بنوك حاضنة مرخصة بمعزل عن أصول الشركة — في حالة إفلاس الشركة لا يمس ذلك أصولك. ثانياً تأمين مؤسسي يصل لـ $500,000 للحساب الواحد وفق أنظمة الجهة التنظيمية. ثالثاً تشفير بنكي متعدد الطبقات يحمي معلوماتك المالية من أي اختراق"

الإجابة الإنجليزية:
"Your assets are protected by three levels of protection: First, completely separate accounts at licensed custodian banks isolated from the company's assets — in case of company bankruptcy this does not affect your assets. Second, institutional insurance up to $500,000 per account according to regulatory authority systems. Third, multi-layer bank-grade encryption protects your financial information from any breach"

---

**السؤال 2:**
- العربي: "كيف تتعاملون مع التقلبات الحادة في الأسواق؟"
- الإنجليزي: "How do you handle sharp market volatility?"

الإجابة العربية:
"نُطبق استراتيجية متعددة الطبقات للتعامل مع التقلب: أولاً أنظمة Stop-Loss تلقائية محددة مسبقاً تُوقف الخسائر عند مستوى متفق عليه. ثانياً التنويع الجغرافي والقطاعي يُقلل من تأثير صدمات السوق المحلية. ثالثاً التحوط بالمشتقات المالية في أوقات عدم اليقين الكبير. رابعاً الاحتفاظ بنسبة من السيولة لانتهاز الفرص عند الانخفاضات"

الإجابة الإنجليزية:
"We apply a multi-layer strategy for dealing with volatility: First, pre-set automatic Stop-Loss systems that halt losses at an agreed level. Second, geographic and sector diversification reduces the impact of local market shocks. Third, hedging with financial derivatives in times of major uncertainty. Fourth, maintaining a portion of liquidity to seize opportunities during declines"

---

**السؤال 3:**
- العربي: "ما هو مستوى المخاطر المناسب لي؟"
- الإنجليزي: "What is the appropriate risk level for me?"

الإجابة العربية:
"مستوى المخاطر يُحدد بناءً على أربعة عوامل: قدرتك المالية على تحمل الخسائر، أفقك الاستثماري الزمني، هدفك الاستثماري (نمو أم دخل أم حفاظ)، وتجربتك السابقة مع الاستثمار. خلال جلسة الاستشارة الأولى، يُجري معك مستشارك تقييماً شاملاً لهذه العوامل ويُوصي بمستوى المخاطر الأمثل لك"

الإجابة الإنجليزية:
"Risk level is determined based on four factors: your financial ability to bear losses, your investment time horizon, your investment goal (growth, income, or preservation), and your previous investment experience. During the first consultation session, your advisor conducts a comprehensive assessment of these factors and recommends the optimal risk level for you"

---

**السؤال 4:**
- العربي: "ماذا يحدث إذا أردت تغيير مستوى المخاطر بعد البداية؟"
- الإنجليزي: "What happens if I want to change my risk level after starting?"

الإجابة العربية:
"يمكنك طلب تغيير مستوى المخاطر في أي وقت عبر التواصل مع مستشارك أو عبر لوحة التحكم. التغيير يُنفَّذ خلال 5-7 أيام عمل لإعادة توازن المحفظة وفق المستوى الجديد. يُنصح بالتشاور مع مستشارك قبل التغيير لفهم التداعيات على المحفظة الحالية"

الإجابة الإنجليزية:
"You can request a risk level change at any time by contacting your advisor or through the dashboard. The change is executed within 5-7 business days to rebalance the portfolio according to the new level. It is advisable to consult with your advisor before changing to understand the implications for the current portfolio"

---

**السؤال 5:**
- العربي: "هل يمكن أن أخسر كل أموالي؟"
- الإنجليزي: "Can I lose all my money?"

الإجابة العربية:
"من الناحية النظرية يوجد خطر في أي استثمار، لكن في الممارسة العملية فرص خسارة المحفظة بالكامل ضئيلة جداً بفضل: التنويع الواسع عبر عشرات الأصول، أنظمة Stop-Loss التلقائية، وعدم استخدام الرافعة المالية إلا في حالات محددة ومتفق عليها. المحافظ المحافظة ذات الدخل الثابت هي الأقل تعرضاً لهذا الخطر بشكل كبير"

الإجابة الإنجليزية:
"Theoretically there is risk in any investment, but in practice the chances of losing the entire portfolio are very slim thanks to: wide diversification across dozens of assets, automatic Stop-Loss systems, and not using financial leverage except in specific agreed-upon cases. Conservative fixed-income portfolios have significantly the lowest exposure to this risk"

---

**السؤال 6:**
- العربي: "كيف تُقيسون مخاطر المحفظة وما هي المعايير المستخدمة؟"
- الإنجليزي: "How do you measure portfolio risk and what metrics do you use?"

الإجابة العربية:
"نستخدم منظومة شاملة من مؤشرات قياس المخاطر: معامل Sharpe Ratio لقياس العائد المعدل بالمخاطر، Value at Risk (VaR) لتقدير الخسارة القصوى المحتملة في ظروف معينة، Maximum Drawdown لقياس أسوأ انخفاض تاريخي، وBeta لقياس تذبذب المحفظة مقارنة بالسوق. هذه المؤشرات مُضمّنة في تقاريرك الشهرية والربعية"

الإجابة الإنجليزية:
"We use a comprehensive system of risk measurement indicators: Sharpe Ratio to measure risk-adjusted return, Value at Risk (VaR) to estimate maximum potential loss under certain conditions, Maximum Drawdown to measure worst historical decline, and Beta to measure portfolio volatility compared to the market. These indicators are embedded in your monthly and quarterly reports"

---

### التصنيف الخامس — السحب والإيداع 💳

**عنوان التصنيف:**
- العربي: "السحب والإيداع"
- الإنجليزي: "Withdrawals & Deposits"
- 6 أسئلة

---

**السؤال 1:**
- العربي: "متى يمكنني سحب أموالي ولا توجد قيود؟"
- الإنجليزي: "When can I withdraw my money and are there no restrictions?"

الإجابة العربية:
"أموالك متاحة للسحب في أي وقت لمعظم الخدمات. مدة المعالجة تعتمد على نوع الأصل: الأسهم خلال 2-3 أيام عمل (وقت تسوية السوق)، العملات الرقمية خلال 24-48 ساعة، المعادن خلال 3-5 أيام، والصناديق حسب سياسة الاسترداد المحددة في نشرة كل صندوق (أسبوعية في الغالب). لا قيود على مبلغ السحب"

الإجابة الإنجليزية:
"Your money is available for withdrawal at any time for most services. Processing time depends on the asset type: equities within 2-3 business days (market settlement time), cryptocurrencies within 24-48 hours, metals within 3-5 days, and funds according to the redemption policy specified in each fund's prospectus (usually weekly). No restrictions on withdrawal amount"

---

**السؤال 2:**
- العربي: "هل يوجد غرامة على السحب المبكر قبل اكتمال مدة الاستثمار؟"
- الإنجليزي: "Is there a penalty for early withdrawal before completing the investment period?"

الإجابة العربية:
"لا توجد غرامات على السحب المبكر في الغالبية العظمى من خدماتنا. الاستثناء الوحيد بعض الصناديق المتخصصة ذات الفترة الاستثمارية الدنيا الموضحة بوضوح في نشرتها قبل الاشتراك — وهذه المدة عادةً لا تتجاوز 6 أشهر. مستشارك سيُوضح لك هذه التفاصيل تحديداً قبل أي التزام"

الإجابة الإنجليزية:
"There are no early withdrawal penalties for the vast majority of our services. The only exception is some specialized funds with a minimum investment period clearly stated in their prospectus before subscribing — and this period usually does not exceed 6 months. Your advisor will specifically clarify these details before any commitment"

---

**السؤال 3:**
- العربي: "كيف أُضيف أموالاً إضافية لمحفظتي الحالية؟"
- الإنجليزي: "How do I add additional funds to my existing portfolio?"

الإجابة العربية:
"إضافة أموال لمحفظتك سهلة ومباشرة: أبلغ مستشارك أو استخدم لوحة التحكم لطلب الإضافة، حوّل المبلغ للحساب البنكي المحدد (تجده في قسم البنوك بلوحة التحكم)، ارفع إثبات التحويل، وعادةً في غضون يوم أو يومين عمل تُعرض الأموال الجديدة لتوزيعها وفق استراتيجيتك الحالية أو كما تتفق مع مستشارك"

الإجابة الإنجليزية:
"Adding funds to your portfolio is easy and straightforward: notify your advisor or use the dashboard to request the addition, transfer the amount to the specified bank account (found in the banking section of the dashboard), upload proof of transfer, and usually within a business day or two the new funds are deployed according to your current strategy or as agreed with your advisor"

---

**السؤال 4:**
- العربي: "هل يمكنني إعداد إضافة شهرية تلقائية؟"
- الإنجليزي: "Can I set up an automatic monthly addition?"

الإجابة العربية:
"نعم، خيار الاستثمار المنتظم التلقائي متاح وننصح به بشدة لأنه يُطبق استراتيجية Dollar Cost Averaging التي تُقلل من مخاطر التوقيت. يمكنك تحديد مبلغ ثابت ويوم محدد كل شهر لخصمه تلقائياً وإضافته للمحفظة. الحد الأدنى للإضافة الشهرية التلقائية 1,000 ريال سعودي"

الإجابة الإنجليزية:
"Yes, the automatic regular investment option is available and we strongly recommend it as it applies the Dollar Cost Averaging strategy that reduces timing risk. You can specify a fixed amount and a specific day each month to be automatically deducted and added to the portfolio. The minimum for automatic monthly addition is SAR 1,000"

---

**السؤال 5:**
- العربي: "ما العملات التي يمكنني الاستثمار بها والسحب منها؟"
- الإنجليزي: "What currencies can I invest in and withdraw?"

الإجابة العربية:
"نقبل الإيداعات والسحوبات بالعملات الرئيسية التالية: ريال سعودي، درهم إماراتي، دولار أمريكي، يورو، جنيه إسترليني، دينار كويتي، ريال قطري، دينار بحريني، وريال عماني. عمليات التحويل بين العملات تتم بسعر صرف تنافسي جداً مع رسوم منخفضة جداً"

الإجابة الإنجليزية:
"We accept deposits and withdrawals in the following major currencies: Saudi Riyal, UAE Dirham, US Dollar, Euro, British Pound, Kuwaiti Dinar, Qatari Riyal, Bahraini Dinar, and Omani Riyal. Currency exchange operations are conducted at a very competitive exchange rate with very low fees"

---

**السؤال 6:**
- العربي: "هل يمكنني التحويل مباشرة لحساب في بنك مختلف عن المسجل؟"
- الإنجليزي: "Can I transfer directly to an account at a bank different from the registered one?"

الإجابة العربية:
"لأسباب أمنية وتنظيمية، يجب أن تكون السحوبات للحساب البنكي المسجل باسمك في ملفك لدينا فقط. إذا أردت إضافة حساب بنكي آخر، يمكنك طلب تحديث بياناتك البنكية مع تقديم وثائق التحقق المطلوبة. هذا الإجراء يستغرق عادةً 3-5 أيام عمل"

الإجابة الإنجليزية:
"For security and regulatory reasons, withdrawals must only go to the bank account registered in your name in your file with us. If you want to add another bank account, you can request an update to your banking information while providing the required verification documents. This process usually takes 3-5 business days"

---

### التصنيف السادس — الأمان والحماية 🔐

**عنوان التصنيف:**
- العربي: "الأمان والحماية"
- الإنجليزي: "Security & Protection"
- 6 أسئلة

---

**السؤال 1:**
- العربي: "ما مستوى أمان المنصة الإلكترونية وبيانات الحساب؟"
- الإنجليزي: "What is the security level of the electronic platform and account data?"

الإجابة العربية:
"منصتنا تُطبق أعلى معايير أمن المعلومات: تشفير SSL/TLS 256-bit لكل الاتصالات، مصادقة ثنائية العوامل (2FA) إلزامية، تسجيل وتتبع كل نشاط على الحساب، نظام كشف التسلل الآلي، وتدقيق أمني خارجي كل ستة أشهر. المنصة حاصلة على شهادة ISO 27001 لأمن المعلومات"

الإجابة الإنجليزية:
"Our platform implements the highest information security standards: 256-bit SSL/TLS encryption for all communications, mandatory two-factor authentication (2FA), recording and tracking all account activity, automated intrusion detection system, and external security audit every six months. The platform holds the ISO 27001 information security certification"

---

**السؤال 2:**
- العربي: "ماذا أفعل إذا شككت في أن حسابي تعرض للاختراق؟"
- الإنجليزي: "What should I do if I suspect my account has been compromised?"

الإجابة العربية:
"تصرف فوراً: اتصل بخط الطوارئ الأمني +971 4 123 4569 المتاح 24/7، وفريقنا الأمني سيُجمّد الحساب فوراً ريثما يُحقق. يمكنك أيضاً تجميد الحساب مؤقتاً بنفسك من لوحة التحكم. لن تحدث أي معاملات في حالة التجميد. بعد التحقق من هويتك وتأمين الحساب، سيُعاد تفعيله كاملاً"

الإجابة الإنجليزية:
"Act immediately: call the security emergency line +971 4 123 4569 available 24/7, and our security team will immediately freeze the account pending investigation. You can also temporarily freeze the account yourself from the dashboard. No transactions will occur during the freeze period. After verifying your identity and securing the account, it will be fully reactivated"

---

**السؤال 3:**
- العربي: "هل بياناتي الشخصية والمالية آمنة ومحمية من التسرب؟"
- الإنجليزي: "Are my personal and financial data safe and protected from leaks?"

الإجابة العربية:
"حماية بياناتك أولويتنا القصوى. نُطبق سياسة صارمة: البيانات مُشفرة في حالة التخزين وأثناء النقل، لا نُشارك بياناتك مع أطراف ثالثة إلا بموافقتك الصريحة أو بموجب متطلبات قانونية، وصول الموظفين لبياناتك محدود ومراقب ومُدقق بالكامل، واتفاقية سرية صارمة مُلزمة لكل موظف. نلتزم باشتراطات قانون حماية البيانات الإماراتي"

الإجابة الإنجليزية:
"Protecting your data is our highest priority. We implement a strict policy: data is encrypted at rest and in transit, we do not share your data with third parties except with your explicit consent or by legal requirements, employee access to your data is limited, monitored, and fully audited, and a strict binding confidentiality agreement for every employee. We comply with UAE data protection law requirements"

---

**السؤال 4:**
- العربي: "هل يمكنني إعداد تنبيهات لأي نشاط على حسابي؟"
- الإنجليزي: "Can I set up alerts for any activity on my account?"

الإجابة العربية:
"نعم، لوحة التحكم تُتيح إعداد تنبيهات فورية شاملة: إشعار لكل تسجيل دخول جديد، إشعار لكل معاملة بدءاً من مبلغ تُحدده، إشعار عند تغيير البيانات الشخصية أو البنكية، وإشعار عند الوصول من جهاز أو موقع جغرافي غير مألوف. التنبيهات متاحة عبر البريد الإلكتروني والرسائل النصية وإشعارات لوحة التحكم"

الإجابة الإنجليزية:
"Yes, the dashboard allows setting up comprehensive instant alerts: notification for each new login, notification for each transaction starting from an amount you specify, notification when personal or banking data changes, and notification when accessing from an unfamiliar device or geographic location. Alerts are available via email, SMS, and dashboard notifications"

---

**السؤال 5:**
- العربي: "ما الذي يحدث لأصولي إذا انهارت ثروة كابيتال كشركة؟"
- الإنجليزي: "What happens to my assets if Tharwah Capital collapses as a company?"

الإجابة العربية:
"أصولك في مأمن تام لأنها محفوظة بحسابات منفصلة باسمك لدى بنوك حاضنة مرخصة وليس في حسابات الشركة. هذا التنظيم يعني أنه حتى في الحالة النظرية لإفلاس الشركة، أصولك لا تدخل في ملكية الشركة ولا يمكن للدائنين المطالبة بها. ستُحوّل إدارة أصولك لشركة أخرى مرخصة أو ترجع إليك مباشرة"

الإجابة الإنجليزية:
"Your assets are completely safe because they are held in separate accounts in your name at licensed custodian banks, not in company accounts. This structure means that even in the theoretical case of company bankruptcy, your assets do not enter company ownership and creditors cannot claim them. Management of your assets will be transferred to another licensed company or returned directly to you"

---

**السؤال 6:**
- العربي: "هل يمكنني تفويض شخص آخر للوصول لحسابي؟"
- الإنجليزي: "Can I authorize another person to access my account?"

الإجابة العربية:
"نعم، يمكنك منح وصول محدود لشخص موثوق (مثل زوج أو مدير مالي شخصي) بمستويات مختلفة من الصلاحيات: وصول للعرض فقط، أو وصول لطلب المعاملات مع موافقتك النهائية. هذا يتم بتوقيع وثيقة التفويض القانونية وإرفاق وثائق التحقق من هوية الشخص المفوَّض"

الإجابة الإنجليزية:
"Yes, you can grant limited access to a trusted person (such as a spouse or personal financial manager) with different levels of permissions: view-only access, or transaction request access with your final approval. This is done by signing the legal authorization document and attaching identity verification documents for the authorized person"

---

## الـ Sidebar المساعد — يسار (Sticky)

---

### البطاقة الأولى — البحث السريع

**الإطار:**
- الخلفية: `gold-subtle`
- الحدود: 1px solid `border-gold`
- الزوايا: `radius-xl`
- الـ padding: `space-5`

**المحتوى:**

العنوان:
- أيقونة `Search` — `gold-deep`
- العربي: "بحث سريع في الأسئلة"
- الإنجليزي: "Quick Question Search"
- Cairo Bold 700 — 15px — `text-primary`

حقل بحث صغير:
- نفس تصميم حقل البحث الرئيسي لكن مصغر
- النتائج تظهر في Dropdown

---

### البطاقة الثانية — التنقل بين التصنيفات

**الإطار:**
- الخلفية النهارية: `bg-primary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- الـ padding: `space-5`

**المحتوى:**

العنوان:
- العربي: "التصنيفات"
- الإنجليزي: "Categories"
- Cairo Bold 700 — 15px — `text-primary`

قائمة التصنيفات:
كل تصنيف صف أفقي:
- الإيموجي + الاسم — `text-secondary` — 13px
- عداد الأسئلة — `text-muted` — 12px
- يتمرر للتصنيف عند الضغط
- التصنيف النشط: `gold-deep` + Cairo Bold 700 + `gold-subtle`

---

### البطاقة الثالثة — لم تجد إجابتك؟

**الإطار:**
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- الـ padding: `space-5`

**المحتوى:**

أيقونة 💬 كبيرة
العنوان: "لم تجد إجابتك؟" / "Didn't Find Your Answer?"
الوصف: "مستشارونا جاهزون للإجابة فوراً" / "Our advisors are ready to answer immediately"

ثلاثة أزرار تواصل:

زر واتساب:
- الخلفية: `#25D366`
- العربي: "واتساب — رد فوري"
- الإنجليزي: "WhatsApp — Instant Reply"

زر البريد:
- الخلفية: `info-light`
- العربي: "إرسال سؤالك بالبريد"
- الإنجليزي: "Send Your Question by Email"

زر الاتصال:
- الخلفية: `gold-subtle`
- الحدود: `border-gold`
- العربي: "اتصل بنا مباشرة"
- الإنجليزي: "Call Us Directly"
- الرقم: +971 4 123 4567

---

### البطاقة الرابعة — إحصائيات الدعم

**الإطار:**
- الخلفية: `bg-tertiary`
- الحدود: 1px solid `border-light`
- الزوايا: `radius-xl`
- الـ padding: `space-5`

**المحتوى:**

العنوان:
- العربي: "مستوى خدمتنا"
- الإنجليزي: "Our Service Level"
- Cairo Bold 700 — 14px — `text-primary`

ثلاثة مؤشرات:

**الأول:**
- الرقم: "< 2 ساعة" / "< 2 Hours"
- JetBrains Mono Black — 20px — `gold-deep`
- العربي: "متوسط وقت الرد"
- الإنجليزي: "Average Response Time"

**الثاني:**
- الرقم: "98.5%"
- العربي: "نسبة حل المشكلات من أول تواصل"
- الإنجليزي: "First Contact Resolution Rate"

**الثالث:**
- الرقم: "4.9/5"
- العربي: "تقييم عملائنا للدعم"
- الإنجليزي: "Client Support Rating"

---

# 2.8.5 — قسم لم تجد جوابك

---

## الإطار العام

- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-gold` شفاف
- الـ padding العمودي: `space-16`

---

## التخطيط — ثلاثة بطاقات أفقية

```
┌─────────────┬─────────────┬─────────────┐
│  واتساب     │  البريد      │  الاتصال    │
│  فوري       │  الإلكتروني  │  الهاتفي    │
└─────────────┴─────────────┴─────────────┘
```

---

## رأس القسم — متمركز

**أيقونة:**
- 🤔 — 48px

**العنوان H2:**
- العربي: "لم تجد إجابتك بعد؟ نحن هنا لك"
- الإنجليزي: "Still Haven't Found Your Answer? We're Here for You"
- Cairo Black 900 — 38px — `text-primary`

**الوصف:**
- العربي: "لا سؤال تافه في عالم الاستثمار — كل استفسار يستحق إجابة واضحة وشفافة. فريق دعمنا جاهز 24 ساعة يومياً للإجابة على أي سؤال مهما كان بسيطاً أو معقداً"
- الإنجليزي: "No question is trivial in the world of investment — every inquiry deserves a clear and transparent answer. Our support team is available 24 hours a day to answer any question no matter how simple or complex"
- Cairo Regular 400 — 16px — `text-secondary`
- العرض الأقصى: 600px

---

## البطاقة الأولى — واتساب

**الإطار:**
- الخلفية: `#FFFFFF` في النهاري / `bg-elevated` في الليلي
- الحدود: 2px solid `#25D366`
- الزوايا: `radius-2xl`
- الـ padding: `space-8`
- نص مركزي
- عند hover: `translateY(-4px)` + الظل `0 8px 32px rgba(37,211,102,0.2)`

**الإيموجي:** 💬 — 48px

**العنوان:**
- العربي: "واتساب — الأسرع والأيسر"
- الإنجليزي: "WhatsApp — Fastest & Easiest"
- Cairo Bold 700 — 18px — `text-primary`

**الوصف:**
- العربي: "أرسل سؤالك الآن وستحصل على رد من أحد مستشارينا في غضون 15 دقيقة خلال أوقات العمل، وساعة كحد أقصى في الأوقات الأخرى"
- الإنجليزي: "Send your question now and you will receive a reply from one of our advisors within 15 minutes during business hours, and one hour maximum at other times"
- Cairo Regular 400 — 14px — `text-secondary`

**وقت الاستجابة:**
- أيقونة `Clock` — `success`
- العربي: "متوسط وقت الرد: 15 دقيقة"
- الإنجليزي: "Average response time: 15 minutes"
- Cairo SemiBold 600 — 13px — `success`

**الزر:**
- الخلفية: `#25D366`
- الزوايا: `radius-md`
- أيقونة واتساب أبيض
- العربي: "ابدأ المحادثة الآن"
- الإنجليزي: "Start the Conversation Now"
- Cairo Black 900 — 15px — أبيض
- عرض كامل
- وجهة: `https://wa.me/97141234567`

---

## البطاقة الثانية — البريد الإلكتروني

**الإطار:**
- الحدود: 2px solid `border-gold`
- نفس الهيكل

**الإيموجي:** 📧 — 48px

**العنوان:**
- العربي: "البريد الإلكتروني — للأسئلة التفصيلية"
- الإنجليزي: "Email — For Detailed Questions"

**الوصف:**
- العربي: "لأسئلتك المعقدة والتفصيلية التي تحتاج إجابة شاملة ومدروسة. نُجيب على كل البريد الوارد خلال 4 ساعات عمل كحد أقصى"
- الإنجليزي: "For your complex and detailed questions that need a comprehensive and well-thought-out answer. We respond to all incoming mail within a maximum of 4 business hours"

**وقت الاستجابة:**
- العربي: "خلال 4 ساعات عمل"
- الإنجليزي: "Within 4 business hours"
- `warning`

**نموذج البريد السريع:**

حقل الاسم + حقل البريد في صف واحد
حقل الموضوع
`textarea` السؤال — 3 صفوف

الزر:
- `gradient-gold`
- العربي: "إرسال سؤالك"
- الإنجليزي: "Send Your Question"

---

## البطاقة الثالثة — الاتصال الهاتفي

**الإطار:**
- الحدود: 2px solid `border-default`
- نفس الهيكل

**الإيموجي:** 📞 — 48px

**العنوان:**
- العربي: "اتصل بنا مباشرة"
- الإنجليزي: "Call Us Directly"

**الوصف:**
- العربي: "تحدث مباشرة مع أحد مستشارينا المعتمدين وناقش سؤالك بالتفصيل الكافي. نُفضّل الاتصال الهاتفي للأسئلة المعقدة التي تحتاج نقاشاً"
- الإنجليزي: "Speak directly with one of our certified advisors and discuss your question in sufficient detail. We prefer phone calls for complex questions that require discussion"

**معلومات الاتصال:**

الرقم الرئيسي:
- "+971 4 123 4567"
- JetBrains Mono Black — 22px — `text-primary`
- رابط `tel:`

ساعات العمل:
- العربي: "الأحد – الخميس: 8 صباحاً – 8 مساءً (توقيت دبي)"
- الإنجليزي: "Sun – Thu: 8AM – 8PM (Dubai Time)"
- Cairo Regular 400 — 13px — `text-muted`

الدعم الطارئ:
- العربي: "للطوارئ خارج أوقات العمل: +971 4 123 4568"
- الإنجليزي: "For emergencies outside working hours: +971 4 123 4568"
- Cairo SemiBold 600 — 12px — `warning`

الزر:
- الخلفية: `bg-secondary`
- الحدود: 1px solid `border-gold`
- العربي: "اتصل الآن"
- الإنجليزي: "Call Now"
- `gold-deep`
- عرض كامل
- رابط `tel:`

---

## شريط CTA أسفل الصفحة

**الإطار:**
- الخلفية: `gradient-gold`
- الـ padding: `space-12`
- مرتكز أفقياً

**المحتوى:**

العنوان:
- العربي: "أسئلتك انتهت — هل أنت مستعد لبدء استثمارك؟"
- الإنجليزي: "Questions Answered — Are You Ready to Start Investing?"
- Cairo Black 900 — 36px — أبيض

الوصف:
- العربي: "الاستشارة الأولى مجانية تماماً. تحدث مع خبرائنا واكتشف كيف يمكننا تحقيق أهدافك المالية"
- الإنجليزي: "The first consultation is completely free. Talk to our experts and discover how we can achieve your financial goals"
- أبيض بشفافية 85%

الزر:
- الخلفية: `#FFFFFF`
- العربي: "احجز استشارتك المجانية الآن"
- الإنجليزي: "Book Your Free Consultation Now"
- Cairo Black 900 — 16px — `gold-deep`
- أيقونة `Calendar`
- وجهة: `/contact`

---

## السلوكيات التقنية للصفحة كاملة

| الميزة | التفاصيل |
|---|---|
| **البحث الفوري** | debounce 300ms — يبحث في السؤال والإجابة والتصنيف |
| **highlight البحث** | الكلمة المبحوثة تتميز بـ `gold-light` في النتائج |
| **Accordion** | `max-height` animation — 350ms `ease-out` |
| **سؤال واحد مفتوح** | إغلاق السابق قبل فتح الجديد |
| **Ctrl/Cmd click** | فتح متعدد الأسئلة في نفس الوقت |
| **Sticky الفلاتر** | تبقى ظاهرة أثناء التمرير داخل الصفحة |
| **Sticky الـ Sidebar** | `position: sticky` — `top: 100px` |
| **Smooth Scroll** | انتقال سلس للتصنيف عند الضغط من الـ Sidebar |
| **السؤال المحدد** | `?q=سؤال` في الرابط يفتح السؤال المقابل مباشرة |
| **البيانات** | تُجلب من الإعدادات مع fallback للبيانات الافتراضية |
| **الـ ARIA** | `role="list"` + `aria-expanded` + `aria-controls` |
| **SEO** | `schema.org/FAQPage` structured data للجميع الأسئلة |
| **الاستجابة** | الـ Sidebar ينتقل لأسفل الصفحة على التابلت والموبايل |

---

> ✅ انتهت **2.8 صفحة الأسئلة الشائعة**
>
> التالي: **2.9 صفحة التواصل `/contact`** — هل أكمل؟ 🎯
