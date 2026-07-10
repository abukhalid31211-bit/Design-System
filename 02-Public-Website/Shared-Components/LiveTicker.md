1.6 — LiveTicker الشريط المتحرك للأسعار


---

الوصف العام

شريط أفقي متحرك يمتد بعرض الشاشة الكامل يعرض أسعار الأصول المالية الرئيسية بحركة مستمرة من اليمين لليسار في العربي ومن اليسار لليمين في الإنجليزي. يظهر مباشرة تحت الهيدر في الصفحة الرئيسية.


---

التصميم

الشريط الرئيسي

الخلفية النهارية: bg-secondary (#FFFBF0)

الخلفية الليلية: bg-secondary (#13132A)

الحدود العلوية والسفلية: 1px solid border-gold شفاف

الارتفاع: 42px

overflow: hidden


تأثير التلاشي على الحافتين

gradient mask على اليمين واليسار: from شفاف to bg-secondary

عرض كل تلاشٍ: 80px

يخفي بداية ونهاية الشريط بشكل ناعم



---

محتوى كل عنصر

العناصر المعروضة (تتكرر مرتين لاستمرارية الحركة):

الاسم	الاسم الإنجليزي	الرمز

بيتكوين	Bitcoin	BTC/USD
إيثيريوم	Ethereum	ETH/USD
أرامكو	Saudi Aramco	2222.SR
سابك	SABIC	2010.SR
الذهب	Gold	XAU/USD
برنت الخام	Brent Crude	BZ
أبل	Apple	AAPL
جوجل	Google	GOOGL
الفضة	Silver	XAG/USD
إمارات NBD	Emirates NBD	ENBD


تصميم كل عنصر

صف أفقي مع gap: space-3

1. دائرة الاتجاه

الحجم: 20px × 20px

صاعد: خلفية success-light — أيقونة TrendingUp — success

هابط: خلفية error-light — أيقونة TrendingDown — error



2. اسم الأصل

Cairo Bold 700 — 13px — text-primary



3. السعر

JetBrains Mono Regular 400 — 13px — text-secondary



4. نسبة التغيير

JetBrains Mono Bold 700 — 12px

صاعد: success مع مثلث ▲

هابط: error مع مثلث ▼



5. فاصل عمودي

1px solid border-light

الارتفاع: 16px





---

حركة الشريط

animation-name: ticker-scroll

animation-duration: 35s

animation-timing-function: linear

animation-iteration-count: infinite


اتجاه الحركة

العربي: translateX(0 → -50%)

الإنجليزي: translateX(0 → +50%) (يعكس حسب اللغة)


التفاعل مع hover

عند hover على الشريط:

تتوقف الحركة مؤقتاً (animation-play-state: paused)


العنصر الواقع تحت المؤشر:

opacity: 0.7 → 1

scale: 1 → 1.02



التحديث التلقائي

يُحدّث بيانات الأسعار كل 30 ثانية

عند التحديث:

السعر الجديد يظهر بـ fade سريع

إذا ارتفع السعر: يومض باللون الأخضر مرة واحدة

إذا انخفض السعر: يومض باللون الأحمر مرة واحدة




---

السلوكيات التقنية

الميزة	التفاصيل

التكرار	القائمة تُضاعف لضمان استمرارية الحركة بلا فجوات
التحديث	setInterval كل 30 ثانية يجلب من API
توقف الحركة	mouseenter يوقف الحركة وmouseleave يستأنفها
اتجاه الحركة	يعكس حسب dir الصفحة
الأداء	will-change: transform لتسريع الـ GPU
Cleanup	clearInterval عند تدمير المكون
