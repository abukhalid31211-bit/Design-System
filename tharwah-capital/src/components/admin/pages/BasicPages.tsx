import React, { useState } from 'react';
import { 
  Users, Briefcase, CreditCard, MessageSquare, FileText, 
  BarChart2, UserCheck, Bell, Settings, Lock, UserCog,
  Plus, Edit, Trash2, Check, X, Search, Shield, Filter,
  TrendingUp, HelpCircle, Star, Info, Palette, ShieldCheck,
  Layout, Calendar, Download
} from 'lucide-react';

// Common Card wrapper
function AdminCard({ title, icon: Icon, children }: { title: string, icon: any, children: React.ReactNode }) {
  return (
    <div className="bg-white dark:bg-[#13132A] border border-[#E2E8F0] dark:border-[#2A2A4A] rounded-2xl p-6 shadow-sm space-y-4 font-[Cairo]">
      <div className="flex items-center gap-2.5 border-b border-[#E2E8F0] dark:border-[#2A2A4A] pb-3">
        <div className="w-8 h-8 rounded-lg bg-[#0EA5E9]/10 flex items-center justify-center">
          <Icon className="w-4.5 h-4.5 text-[#0EA5E9]" />
        </div>
        <h3 className="font-black text-base text-text-primary">{title}</h3>
      </div>
      <div>{children}</div>
    </div>
  );
}

// -------------------------------------------------------------
// 1. Clients Management Page
// -------------------------------------------------------------
export function Clients() {
  const [clients, setClients] = useState([
    { id: 'C-901', name: 'أحمد الغامدي', email: 'ahmed@example.com', tier: 'Gold', status: 'active', balance: 245000 },
    { id: 'C-902', name: 'سارة المنصوري', email: 'sara@example.com', tier: 'Platinum', status: 'active', balance: 580000 },
    { id: 'C-903', name: 'خالد العتيبي', email: 'khaled@example.com', tier: 'Silver', status: 'active', balance: 120000 },
    { id: 'C-904', name: 'فاطمة الزهراني', email: 'fatima@example.com', tier: 'VIP', status: 'active', balance: 1250000 },
    { id: 'C-905', name: 'عبد الله الشمري', email: 'abdullah@example.com', tier: 'Regular', status: 'pending', balance: 0 },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newTier, setNewTier] = useState('Regular');

  const filteredClients = clients.filter(c => 
    c.name.includes(searchTerm) || c.email.includes(searchTerm)
  );

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newEmail) return;
    const newC = {
      id: `C-${906 + clients.length}`,
      name: newName,
      email: newEmail,
      tier: newTier,
      status: 'active',
      balance: 0
    };
    setClients([...clients, newC]);
    setNewName('');
    setNewEmail('');
    setShowAddForm(false);
  };

  const handleDelete = (id: string) => {
    setClients(clients.filter(c => c.id !== id));
  };

  const toggleStatus = (id: string) => {
    setClients(clients.map(c => 
      c.id === id ? { ...c, status: c.status === 'active' ? 'suspended' : 'active' } : c
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-text-primary">إدارة العملاء</h1>
          <p className="text-sm text-text-muted">مراقبة تفاصيل ومستويات عضوية المستثمرين</p>
        </div>
        <button onClick={() => setShowAddForm(!showAddForm)} className="bg-[#0EA5E9] hover:bg-[#0284C7] text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 transition-all">
          <Plus className="w-4 h-4" /> إضافة عميل جديد
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white dark:bg-[#13132A] border rounded-2xl p-5 shadow-sm max-w-md animate-in fade-in duration-200">
          <h3 className="font-black text-base mb-4">إضافة مستثمر جديد</h3>
          <form onSubmit={handleAddClient} className="space-y-4">
            <div>
              <label className="text-xs font-bold block mb-1">الاسم القانوني</label>
              <input required type="text" value={newName} onChange={(e) => setNewName(e.target.value)} className="w-full bg-secondary/50 border rounded-lg p-2.5 outline-none text-xs" placeholder="أحمد..." />
            </div>
            <div>
              <label className="text-xs font-bold block mb-1">البريد الإلكتروني</label>
              <input required type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} className="w-full bg-secondary/50 border rounded-lg p-2.5 outline-none text-xs" placeholder="email@..." />
            </div>
            <div>
              <label className="text-xs font-bold block mb-1">مستوى العضوية</label>
              <select value={newTier} onChange={(e) => setNewTier(e.target.value)} className="w-full bg-secondary/50 border rounded-lg p-2.5 outline-none text-xs">
                <option value="Regular">Regular</option>
                <option value="Silver">Silver</option>
                <option value="Gold">Gold</option>
                <option value="Platinum">Platinum</option>
                <option value="VIP">VIP</option>
              </select>
            </div>
            <button type="submit" className="w-full bg-[#0EA5E9] text-white py-2 rounded-lg text-xs font-bold">حفظ العميل</button>
          </form>
        </div>
      )}

      <div className="bg-white dark:bg-[#13132A] border border-[#E2E8F0] dark:border-[#2A2A4A] rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3 bg-secondary/50 border rounded-xl px-3 py-2 max-w-sm mb-4">
          <Search className="w-4 h-4 text-text-muted" />
          <input type="text" placeholder="البحث عن عميل..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full bg-transparent border-0 outline-none text-xs font-bold" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead>
              <tr className="border-b text-xs text-text-muted">
                <th className="pb-3">المعرف</th>
                <th className="pb-3">الاسم</th>
                <th className="pb-3">البريد الإلكتروني</th>
                <th className="pb-3">العضوية</th>
                <th className="pb-3">إجمالي المحفظة</th>
                <th className="pb-3">الحالة</th>
                <th className="pb-3 text-center">العمليات</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredClients.map(c => (
                <tr key={c.id} className="hover:bg-secondary/20">
                  <td className="py-3.5 font-mono text-xs">{c.id}</td>
                  <td className="py-3.5 font-black">{c.name}</td>
                  <td className="py-3.5 font-mono text-xs text-text-muted">{c.email}</td>
                  <td className="py-3.5">
                    <span className="px-2 py-0.5 rounded bg-[#C9A84C]/10 text-[#C9A84C] text-[10px] font-bold">{c.tier}</span>
                  </td>
                  <td className="py-3.5 font-mono font-bold text-xs">{c.balance.toLocaleString()} SAR</td>
                  <td className="py-3.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      c.status === 'active' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-red-500/10 text-red-600'
                    }`}>
                      {c.status === 'active' ? 'نشط' : 'موقوف'}
                    </span>
                  </td>
                  <td className="py-3.5 text-center space-x-2 space-x-reverse">
                    <button onClick={() => toggleStatus(c.id)} className="text-xs bg-secondary hover:bg-[#0EA5E9]/10 px-2 py-1 rounded font-bold transition-all">تغيير الحالة</button>
                    <button onClick={() => handleDelete(c.id)} className="text-red-500 hover:text-red-700 p-1 transition-all inline-block align-middle"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 2. Portfolios Management Page
// -------------------------------------------------------------
export function Portfolios() {
  const [portfolios, setPortfolios] = useState([
    { id: 'P-101', name: 'محفظة أحمد الغامدي المتوازنة', risk: 'متوازن', growth: '+18.5%', items: 5, client: 'أحمد الغامدي' },
    { id: 'P-102', name: 'محفظة سارة المنصوري للنمو الفائق', risk: 'نمو جريء', growth: '+24.1%', items: 8, client: 'سارة المنصوري' },
    { id: 'P-103', name: 'محفظة خالد العتيبي الآمنة', risk: 'محافظ جداً', growth: '+9.4%', items: 4, client: 'خالد العتيبي' },
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-text-primary">إدارة المحافظ الاستثمارية</h1>
        <p className="text-sm text-text-muted">التحكم في أصول واستراتيجيات المحافظ وبناء هيكل تنمية الأصول</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {portfolios.map(p => (
          <div key={p.id} className="bg-white dark:bg-[#13132A] border rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-2">
              <span className="font-mono text-xs text-text-muted">{p.id}</span>
              <span className="px-2 py-0.5 rounded bg-[#0EA5E9]/10 text-[#0EA5E9] text-[10px] font-bold">{p.risk}</span>
            </div>
            <div>
              <h3 className="font-black text-sm text-text-primary truncate">{p.name}</h3>
              <p className="text-xs text-text-muted mt-1">العميل: {p.client}</p>
            </div>
            <div className="flex items-center justify-between text-xs pt-2 border-t font-bold">
              <span>العائد التراكمي: <span className="text-emerald-500 font-mono">{p.growth}</span></span>
              <span>الأصول: {p.items} أصول</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 3. Transactions Approval Page
// -------------------------------------------------------------
export function Transactions() {
  const [txs, setTxs] = useState([
    { id: 'TX-1092', type: 'deposit', amount: 15000, date: '2026-07-15', status: 'pending', client: 'أحمد الغامدي' },
    { id: 'TX-1090', type: 'withdrawal', amount: 10000, date: '2026-05-05', status: 'completed', client: 'أحمد الغامدي' },
    { id: 'TX-1089', type: 'deposit', amount: 50000, date: '2026-04-20', status: 'completed', client: 'خالد العتيبي' },
  ]);

  const handleApprove = (id: string) => {
    setTxs(txs.map(t => t.id === id ? { ...t, status: 'completed' } : t));
  };

  const handleReject = (id: string) => {
    setTxs(txs.map(t => t.id === id ? { ...t, status: 'rejected' } : t));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-text-primary">مراجعة المعاملات والعمليات</h1>
        <p className="text-sm text-text-muted">الموافقة أو رفض طلبات السحب والإيداع الواردة من المستثمرين</p>
      </div>

      <div className="bg-white dark:bg-[#13132A] border rounded-2xl p-6 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead>
              <tr className="border-b text-xs text-text-muted">
                <th className="pb-3">معرف العملية</th>
                <th className="pb-3">العميل</th>
                <th className="pb-3">النوع</th>
                <th className="pb-3">المبلغ</th>
                <th className="pb-3">التاريخ</th>
                <th className="pb-3">الحالة</th>
                <th className="pb-3 text-center">إجراءات الإشراف</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {txs.map(t => (
                <tr key={t.id} className="hover:bg-secondary/20">
                  <td className="py-3.5 font-mono text-xs">{t.id}</td>
                  <td className="py-3.5 font-black">{t.client}</td>
                  <td className="py-3.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      t.type === 'deposit' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-rose-500/10 text-rose-600'
                    }`}>
                      {t.type === 'deposit' ? 'إيداع أموال' : 'سحب أموال'}
                    </span>
                  </td>
                  <td className="py-3.5 font-mono font-bold text-xs">{t.amount.toLocaleString()} SAR</td>
                  <td className="py-3.5 font-mono text-xs text-text-muted">{t.date}</td>
                  <td className="py-3.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      t.status === 'completed' ? 'bg-emerald-500/10 text-emerald-600' :
                      t.status === 'pending' ? 'bg-amber-500/10 text-amber-600 animate-pulse' : 'bg-red-500/10 text-red-600'
                    }`}>
                      {t.status === 'completed' ? 'مكتملة' : t.status === 'pending' ? 'انتظار الموافقة' : 'مرفوضة'}
                    </span>
                  </td>
                  <td className="py-3.5 text-center space-x-2 space-x-reverse">
                    {t.status === 'pending' && (
                      <>
                        <button onClick={() => handleApprove(t.id)} className="text-xs bg-emerald-500 hover:bg-emerald-600 text-white px-2.5 py-1 rounded-lg font-bold">قبول</button>
                        <button onClick={() => handleReject(t.id)} className="text-xs bg-red-500 hover:bg-red-600 text-white px-2.5 py-1 rounded-lg font-bold">رفض</button>
                      </>
                    )}
                    {t.status !== 'pending' && (
                      <span className="text-xs text-text-muted">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 4. Messages / Support Tickets
// -------------------------------------------------------------
export function Messages() {
  const [messages, setMessages] = useState([
    { id: 'TK-301', client: 'أحمد الغامدي', subject: 'طلب تحديث المحفظة الاستثمارية', date: '2026-07-18', status: 'pending', text: 'أرغب في تغيير وزيادة نسبة العقار بنسبة 5% إضافية وتخفيض الصكوك.' },
    { id: 'TK-300', client: 'سارة المنصوري', subject: 'استفسار بخصوص التقرير السنوي', date: '2026-07-10', status: 'answered', text: 'أريد معرفة موعد تسليم كشف الحساب الضريبي السنوي.' },
  ]);

  const [replyText, setReplyText] = useState('');
  const [replyingId, setReplyingId] = useState<string | null>(null);

  const handleSendReply = (id: string) => {
    if (!replyText) return;
    setMessages(messages.map(m => 
      m.id === id ? { ...m, status: 'answered' } : m
    ));
    setReplyText('');
    setReplyingId(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-text-primary">إدارة رسائل وتذاكر الدعم</h1>
        <p className="text-sm text-text-muted">الرد المباشر على استفسارات وطلبات المستثمرين لتقديم تجربة تواصل مثالية</p>
      </div>

      <div className="space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className="bg-white dark:bg-[#13132A] border rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs font-bold border-b pb-2">
              <span className="font-black text-text-primary">{msg.client} ({msg.id})</span>
              <span className="font-mono text-text-muted">{msg.date}</span>
            </div>
            <div>
              <h4 className="font-black text-sm mb-1">{msg.subject}</h4>
              <p className="text-xs text-text-secondary leading-relaxed">{msg.text}</p>
            </div>
            
            <div className="flex items-center justify-between pt-2 border-t">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                msg.status === 'answered' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-600 animate-pulse'
              }`}>{msg.status === 'answered' ? 'تم الرد' : 'بانتظار رد المستشار'}</span>
              
              {msg.status === 'pending' && replyingId !== msg.id && (
                <button onClick={() => setReplyingId(msg.id)} className="text-xs bg-[#0EA5E9] hover:bg-[#0284C7] text-white px-3 py-1.5 rounded-lg font-bold">كتابة رد</button>
              )}
            </div>

            {replyingId === msg.id && (
              <div className="pt-3 border-t space-y-2 animate-in slide-in-from-top-1">
                <textarea rows={3} value={replyText} onChange={(e) => setReplyText(e.target.value)} placeholder="اكتب ردك المستشار الموثق هنا..." className="w-full bg-secondary/50 border rounded-lg p-2.5 outline-none text-xs resize-none font-bold" />
                <div className="flex gap-2">
                  <button onClick={() => handleSendReply(msg.id)} className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold">إرسال الرد</button>
                  <button onClick={() => { setReplyingId(null); setReplyText(''); }} className="bg-secondary hover:bg-border-light text-text-secondary px-3 py-1.5 rounded-lg text-xs font-bold border">إلغاء</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 5. Content Management Page (Website-Content-Management)
// -------------------------------------------------------------
export function Content() {
  return (
    <AdminCard title="إدارة وإعدادات محتوى الموقع" icon={FileText}>
      <div className="space-y-4 font-[Cairo]">
        <p className="text-xs text-text-muted">الرجاء استخدام التبويبات المخصصة لإدارة المحتوى في شريط التنقل الجانبي تحت قسم "إدارة الموقع" للوصول الفوري لكل قسم من موقع ثروة كابيتال.</p>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-[#F8FAFC] dark:bg-[#1C1C34] rounded-xl border border-dashed text-center">
            <Layout className="w-8 h-8 text-[#C9A84C] mx-auto mb-2" />
            <h4 className="text-xs font-black">إدارة قسم البطل (Hero)</h4>
          </div>
          <div className="p-4 bg-[#F8FAFC] dark:bg-[#1C1C34] rounded-xl border border-dashed text-center">
            <Settings className="w-8 h-8 text-[#C9A84C] mx-auto mb-2" />
            <h4 className="text-xs font-black">إدارة الخدمات والأسئلة الشائعة</h4>
          </div>
        </div>
      </div>
    </AdminCard>
  );
}

// -------------------------------------------------------------
// 6. Reports Generation (Admin-Reports)
// -------------------------------------------------------------
export function Reports() {
  return (
    <AdminCard title="التقارير المالية والتحليل الشامل" icon={BarChart2}>
      <div className="space-y-4">
        <p className="text-xs text-text-secondary leading-relaxed">تحميل وتوليد تقارير أداء ومحاسبة المنصة الكامل والعملاء المتميزين ربع السنوية.</p>
        <div className="flex gap-2">
          <button className="bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-black py-2 px-3 rounded-lg flex items-center gap-1">
            <Download className="w-4 h-4" /> تحميل تقرير الميزانية السنوي PDF
          </button>
        </div>
      </div>
    </AdminCard>
  );
}

// -------------------------------------------------------------
// 7. Team Page
// -------------------------------------------------------------
export function Team() {
  const team = [
    { name: 'خالد بن الوليد', role: 'رئيس قسم استشارات وإدارة الثروات', experience: '12 عاماً' },
    { name: 'عبد الرحمن السديس', role: 'مستشار مالي معتمد للشريعة', experience: '15 عاماً' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-text-primary">أعضاء فريق ثروة كابيتال</h1>
        <p className="text-sm text-text-muted">التحكم في بيانات المستشارين الماليين وفريق إدارة الثروات والمبيعات</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {team.map((member, i) => (
          <div key={i} className="bg-white dark:bg-[#13132A] border rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full gradient-gold flex items-center justify-center font-black text-white text-xl shadow-gold-sm">
              {member.name.substring(0, 1)}
            </div>
            <div>
              <h3 className="font-black text-sm text-text-primary">{member.name}</h3>
              <p className="text-xs text-text-muted mt-0.5">{member.role}</p>
              <span className="inline-block mt-1 text-[10px] font-bold text-[#C9A84C]">الخبرة: {member.experience}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 8. Notifications Settings Page
// -------------------------------------------------------------
export function Notifications() {
  return (
    <AdminCard title="إشعارات النظام وجداول البث" icon={Bell}>
      <div className="space-y-4">
        <p className="text-xs text-text-secondary leading-relaxed">إدارة وبث الإشعارات لجميع عملاء ثروة كابيتال وتوجيه رسائل البث الحية.</p>
        <div className="space-y-3">
          <textarea rows={3} placeholder="اكتب الإشعار الذي ترغب ببثه لجميع مستثمري المنصة..." className="w-full bg-secondary/50 border rounded-lg p-2.5 outline-none text-xs font-bold resize-none" />
          <button className="bg-[#0EA5E9] text-white text-xs font-black py-2 px-4 rounded-lg">إرسال وبث الإشعار الآن</button>
        </div>
      </div>
    </AdminCard>
  );
}

// -------------------------------------------------------------
// 9. Security Page
// -------------------------------------------------------------
export function Security() {
  return (
    <AdminCard title="إعدادات وحماية جدار الحماية والأمان" icon={Lock}>
      <div className="space-y-4">
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-600 font-bold flex items-center gap-2">
          <Shield className="w-5 h-5 text-emerald-500" /> جدار الحماية ونظام التشفير TLS 1.3 نشط ومحمي بكفاءة تامة.
        </div>
        <p className="text-xs text-text-muted leading-relaxed">تشفير الجلسات وحماية كلمات المرور مشفرة بتقنية bcryptjs الصارمة مع نظام 2FA لحماية حسابات المشرفين والمستثمرين.</p>
      </div>
    </AdminCard>
  );
}

// -------------------------------------------------------------
// 10. SubAdmins Page
// -------------------------------------------------------------
export function SubAdmins() {
  const admins = [
    { name: 'خالد الغامدي', email: 'khaled.admin@tharwah.com', role: 'Super Admin', status: 'active' },
    { name: 'أحمد السديري', email: 'ahmed.sub@tharwah.com', role: 'System Admin', status: 'active' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-text-primary">إدارة المشرفين والصلاحيات</h1>
        <p className="text-sm text-text-muted">مراقبة وإسناد الصلاحيات للمشرفين الفرعيين في ثروة كابيتال</p>
      </div>

      <div className="bg-white dark:bg-[#13132A] border rounded-2xl p-6 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead>
              <tr className="border-b text-xs text-text-muted">
                <th className="pb-3">الاسم</th>
                <th className="pb-3">البريد الإلكتروني</th>
                <th className="pb-3">الصلاحية ومستوى المشرف</th>
                <th className="pb-3">حالة الحساب</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {admins.map((adm, i) => (
                <tr key={i} className="hover:bg-secondary/20">
                  <td className="py-3.5 font-black">{adm.name}</td>
                  <td className="py-3.5 font-mono text-xs text-text-muted">{adm.email}</td>
                  <td className="py-3.5">
                    <span className="px-2 py-0.5 rounded bg-violet-500/10 text-violet-600 text-[10px] font-bold">{adm.role}</span>
                  </td>
                  <td className="py-3.5">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 text-[10px] font-bold">نشط وموثق</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 11. Settings Page
// -------------------------------------------------------------
export function SettingsPage() {
  return (
    <AdminCard title="إعدادات المنصة العامة" icon={Settings}>
      <div className="space-y-4">
        <p className="text-xs text-text-secondary leading-relaxed">تغيير وتعديل إعدادات المنصة، أوقات العملات، الأسواق الحية، ونسب الفائدة/النمو المتوقع الافتراضي.</p>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold block mb-1">اسم الموقع</label>
            <input required type="text" defaultValue="ثروة كابيتال" className="w-full bg-secondary/50 border rounded-lg p-2.5 outline-none text-xs font-bold" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold block mb-1">رقم الاتصال والدعم</label>
            <input required type="text" defaultValue="+966 9200 12345" className="w-full bg-secondary/50 border rounded-lg p-2.5 outline-none text-xs font-bold font-mono" />
          </div>
        </div>
        <button className="bg-[#0EA5E9] text-white text-xs font-black py-2 px-4 rounded-lg">حفظ التغييرات العامة</button>
      </div>
    </AdminCard>
  );
}

// -------------------------------------------------------------
// Content Management Subpages
// -------------------------------------------------------------
export function HeroManager() {
  return (
    <AdminCard title="إدارة قسم البطل (Hero Section)" icon={Layout}>
      <div className="space-y-4">
        <p className="text-xs text-text-secondary">تحديث نصوص العنوان والوصف وزر الإجراء في الصفحة الرئيسية للموقع العام.</p>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-bold block mb-1">العنوان بالعربية</label>
            <input required type="text" defaultValue="نمِ ثروتك بأمان وذكاء متوافق مع الشريعة" className="w-full bg-secondary/50 border rounded-lg p-2.5 outline-none text-xs font-bold" />
          </div>
          <div>
            <label className="text-xs font-bold block mb-1">العنوان بالإنجليزية</label>
            <input required type="text" defaultValue="Grow your wealth securely and intelligently" className="w-full bg-secondary/50 border rounded-lg p-2.5 outline-none text-xs font-bold font-mono" />
          </div>
          <button className="bg-emerald-500 text-white text-xs font-black py-2 px-4 rounded-lg">تحديث ونشر</button>
        </div>
      </div>
    </AdminCard>
  );
}

export function ServicesManager() {
  return (
    <AdminCard title="إدارة الخدمات الاستثمارية" icon={HelpCircle}>
      <div className="space-y-4">
        <p className="text-xs text-text-secondary">إضافة، تعديل وحذف الأقسام الاستثمارية والخدمات التي تقدمها المنصة.</p>
        <button className="bg-[#0EA5E9] text-white text-xs font-black py-2 px-4 rounded-lg">+ إضافة خدمة استثمارية</button>
      </div>
    </AdminCard>
  );
}

export function MarketsManager() {
  return (
    <AdminCard title="إدارة لوحة مؤشرات الأسواق" icon={TrendingUp}>
      <div className="space-y-4">
        <p className="text-xs text-text-secondary">إدارة الأسهم العالمية، الصكوك، تداول السلع والعملات الرقمية وعقد الصفقات للتجربة.</p>
        <button className="bg-[#0EA5E9] text-white text-xs font-black py-2 px-4 rounded-lg">+ إضافة مؤشر أو سهم</button>
      </div>
    </AdminCard>
  );
}

export function FAQManager() {
  return (
    <AdminCard title="إدارة الأسئلة الشائعة" icon={HelpCircle}>
      <div className="space-y-4">
        <p className="text-xs text-text-secondary">إضافة وتحديث بنك الأسئلة والأجوبة الشائعة للعملاء.</p>
        <button className="bg-[#0EA5E9] text-white text-xs font-black py-2 px-4 rounded-lg">+ إضافة سؤال وجواب</button>
      </div>
    </AdminCard>
  );
}

export function TestimonialsManager() {
  return (
    <AdminCard title="إدارة شهادات وآراء المستثمرين" icon={Star}>
      <div className="space-y-4">
        <p className="text-xs text-text-secondary">الموافقة على آراء وتقييمات العملاء المنشورة في الصفحة الرئيسية للمنصة.</p>
      </div>
    </AdminCard>
  );
}

export function AboutManager() {
  return (
    <AdminCard title="إدارة صفحة من نحن ورسالتنا" icon={Info}>
      <div className="space-y-4">
        <p className="text-xs text-text-secondary">التحكم في الهيكل التوثيقي، رسالة المنصة ورؤيتنا المستقبلية.</p>
        <button className="bg-[#0EA5E9] text-white text-xs font-black py-2 px-4 rounded-lg">حفظ الرؤية والرسالة</button>
      </div>
    </AdminCard>
  );
}

export function SiteDesign() {
  return (
    <AdminCard title="إعدادات التصميم والهوية البصرية" icon={Palette}>
      <div className="space-y-4">
        <p className="text-xs text-text-secondary">تعديل الألوان والشعارات والرموز لتوافق الهوية الذهبية أو البنفسجية المطلوبة.</p>
        <button className="bg-[#0EA5E9] text-white text-xs font-black py-2 px-4 rounded-lg">حفظ إعدادات الهوية</button>
      </div>
    </AdminCard>
  );
}

export function PrivacyPolicyManager() {
  return (
    <AdminCard title="إدارة سياسة الخصوصية والأحكام الشرعية" icon={ShieldCheck}>
      <div className="space-y-4">
        <p className="text-xs text-text-secondary">صياغة بنود الخصوصية والأحكام القانونية والشرعية لاعتماد الحسابات.</p>
        <button className="bg-[#0EA5E9] text-white text-xs font-black py-2 px-4 rounded-lg">تحديث بنود سياسة الخصوصية</button>
      </div>
    </AdminCard>
  );
}
