import { createFileRoute, useNavigate, Link } from '@tanstack/react-router';
import { useLang } from '@/contexts/LanguageContext';
import { clearClientSession, isClientAuthed, getClientSession } from '@/lib/auth';
import { useEffect, useState, useMemo } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  Home,
  BarChart3,
  TrendingUp,
  Landmark,
  FileText,
  BarChart2,
  MessageSquare,
  UserCircle,
  Settings,
  LogOut,
  Globe,
  ChevronRight,
  ChevronLeft,
  Menu,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  Download,
  RefreshCw,
  Bell,
  User,
  Lock,
  Phone,
  Shield,
  Check,
  AlertCircle,
  Calendar,
  DollarSign,
  Send,
  Star,
  Activity,
  FileSpreadsheet,
  X
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip as ChartTooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { jsPDF } from 'jspdf';
import * as XLSX from 'xlsx';

export const Route = createFileRoute('/dashboard')({ component: DashboardPage });

// Initial mock data
const INITIAL_TRANSACTIONS = [
  { id: 'TX-1092', type: 'deposit', amount: 15000, date: '2026-07-15', status: 'completed', method: 'Saudi National Bank (SNB)' },
  { id: 'TX-1091', type: 'dividend', amount: 2450, date: '2026-06-10', status: 'completed', method: 'Portfolio Reinvestment' },
  { id: 'TX-1090', type: 'withdrawal', amount: 10000, date: '2026-05-05', status: 'completed', method: 'Al Rajhi Bank' },
  { id: 'TX-1089', type: 'deposit', amount: 50000, date: '2026-04-20', status: 'completed', method: 'Saudi National Bank (SNB)' },
  { id: 'TX-1088', type: 'deposit', amount: 100000, date: '2026-03-15', status: 'completed', method: 'Saudi National Bank (SNB)' },
  { id: 'TX-1087', type: 'deposit', amount: 50000, date: '2026-03-12', status: 'completed', method: 'Saudi National Bank (SNB)' },
];

const INITIAL_TICKETS = [
  { id: 'TK-302', title: 'استفسار بخصوص الأرباح الموزعة', titleEn: 'Dividend distribution inquiry', status: 'answered', date: '2026-07-10', reply: 'تمت إعادة استثمار الأرباح تلقائياً في محفظتك الاستثمارية بناء على تفضيلاتك الحالية.' },
  { id: 'TK-301', title: 'طلب تحديث المحفظة الاستثمارية', titleEn: 'Portfolio update request', status: 'pending', date: '2026-07-18', reply: null },
];

const INITIAL_MEETINGS = [
  { id: 'MT-501', advisor: 'خالد بن الوليد', date: '2026-07-24', time: '10:00 AM', status: 'confirmed' }
];

function DashboardPage() {
  const { t, lang, setLang } = useLang();
  const navigate = useNavigate();
  const session = getClientSession();

  // Route protection
  useEffect(() => {
    if (!isClientAuthed()) {
      navigate({ to: '/login' });
    }
  }, [navigate]);

  // UI state
  const [collapsed, setCollapsed] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'investments' | 'performance' | 'banking' | 'transactions' | 'reports' | 'support' | 'advisor' | 'settings'>('info');
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  // Client dynamic states (making things interactive)
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [meetings, setMeetings] = useState(INITIAL_MEETINGS);
  const [clientPhone, setClientPhone] = useState('+966 50 123 4567');
  const [bankRequestSent, setBankPhoneRequestSent] = useState(false);
  
  // Modals / Toast / Form states
  const [transferModalOpen, setTransferModalOpen] = useState(false);
  const [transferType, setTransferType] = useState<'deposit' | 'withdrawal'>('deposit');
  const [transferAmount, setTransferAmount] = useState('');
  const [transferBank, setTransferBank] = useState('snb');
  
  const [newTicketTitle, setNewTicketTitle] = useState('');
  const [newTicketMessage, setNewTicketMessage] = useState('');
  
  const [newMeetingDate, setNewMeetingDate] = useState('');
  const [newMeetingTime, setNewMeetingTime] = useState('10:00 AM');
  
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Trigger Toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Toggle Dark Mode
  const toggleDarkMode = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Calculate greeting based on hour
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return t('صباح الخير', 'Good Morning');
    if (hour < 17) return t('مساء الخير', 'Good Afternoon');
    return t('مساء النور', 'Good Evening');
  }, [lang]);

  if (!isClientAuthed() || !session) return null;

  // Mock numbers based on state
  const totalBalance = 245000 + transactions.reduce((acc, t) => {
    if (t.status !== 'completed') return acc;
    if (t.type === 'deposit') return acc + t.amount;
    if (t.type === 'withdrawal') return acc - t.amount;
    return acc;
  }, 0);

  const profitAmount = totalBalance * 0.185;

  // Chart data
  const chartData = [
    { name: lang === 'ar' ? 'يناير' : 'Jan', value: totalBalance * 0.85, market: totalBalance * 0.88 },
    { name: lang === 'ar' ? 'فبراير' : 'Feb', value: totalBalance * 0.88, market: totalBalance * 0.89 },
    { name: lang === 'ar' ? 'مارس' : 'Mar', value: totalBalance * 0.91, market: totalBalance * 0.87 },
    { name: lang === 'ar' ? 'أبريل' : 'Apr', value: totalBalance * 0.94, market: totalBalance * 0.91 },
    { name: lang === 'ar' ? 'مايو' : 'May', value: totalBalance * 0.97, market: totalBalance * 0.92 },
    { name: lang === 'ar' ? 'يونيو' : 'Jun', value: totalBalance, market: totalBalance * 0.93 },
  ];

  const pieData = [
    { name: t('الأسهم العالمية', 'Global Equities'), value: totalBalance * 0.35, color: '#C9A84C' },
    { name: t('الصكوك والسندات', 'Sukuk & Fixed Income'), value: totalBalance * 0.25, color: '#334155' },
    { name: t('العقارات', 'Real Estate'), value: totalBalance * 0.20, color: '#0EA5E9' },
    { name: t('رأس المال الجريء', 'Venture Capital'), value: totalBalance * 0.15, color: '#8B5CF6' },
    { name: t('النقد والسيولة', 'Cash & Liquid'), value: totalBalance * 0.05, color: '#10B981' },
  ];

  // Actions
  const handleSignOut = () => {
    clearClientSession();
    navigate({ to: '/' });
  };

  const handleCreateTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(transferAmount);
    if (isNaN(amountNum) || amountNum <= 0) {
      showToast(t('يرجى إدخال مبلغ صحيح', 'Please enter a valid amount'));
      return;
    }
    if (transferType === 'withdrawal' && amountNum > totalBalance) {
      showToast(t('رصيدك غير كافٍ لإجراء هذه العملية', 'Insufficient balance for this operation'));
      return;
    }

    const newTx = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      type: transferType,
      amount: amountNum,
      date: new Date().toISOString().split('T')[0] || '2026-07-19',
      status: 'completed',
      method: transferBank === 'snb' ? 'Saudi National Bank (SNB)' : 'Al Rajhi Bank'
    };

    setTransactions([newTx, ...transactions]);
    setTransferAmount('');
    setTransferModalOpen(false);
    showToast(t('تمت العملية بنجاح وسيتم قيدها في كشف حسابك', 'Operation completed successfully and will be logged'));
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketTitle || !newTicketMessage) {
      showToast(t('يرجى ملء جميع الحقول', 'Please fill in all fields'));
      return;
    }

    const newTk = {
      id: `TK-${Math.floor(300 + Math.random() * 700)}`,
      title: newTicketTitle,
      titleEn: newTicketTitle,
      status: 'pending',
      date: new Date().toISOString().split('T')[0] || '2026-07-19',
      reply: null
    };

    setTickets([newTk, ...tickets]);
    setNewTicketTitle('');
    setNewTicketMessage('');
    showToast(t('تم إرسال تذكرتك بنجاح، سيقوم مستشارك بالرد خلال 24 ساعة', 'Ticket sent successfully, your advisor will reply within 24 hours'));
  };

  const handleBookMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMeetingDate) {
      showToast(t('يرجى اختيار التاريخ', 'Please select a date'));
      return;
    }

    const newMeet = {
      id: `MT-${Math.floor(500 + Math.random() * 500)}`,
      advisor: 'خالد بن الوليد',
      date: newMeetingDate,
      time: newMeetingTime,
      status: 'confirmed'
    };

    setMeetings([newMeet, ...meetings]);
    setNewMeetingDate('');
    showToast(t('تم حجز موعد الاستشارة وتأكيده بنجاح', 'Consultation meeting booked and confirmed successfully'));
  };

  // Excel Export
  const exportToExcel = () => {
    const data = transactions.map(t => ({
      'Transaction ID': t.id,
      'Type': t.type.toUpperCase(),
      'Amount': t.amount,
      'Date': t.date,
      'Status': t.status.toUpperCase(),
      'Method': t.method
    }));
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Transactions');
    XLSX.writeFile(workbook, `Tharwah_Transactions_${session.name}.xlsx`);
    showToast(t('تم تحميل كشف الحساب بصيغة Excel', 'Excel statement downloaded successfully'));
  };

  // PDF Export
  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.setFont("Helvetica", "bold");
    doc.text("THARWAH CAPITAL - PORTFOLIO REPORT", 20, 20);
    doc.setFont("Helvetica", "normal");
    doc.text(`Client Name: ${session.name}`, 20, 30);
    doc.text(`Account No: TH-9842105`, 20, 40);
    doc.text(`Total Valuation: SAR ${totalBalance.toLocaleString()}`, 20, 50);
    doc.text(`Date of Report: 2026-07-19`, 20, 60);
    doc.text("--------------------------------------------------", 20, 70);
    doc.text("Portfolio Asset Allocation:", 20, 80);
    pieData.forEach((item, index) => {
      doc.text(`- ${item.name}: SAR ${item.value.toLocaleString()}`, 25, 90 + (index * 10));
    });
    doc.save(`Tharwah_Report_${session.name}.pdf`);
    showToast(t('تم تحميل التقرير بصيغة PDF بنجاح', 'PDF report downloaded successfully'));
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] dark:bg-[#0D0D1A] flex font-[Cairo] relative text-text-primary transition-colors duration-300" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 left-6 md:left-auto md:w-96 bg-white dark:bg-[#20203A] border border-gold-primary rounded-xl p-4 shadow-2xl z-100 flex items-center gap-3 animate-in slide-in-from-bottom duration-300">
          <div className="w-8 h-8 rounded-full bg-gold-primary/20 flex items-center justify-center shrink-0">
            <Check className="w-5 h-5 text-gold-deep" />
          </div>
          <span className="text-sm font-bold text-text-primary">{toastMessage}</span>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {logoutModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-100 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1C1C34] border border-border-light dark:border-[#2D2D50] w-full max-w-md rounded-2xl p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-lg font-black mb-2">{t('هل تريد تسجيل الخروج؟', 'Do you want to sign out?')}</h3>
            <p className="text-sm text-text-secondary mb-6">{t('سيتم إنهاء جلستك الحالية وسيتعين عليك تسجيل الدخول مرة أخرى للوصول إلى محفظتك.', 'Your session will be closed and you will have to login again to access your portfolio.')}</p>
            <div className="flex items-center gap-3">
              <Button variant="danger" onClick={handleSignOut} className="flex-1 py-3">
                {t('نعم، اخرج', 'Yes, Sign Out')}
              </Button>
              <Button variant="ghost" onClick={() => setLogoutModalOpen(false)} className="flex-1 py-3 border border-border-default">
                {t('إلغاء', 'Cancel')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Deposit/Withdrawal Modal */}
      {transferModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-100 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1C1C34] border border-gold-primary/30 w-full max-w-lg rounded-2xl p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-black">{transferType === 'deposit' ? t('طلب إيداع أموال', 'Request Deposit') : t('طلب سحب أموال', 'Request Withdrawal')}</h3>
              <button onClick={() => setTransferModalOpen(false)} className="text-text-muted hover:text-text-primary">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleCreateTransfer} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-secondary block">{t('نوع المعاملة', 'Transaction Type')}</label>
                <div className="grid grid-cols-2 gap-2 bg-[#F1F5F9] dark:bg-[#13132A] p-1 rounded-lg">
                  <button type="button" onClick={() => setTransferType('deposit')} className={`py-2 rounded-md text-xs font-bold transition-all ${transferType === 'deposit' ? 'bg-white dark:bg-[#20203A] text-gold-deep shadow-sm' : 'text-text-muted'}`}>{t('إيداع', 'Deposit')}</button>
                  <button type="button" onClick={() => setTransferType('withdrawal')} className={`py-2 rounded-md text-xs font-bold transition-all ${transferType === 'withdrawal' ? 'bg-white dark:bg-[#20203A] text-red-500 shadow-sm' : 'text-text-muted'}`}>{t('سحب', 'Withdrawal')}</button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-secondary block">{t('المبلغ', 'Amount')}</label>
                <div className="relative">
                  <input required type="number" min="100" placeholder="0.00" value={transferAmount} onChange={(e) => setTransferAmount(e.target.value)} className="w-full bg-[#F8FAFC] dark:bg-[#13132A] border border-border-default rounded-md py-3 px-4 focus:border-gold-primary outline-none text-lg font-bold" />
                  <span className="absolute rtl:left-4 ltr:right-4 top-1/2 -translate-y-1/2 text-sm text-text-muted font-bold">SAR</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-secondary block">{t('البنك المرتبط', 'Associated Bank')}</label>
                <select value={transferBank} onChange={(e) => setTransferBank(e.target.value)} className="w-full bg-[#F8FAFC] dark:bg-[#13132A] border border-border-default rounded-md py-3 px-4 focus:border-gold-primary outline-none font-bold">
                  <option value="snb">{t('البنك الأهلي السعودي (الأساسي)', 'Saudi National Bank - SNB (Main)')}</option>
                  <option value="alrajhi">{t('مصرف الراجحي (الفرعي)', 'Al Rajhi Bank (Secondary)')}</option>
                </select>
              </div>

              <div className="bg-gold-light border border-border-gold rounded-xl p-4 flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-gold-deep shrink-0 mt-0.5" />
                <p className="text-xs text-text-secondary leading-relaxed">
                  {t(
                    'تخضع عمليات السحب والإيداع لمراجعة سريعة من مستشارك المالي لتأكيد مطابقتها لخطتك الاستثمارية وتجنب تسييل الأصول بأسعار غير ملائمة.',
                    'Withdrawal and deposit requests are subject to a quick review by your financial advisor to ensure compatibility with your investment plan.'
                  )}
                </p>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <Button type="submit" className="flex-1 py-3">
                  {t('إرسال الطلب والمتابعة', 'Submit Request')}
                </Button>
                <Button variant="ghost" onClick={() => setTransferModalOpen(false)} className="flex-1 py-3 border border-border-default">
                  {t('إلغاء', 'Cancel')}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SIDEBAR */}
      <aside className={`sticky top-0 h-screen bg-white dark:bg-[#20203A] border-r dark:border-l border-[#E2E8F0] dark:border-[#2D2D50] shadow-xl flex flex-col transition-all duration-300 ${collapsed ? 'w-[72px]' : 'w-[260px]'} z-90`}>
        {/* Header */}
        <div className="h-[64px] border-b border-[#E2E8F0] dark:border-[#2D2D50] flex items-center px-4 justify-between shrink-0">
          {!collapsed ? (
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg gradient-gold flex items-center justify-center shadow-gold-sm">
                <span className="font-black text-white text-lg">ر</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-sm font-black text-text-primary">{t('ثروة كابيتال', 'Tharwah Capital')}</span>
                <span className="text-[10px] font-medium text-text-muted">{t('لوحة المستثمر', 'Investor Dashboard')}</span>
              </div>
            </div>
          ) : (
            <div className="w-9 h-9 rounded-lg gradient-gold flex items-center justify-center shadow-gold-sm mx-auto">
              <span className="font-black text-white text-lg">ر</span>
            </div>
          )}
          
          <button onClick={() => setCollapsed(!collapsed)} className="p-1 rounded bg-secondary hover:bg-gold-light border border-border-default text-text-muted hover:text-gold-deep transition-all">
            {collapsed ? <Menu className="w-4 h-4" /> : (lang === 'ar' ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />)}
          </button>
        </div>

        {/* Client Profile Card */}
        {!collapsed ? (
          <div className="m-3 p-4 bg-gold-light border border-border-gold rounded-xl flex items-center gap-3 animate-in fade-in duration-200">
            <div className="w-11 h-11 rounded-full gradient-gold flex items-center justify-center text-white font-black text-lg shadow-gold-sm relative">
              A
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white ring-1 ring-emerald-500/20" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-black text-text-primary truncate">{session.name}</h4>
              <p className="text-[10px] text-text-muted font-mono truncate">TH-9842105</p>
              <span className="inline-block mt-1 px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 text-[9px] font-black">{t('ذهبي', 'Gold')}</span>
            </div>
          </div>
        ) : (
          <div className="my-4 flex justify-center">
            <div className="w-11 h-11 rounded-full gradient-gold flex items-center justify-center text-white font-black text-lg shadow-gold-sm relative">
              A
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white ring-1 ring-emerald-500/20" />
            </div>
          </div>
        )}

        {/* Navigation Menu */}
        <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-4">
          {/* Portfolio Group */}
          <div>
            {!collapsed && <h5 className="text-[10px] font-bold text-text-muted tracking-widest uppercase px-3 mb-2">{t('المحفظة', 'PORTFOLIO')}</h5>}
            <div className="space-y-1">
              {[
                { id: 'info', label: t('الرئيسية', 'Overview'), icon: Home },
                { id: 'investments', label: t('استثماراتي', 'My Investments'), icon: BarChart3 },
                { id: 'performance', label: t('الأداء', 'Performance'), icon: TrendingUp },
              ].map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === tab.id ? 'bg-gold-light text-gold-deep border-r-4 border-gold-primary font-black' : 'text-text-secondary hover:bg-gold-light/40 hover:text-gold-deep'
                } ${collapsed ? 'justify-center' : ''}`}>
                  <tab.icon className={`w-[18px] h-[18px] shrink-0 ${activeTab === tab.id ? 'text-gold-deep stroke-[2.5]' : 'text-text-muted'}`} />
                  {!collapsed && <span>{tab.label}</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Finance Group */}
          <div>
            {!collapsed && <h5 className="text-[10px] font-bold text-text-muted tracking-widest uppercase px-3 mb-2">{t('المالية', 'FINANCE')}</h5>}
            <div className="space-y-1">
              {[
                { id: 'banking', label: t('البنوك', 'Banking'), icon: Landmark },
                { id: 'transactions', label: t('المعاملات', 'Transactions'), icon: FileText },
                { id: 'reports', label: t('التقارير', 'Reports'), icon: BarChart2 },
              ].map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === tab.id ? 'bg-gold-light text-gold-deep border-r-4 border-gold-primary font-black' : 'text-text-secondary hover:bg-gold-light/40 hover:text-gold-deep'
                } ${collapsed ? 'justify-center' : ''}`}>
                  <tab.icon className={`w-[18px] h-[18px] shrink-0 ${activeTab === tab.id ? 'text-gold-deep stroke-[2.5]' : 'text-text-muted'}`} />
                  {!collapsed && <span>{tab.label}</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Communication Group */}
          <div>
            {!collapsed && <h5 className="text-[10px] font-bold text-text-muted tracking-widest uppercase px-3 mb-2">{t('التواصل', 'COMMUNICATION')}</h5>}
            <div className="space-y-1">
              {[
                { id: 'support', label: t('الدعم', 'Support'), icon: MessageSquare },
                { id: 'advisor', label: t('مستشاري', 'My Advisor'), icon: UserCircle },
                { id: 'settings', label: t('الإعدادات', 'Settings'), icon: Settings },
              ].map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === tab.id ? 'bg-gold-light text-gold-deep border-r-4 border-gold-primary font-black' : 'text-text-secondary hover:bg-gold-light/40 hover:text-gold-deep'
                } ${collapsed ? 'justify-center' : ''}`}>
                  <tab.icon className={`w-[18px] h-[18px] shrink-0 ${activeTab === tab.id ? 'text-gold-deep stroke-[2.5]' : 'text-text-muted'}`} />
                  {!collapsed && <span>{tab.label}</span>}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Footer Area */}
        <div className="border-t border-[#E2E8F0] dark:border-[#2D2D50] p-2 space-y-1 shrink-0">
          {/* Light/Dark Toggle */}
          <button onClick={toggleDarkMode} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[11px] font-bold text-text-secondary hover:bg-secondary transition-all ${collapsed ? 'justify-center' : ''}`}>
            {isDarkMode ? '☀️' : '🌙'}
            {!collapsed && <span>{isDarkMode ? t('المظهر الفاتح', 'Light Mode') : t('المظهر الداكن', 'Dark Mode')}</span>}
          </button>

          {/* Return to site */}
          <Link to="/" className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[11px] font-bold text-text-secondary hover:text-gold-deep hover:bg-secondary transition-all ${collapsed ? 'justify-center' : ''}`}>
            <Globe className="w-4 h-4 text-text-muted" />
            {!collapsed && <span>{t('العودة للموقع الرئيسي', 'Return to Main Site')}</span>}
          </Link>

          {/* Logout */}
          <button onClick={() => setLogoutModalOpen(true)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all ${collapsed ? 'justify-center' : ''}`}>
            <LogOut className="w-[18px] h-[18px]" />
            {!collapsed && <span>{t('تسجيل الخروج', 'Sign Out')}</span>}
          </button>
        </div>
      </aside>

      {/* MAIN MAIN CONTENT CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* TOPBAR */}
        <header className="sticky top-0 z-80 h-[64px] bg-white/80 dark:bg-[#13132A]/80 backdrop-blur-md border-b border-[#E2E8F0] dark:border-[#2D2D50] flex items-center justify-between px-6">
          {/* Left / Right Breadcrumb */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-text-muted">{t('لوحة المستثمر', 'Investor')}</span>
            <ChevronLeft className="w-3.5 h-3.5 text-text-muted" />
            <span className="text-xs font-black text-gold-deep">
              {activeTab === 'info' && t('الرئيسية', 'Overview')}
              {activeTab === 'investments' && t('استثماراتي', 'My Investments')}
              {activeTab === 'performance' && t('الأداء', 'Performance')}
              {activeTab === 'banking' && t('البنوك', 'Banking')}
              {activeTab === 'transactions' && t('المعاملات', 'Transactions')}
              {activeTab === 'reports' && t('التقارير', 'Reports')}
              {activeTab === 'support' && t('الدعم والمساعدة', 'Support & Assistance')}
              {activeTab === 'advisor' && t('مستشاري المالي', 'My Advisor')}
              {activeTab === 'settings' && t('الإعدادات', 'Settings')}
            </span>
          </div>

          {/* Middle Status Area */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-xs font-bold text-emerald-600">{t('المحفظة نشطة', 'Portfolio Active')}</span>
            </div>
            <div className="w-[1px] h-4 bg-border-light" />
            <div className="flex items-center gap-1.5 text-[11px] text-text-muted">
              <RefreshCw className="w-3 h-3 text-text-muted animate-spin-slow" />
              <span>{t('آخر تحديث: منذ دقيقتين', 'Last updated: 2 mins ago')}</span>
            </div>
          </div>

          {/* Right Tools Area */}
          <div className="flex items-center gap-4">
            {/* Lang switcher */}
            <button onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} className="px-2.5 py-1.5 rounded-lg border border-border-default bg-secondary hover:bg-gold-light text-xs font-black text-text-primary transition-all">
              {lang === 'ar' ? 'English' : 'العربية'}
            </button>

            {/* Notification bell */}
            <button onClick={() => setNotificationsOpen(!notificationsOpen)} className="relative p-2 rounded-lg hover:bg-[#F1F5F9] dark:hover:bg-[#20203A] text-text-secondary transition-all">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white ring-1 ring-rose-500/20" />
            </button>

            {/* Notification Dropdown */}
            {notificationsOpen && (
              <div className="absolute top-14 rtl:left-6 ltr:right-6 w-80 bg-white dark:bg-[#1C1C34] border border-border-light dark:border-[#2D2D50] rounded-xl shadow-2xl p-4 z-95">
                <h4 className="text-sm font-black border-b border-border-light pb-2 mb-2">{t('الإشعارات الواردة', 'Notifications')}</h4>
                <div className="space-y-3">
                  <div className="p-2.5 rounded-lg bg-gold-light/50 border border-border-gold/30">
                    <p className="text-xs text-text-primary font-bold">{t('مرحباً بك في لوحة تحكم ثروة كابيتال الجديدة', 'Welcome to the new Tharwah Capital Dashboard')}</p>
                    <span className="text-[10px] text-text-muted">منذ ساعة</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                    <p className="text-xs text-text-primary font-bold">{t('تم استلام دفعة الأرباح الموزعة وإعادة استثمارها', 'Dividend payment received and reinvested')}</p>
                    <span className="text-[10px] text-text-muted">منذ يومين</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 p-6 overflow-y-auto space-y-6">

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'info' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              
              {/* Welcome Card */}
              <div className="bg-gradient-to-r from-gold-primary/10 to-gold-deep/5 border border-border-gold rounded-2xl p-6 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 relative z-10">
                  <h2 className="text-2xl font-black text-text-primary">{greeting}، {session.name} 👋</h2>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {t(
                      'نحن فخورون بمواكبة رحلتك المالية وتنمية ثروتك باحترافية وأمان ومطابقة كاملة للقيم الشرعية.',
                      'We are proud to partner on your financial journey, growing your wealth professionally and securely.'
                    )}
                  </p>
                  <div className="flex flex-wrap gap-4 text-xs font-bold text-text-secondary pt-2">
                    <span className="bg-white dark:bg-primary border px-2.5 py-1 rounded-lg">📍 {t('الرقم المرجعي', 'Acc No')}: TH-9842105</span>
                    <span className="bg-white dark:bg-primary border px-2.5 py-1 rounded-lg">⭐ {t('العضوية', 'Tier')}: {t('ذهبي', 'Gold')}</span>
                    <span className="bg-white dark:bg-primary border px-2.5 py-1 rounded-lg">📈 {t('معدل النمو', 'Returns')}: +18.5%</span>
                  </div>
                </div>

                <div className="flex gap-2 relative z-10">
                  <Button onClick={() => { setTransferType('deposit'); setTransferModalOpen(true); }} className="gap-1.5 text-xs py-2.5 px-4">
                    <Plus className="w-4 h-4" /> {t('إيداع أموال', 'Deposit')}
                  </Button>
                  <Button variant="ghost" onClick={() => { setTransferType('withdrawal'); setTransferModalOpen(true); }} className="gap-1.5 text-xs py-2.5 px-4 border border-border-default">
                    <ArrowDownLeft className="w-4 h-4 text-red-500" /> {t('طلب سحب', 'Withdraw')}
                  </Button>
                </div>

                {/* Light backgrounds */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-gold-primary/20 rounded-full blur-[60px] pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-48 h-48 bg-gold-deep/10 rounded-full blur-[40px] pointer-events-none" />
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="p-6">
                  <div className="text-text-muted text-xs font-bold mb-1">{t('القيمة الإجمالية للمحفظة', 'Total Portfolio Valuation')}</div>
                  <div className="text-2xl font-black text-text-primary mb-1">SAR {totalBalance.toLocaleString()}</div>
                  <div className="text-xs text-emerald-500 font-bold flex items-center gap-1">
                    <ArrowUpRight className="w-3.5 h-3.5" /> +18.5% (+SAR {profitAmount.toLocaleString()})
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="text-text-muted text-xs font-bold mb-1">{t('صافي أرباح المحفظة', 'Net Profit / Growth')}</div>
                  <div className="text-2xl font-black text-emerald-600 mb-1">SAR {profitAmount.toLocaleString()}</div>
                  <div className="text-xs text-text-muted">{t('منذ تاريخ بدء الاستثمار', 'Since inception date')}</div>
                </Card>

                <Card className="p-6">
                  <div className="text-text-muted text-xs font-bold mb-1">{t('مستوى المخاطرة', 'Risk profile level')}</div>
                  <div className="text-2xl font-black text-text-primary mb-1">{t('متوازن ومحافظ', 'Balanced/Conservative')}</div>
                  <div className="text-xs text-gold-deep font-bold">💎 {t('متوافق مع الشريعة', '100% Shariah Compliant')}</div>
                </Card>

                <Card className="p-6">
                  <div className="text-text-muted text-xs font-bold mb-1">{t('أصول مستثمرة نشطة', 'Active Assets')}</div>
                  <div className="text-2xl font-black text-text-primary mb-1">5 {t('أصول', 'Assets')}</div>
                  <div className="text-xs text-text-muted">{t('موزعة بين العقار والأسهم والصكوك', 'Allocated across sectors')}</div>
                </Card>
              </div>

              {/* Chart & Allocation row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Growth Chart */}
                <Card className="p-6 lg:col-span-2 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-black flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-gold-deep" /> {t('أداء المحفظة ونمو الثروة', 'Portfolio Performance & Growth')}
                    </h3>
                    <span className="text-[11px] text-text-muted">{t('آخر 6 أشهر', 'Past 6 Months')}</span>
                  </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#C9A84C" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#C9A84C" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorMarket" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.15}/>
                            <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} />
                        <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                        <ChartTooltip />
                        <Area type="monotone" name={t('محفظتي', 'My Portfolio')} dataKey="value" stroke="#C9A84C" strokeWidth={2.5} fillOpacity={1} fill="url(#colorVal)" />
                        <Area type="monotone" name={t('مؤشر السوق', 'Market Index')} dataKey="market" stroke="#0EA5E9" strokeWidth={1.5} strokeDasharray="3 3" fillOpacity={1} fill="url(#colorMarket)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                {/* Allocation Pie */}
                <Card className="p-6 space-y-4">
                  <h3 className="text-base font-black flex items-center gap-2">
                    <Activity className="w-5 h-5 text-gold-deep" /> {t('توزيع وتكامل الأصول', 'Asset Allocation')}
                  </h3>
                  <div className="h-44 relative flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={75} paddingAngle={3} dataKey="value">
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <ChartTooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute text-center">
                      <span className="text-[11px] text-text-muted block">{t('رأس المال', 'Valuation')}</span>
                      <span className="text-sm font-black text-text-primary">SAR {(totalBalance/1000).toFixed(0)}k</span>
                    </div>
                  </div>
                  
                  {/* Legend list */}
                  <div className="space-y-1.5 max-h-32 overflow-y-auto">
                    {pieData.map((item, index) => (
                      <div key={index} className="flex items-center justify-between text-xs font-bold text-text-secondary">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                          <span className="truncate">{item.name}</span>
                        </div>
                        <span className="font-mono">{((item.value / totalBalance) * 100).toFixed(0)}%</span>
                      </div>
                    ))}
                  </div>
                </Card>

              </div>
            </div>
          )}

          {/* TAB 2: MY INVESTMENTS */}
          {activeTab === 'investments' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black">{t('تفاصيل ومكونات الأصول الاستثمارية', 'Portfolio Asset Holdings')}</h2>
                  <p className="text-xs text-text-muted">{t('كشف بكافة الأصول والأسهم والصكوك المملوكة لمحفظتك حالياً', 'List of all assets, stocks, and sukuk owned by your portfolio')}</p>
                </div>
                <Button onClick={exportToPDF} className="gap-1.5 text-xs py-2 px-3">
                  <Download className="w-4 h-4" /> {t('تحميل ملف الأصول PDF', 'Export PDF')}
                </Button>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Real Estate card */}
                <Card className="p-5 border-l-4 border-l-gold-primary">
                  <h4 className="font-black text-sm text-text-primary mb-2 flex items-center justify-between">
                    <span>🏢 {t('عقارات وأصول مدرة للدخل', 'Real Estate Funds')}</span>
                    <span className="text-xs bg-gold-light text-gold-deep px-2 py-0.5 rounded font-mono">20%</span>
                  </h4>
                  <div className="text-xl font-black mb-1">SAR {(totalBalance * 0.20).toLocaleString()}</div>
                  <p className="text-xs text-text-muted mb-4">{t('صناديق ريت عقارية مرخصة محلياً وعالمياً', 'Licensed REIT real estate funds locally and globally')}</p>
                  <div className="text-xs font-bold text-text-secondary space-y-1.5 border-t pt-3">
                    <div className="flex justify-between"><span>{t('العائد المتوقع', 'Annual Yield')}</span><span className="text-emerald-500 font-mono">+7.2%</span></div>
                    <div className="flex justify-between"><span>{t('القيمة السوقية', 'Valuation')}</span><span className="font-mono">SAR {(totalBalance * 0.20).toLocaleString()}</span></div>
                  </div>
                </Card>

                {/* Sukuk card */}
                <Card className="p-5 border-l-4 border-l-sky-500">
                  <h4 className="font-black text-sm text-text-primary mb-2 flex items-center justify-between">
                    <span>📜 {t('صكوك تمويلية وسندات', 'Sukuk & Fixed Income')}</span>
                    <span className="text-xs bg-sky-50 dark:bg-sky-500/10 text-sky-600 px-2 py-0.5 rounded font-mono">25%</span>
                  </h4>
                  <div className="text-xl font-black mb-1">SAR {(totalBalance * 0.25).toLocaleString()}</div>
                  <p className="text-xs text-text-muted mb-4">{t('صكوك سيادية وحكومية منخفضة المخاطر', 'Low-risk sovereign and governmental Sukuk')}</p>
                  <div className="text-xs font-bold text-text-secondary space-y-1.5 border-t pt-3">
                    <div className="flex justify-between"><span>{t('العائد المتوقع', 'Annual Yield')}</span><span className="text-emerald-500 font-mono">+5.8%</span></div>
                    <div className="flex justify-between"><span>{t('القيمة السوقية', 'Valuation')}</span><span className="font-mono">SAR {(totalBalance * 0.25).toLocaleString()}</span></div>
                  </div>
                </Card>

                {/* Global equities */}
                <Card className="p-5 border-l-4 border-l-violet-500">
                  <h4 className="font-black text-sm text-text-primary mb-2 flex items-center justify-between">
                    <span>🌍 {t('الأسهم العالمية المتوافقة', 'Global Shariah Equities')}</span>
                    <span className="text-xs bg-violet-50 dark:bg-violet-500/10 text-violet-600 px-2 py-0.5 rounded font-mono">35%</span>
                  </h4>
                  <div className="text-xl font-black mb-1">SAR {(totalBalance * 0.35).toLocaleString()}</div>
                  <p className="text-xs text-text-muted mb-4">{t('أسهم القيادة والنمو لشركات التقنية والتطوير', 'Blue-chip technology and development growth stocks')}</p>
                  <div className="text-xs font-bold text-text-secondary space-y-1.5 border-t pt-3">
                    <div className="flex justify-between"><span>{t('العائد المتوقع', 'Annual Yield')}</span><span className="text-emerald-500 font-mono">+12.4%</span></div>
                    <div className="flex justify-between"><span>{t('القيمة السوقية', 'Valuation')}</span><span className="font-mono">SAR {(totalBalance * 0.35).toLocaleString()}</span></div>
                  </div>
                </Card>
              </div>

              {/* Table of specific assets */}
              <Card className="p-6 overflow-hidden">
                <h3 className="font-black text-base mb-4">{t('أداء وتفاصيل الأصول الفردية', 'Individual Asset Breakdown')}</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm font-bold text-text-secondary text-right rtl:text-right ltr:text-left">
                    <thead>
                      <tr className="border-b text-xs text-text-muted uppercase">
                        <th className="pb-3">{t('الأصل الاستثماري', 'Asset / Holding')}</th>
                        <th className="pb-3">{t('فئة الأصول', 'Class')}</th>
                        <th className="pb-3">{t('نسبة التوزيع', 'Weight')}</th>
                        <th className="pb-3">{t('القيمة الإجمالية', 'Valuation')}</th>
                        <th className="pb-3">{t('معدل الربح/الخسارة', 'Profit/Loss')}</th>
                        <th className="pb-3">{t('حالة الأصل', 'Status')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {[
                        { name: t('صندوق الراجحي العقاري الوقفي', 'Al Rajhi RE Waqf Fund'), type: t('عقارات', 'Real Estate'), weight: '12%', val: totalBalance * 0.12, profit: '+14.5%', status: 'active' },
                        { name: t('صكوك الحكومة السعودية السيادية', 'KSA Sovereign Sukuk V5'), type: t('صكوك', 'Sukuk'), weight: '20%', val: totalBalance * 0.20, profit: '+5.4%', status: 'active' },
                        { name: t('أسهم مايكروسوفت متوافقة', 'Microsoft Corp Shariah Stock'), type: t('أسهم عالمية', 'Global Equities'), weight: '15%', val: totalBalance * 0.15, profit: '+24.1%', status: 'active' },
                        { name: t('أسهم شركة أبل متوافقة', 'Apple Inc Shariah Stock'), type: t('أسهم عالمية', 'Global Equities'), weight: '12%', val: totalBalance * 0.12, profit: '+18.2%', status: 'active' },
                        { name: t('محفظة النقد السائل المرنة', 'Tharwah Liquid Cash Fund'), type: t('نقد وسيولة', 'Liquid Cash'), weight: '5%', val: totalBalance * 0.05, profit: '+3.2%', status: 'active' },
                      ].map((asset, i) => (
                        <tr key={i} className="hover:bg-secondary/40 transition-colors">
                          <td className="py-3.5 text-text-primary font-black">{asset.name}</td>
                          <td className="py-3.5">{asset.type}</td>
                          <td className="py-3.5 font-mono">{asset.weight}</td>
                          <td className="py-3.5 font-mono">SAR {asset.val.toLocaleString()}</td>
                          <td className="py-3.5 text-emerald-500 font-mono">{asset.profit}</td>
                          <td className="py-3.5"><span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 text-xs font-black">{t('نشط', 'Active')}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}

          {/* TAB 3: PERFORMANCE */}
          {activeTab === 'performance' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black">{t('تحليل الأداء التاريخي والنمو', 'Portfolio Performance Analytics')}</h2>
                  <p className="text-xs text-text-muted">{t('تحليل ومقارنة لمؤشرات الأداء ومستويات التقلب', 'Deep dive into performance indicators and comparison')}</p>
                </div>
              </div>

              {/* Bar comparison Chart */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="p-6 lg:col-span-2 space-y-4">
                  <h3 className="font-black text-sm">{t('مقارنة العوائد بالمؤشرات العالمية المرجعية', 'Returns Comparison with Benchmark Indices')}</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} />
                        <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                        <ChartTooltip />
                        <Legend />
                        <Bar name={t('محفظة ثروة الخاصة بك', 'My Tharwah Portfolio')} dataKey="value" fill="#C9A84C" radius={[4, 4, 0, 0]} />
                        <Bar name={t('مؤشر السوق العام TASI', 'TASI Stock Index')} dataKey="market" fill="#94A3B8" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                <Card className="p-6 space-y-4">
                  <h3 className="font-black text-sm">{t('تحليل المخاطر والأمان', 'Risk & Protection Ratios')}</h3>
                  <div className="space-y-4 text-xs font-bold text-text-secondary">
                    <div className="p-3 bg-secondary rounded-lg border">
                      <div className="text-text-muted mb-1">{t('نسبة شارب لتحديد جودة الأداء', 'Sharpe Ratio')}</div>
                      <div className="text-lg font-black font-mono">1.82</div>
                      <span className="text-[10px] text-emerald-500">★ {t('أداء ممتاز نسبة للمخاطر', 'Excellent risk-adjusted returns')}</span>
                    </div>
                    <div className="p-3 bg-secondary rounded-lg border">
                      <div className="text-text-muted mb-1">{t('معدل التقلب السنوي الانحراف المعياري', 'Annualized Volatility')}</div>
                      <div className="text-lg font-black font-mono">4.21%</div>
                      <span className="text-[10px] text-emerald-500">✓ {t('تقلب منخفض ومستقر', 'Stable and secure')}</span>
                    </div>
                    <div className="p-3 bg-secondary rounded-lg border">
                      <div className="text-text-muted mb-1">{t('الحد الأقصى للهبوط التاريخي', 'Max Drawdown')}</div>
                      <div className="text-lg font-black font-mono">-1.5%</div>
                      <span className="text-[10px] text-emerald-500">🛡️ {t('حماية فائقة لراس المال', 'High principal protection')}</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* TAB 4: BANKING */}
          {activeTab === 'banking' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black">{t('الحسابات البنكية ومطابقة التحويلات', 'Linked Bank Accounts')}</h2>
                  <p className="text-xs text-text-muted">{t('إدارة حساباتك البنكية المعتمدة لعمليات السحب والإيداع السريعة', 'Manage your verified bank accounts for fast transfers')}</p>
                </div>
              </div>

              {/* Warning strip */}
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex items-start gap-3">
                <Shield className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-black text-sm text-text-primary">{t('أمان الحساب وحمايتك هي أولويتنا القصوى', 'Account Security and Client Protection')}</h4>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {t(
                      'لا يسمح بإجراء سحوبات إلا للحسابات المسجلة باسمك والمعتمدة مسبقاً لدى ثروة كابيتال. لتغيير أو تحديث بيانات حسابك يرجى رفع طلب لتحديث البيانات البنكية.',
                      'Withdrawals are only permitted to bank accounts matching your legal name. To register a new bank account, please file an official request.'
                    )}
                  </p>
                </div>
              </div>

              {/* Bank Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Main Account */}
                <Card className="p-6 space-y-4 border-l-4 border-l-emerald-500 relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded font-black">{t('الحساب البنكي الرئيسي', 'Primary Account')}</span>
                    <span className="text-xs font-mono font-bold text-text-muted">SAUDI NATIONAL BANK</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-[11px] text-text-muted uppercase tracking-wider">{t('رقم الحساب', 'Account Number')}</div>
                    <div className="text-lg font-black font-mono">1234567890</div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[11px] text-text-muted uppercase tracking-wider">IBAN</div>
                    <div className="text-sm font-bold font-mono">SA93 3000 0000 1234 5678 9012</div>
                  </div>

                  <div className="flex justify-between items-center text-xs font-bold pt-2 border-t text-text-muted">
                    <span>{t('حالة الحساب', 'Status')}: <span className="text-emerald-500">✓ {t('موثق ونشط', 'Verified & Active')}</span></span>
                  </div>
                </Card>

                {/* Secondary Account */}
                <Card className="p-6 space-y-4 border-l-4 border-l-sky-500 relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-sky-500/10 text-sky-600 px-2 py-0.5 rounded font-black">{t('الحساب البنكي الثانوي', 'Secondary Account')}</span>
                    <span className="text-xs font-mono font-bold text-text-muted">AL RAJHI BANK</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-[11px] text-text-muted uppercase tracking-wider">{t('رقم الحساب', 'Account Number')}</div>
                    <div className="text-lg font-black font-mono">9876543210</div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[11px] text-text-muted uppercase tracking-wider">IBAN</div>
                    <div className="text-sm font-bold font-mono">SA82 8000 0000 9876 5432 1098</div>
                  </div>

                  <div className="flex justify-between items-center text-xs font-bold pt-2 border-t text-text-muted">
                    <span>{t('حالة الحساب', 'Status')}: <span className="text-emerald-500">✓ {t('موثق ونشط', 'Verified & Active')}</span></span>
                  </div>
                </Card>
              </div>

              {/* Request form or notification */}
              <Card className="p-6 space-y-4">
                <h3 className="font-black text-base">{t('طلب إضافة أو تعديل الحسابات البنكية', 'Add or Modify Bank Account')}</h3>
                <p className="text-xs text-text-secondary">
                  {t(
                    'لتعديل بيانات الحساب أو تسجيل بنك جديد، يرجى تقديم طلب رسمي. سيقوم مستشارك المالي بالتواصل معك هاتفياً خلال 24 ساعة للتحقق من الهوية والأوراق ومطابقة الاسم وتحديث الحساب.',
                    'To update banking data please submit your request and your advisor will contact you within 24 hours to complete the required security procedures.'
                  )}
                </p>
                
                {bankRequestSent ? (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-xs text-emerald-600 font-bold flex items-center gap-2">
                    <Check className="w-4 h-4" /> {t('تم إرسال الطلب بنجاح وهو قيد المراجعة حالياً من مستشارك المالي.', 'Your request was submitted and is currently being processed by your advisor.')}
                  </div>
                ) : (
                  <Button onClick={() => { setBankPhoneRequestSent(true); showToast(t('تم تقديم طلب تحديث البيانات البنكية', 'Bank update request submitted successfully')); }} className="text-xs font-black py-2.5 px-4">
                    {t('تقديم طلب تحديث البيانات البنكية والاتصال', 'Request Bank Update & Call')}
                  </Button>
                )}
              </Card>
            </div>
          )}

          {/* TAB 5: TRANSACTIONS */}
          {activeTab === 'transactions' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black">{t('سجل المعاملات والعمليات المالية', 'Financial Transactions History')}</h2>
                  <p className="text-xs text-text-muted">{t('متابعة وتوثيق كافة العمليات المالية من إيداعات وسحوبات وتوزيعات', 'Monitor and verify all cash flows, deposits, withdrawals and dividends')}</p>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => { setTransferType('deposit'); setTransferModalOpen(true); }} className="gap-1 px-3 py-2 text-xs">
                    <Plus className="w-4 h-4" /> {t('طلب معاملة جديدة', 'New Transfer')}
                  </Button>
                  <Button onClick={exportToExcel} variant="ghost" className="gap-1 px-3 py-2 text-xs border border-border-default hover:bg-secondary">
                    <FileSpreadsheet className="w-4 h-4 text-emerald-600" /> {t('تصدير إكسل', 'Export Excel')}
                  </Button>
                </div>
              </div>

              {/* Transactions list */}
              <Card className="p-6 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm font-bold text-text-secondary text-right rtl:text-right ltr:text-left">
                    <thead>
                      <tr className="border-b text-xs text-text-muted uppercase">
                        <th className="pb-3">{t('معرف العملية', 'Transaction ID')}</th>
                        <th className="pb-3">{t('نوع العملية', 'Type')}</th>
                        <th className="pb-3">{t('المبلغ', 'Amount')}</th>
                        <th className="pb-3">{t('التاريخ', 'Date')}</th>
                        <th className="pb-3">{t('البنك / الطريقة', 'Method')}</th>
                        <th className="pb-3">{t('الحالة', 'Status')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {transactions.map((tx) => (
                        <tr key={tx.id} className="hover:bg-secondary/40 transition-colors">
                          <td className="py-3.5 text-text-primary font-mono">{tx.id}</td>
                          <td className="py-3.5 capitalize">
                            <span className="flex items-center gap-1.5">
                              {tx.type === 'deposit' && <ArrowUpRight className="w-4 h-4 text-emerald-500" />}
                              {tx.type === 'withdrawal' && <ArrowDownLeft className="w-4 h-4 text-rose-500" />}
                              {tx.type === 'dividend' && <Star className="w-4 h-4 text-gold-deep" />}
                              {tx.type === 'deposit' ? t('إيداع', 'Deposit') : tx.type === 'withdrawal' ? t('سحب', 'Withdrawal') : t('توزيع أرباح', 'Dividend')}
                            </span>
                          </td>
                          <td className={`py-3.5 font-mono ${tx.type === 'withdrawal' ? 'text-rose-500' : 'text-emerald-500'}`}>
                            {tx.type === 'withdrawal' ? '-' : '+'}{tx.amount.toLocaleString()} SAR
                          </td>
                          <td className="py-3.5 font-mono">{tx.date}</td>
                          <td className="py-3.5 text-xs font-medium">{tx.method}</td>
                          <td className="py-3.5">
                            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 text-xs font-black">
                              {t('مكتملة', 'Completed')}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}

          {/* TAB 6: REPORTS */}
          {activeTab === 'reports' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black">{t('التقارير وكشوفات الحساب المعتمدة', 'Investment Reports & Statements')}</h2>
                  <p className="text-xs text-text-muted">{t('توليد وتصدير التقارير المالية الدورية لمحفظتك بصيغ رسمية', 'Generate and download certified financial statements and reports')}</p>
                </div>
              </div>

              {/* PDF generator widget */}
              <Card className="p-6 space-y-6">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b pb-6">
                  <div className="space-y-1">
                    <h3 className="font-black text-base">{t('تقرير الأداء الشامل والربع سنوي', 'Comprehensive Quarterly Valuation Report')}</h3>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {t(
                        'كشف رسمي معتمد من ثروة كابيتال يوضح القيمة الدقيقة للأصول ومقارنتها وتقرير العوائد وجميع المعاملات التي تمت في الفترة من أجل تدقيق الحساب والزكاة والجمارك والأغراض الرسمية.',
                        'Certified statement summarizing all holdings, dividends, asset valuations, and cash-flows for official, tax and Zakat audit purposes.'
                      )}
                    </p>
                  </div>
                  <Button onClick={exportToPDF} className="gap-1.5 whitespace-nowrap text-xs font-black py-2.5 px-4">
                    <Download className="w-4 h-4" /> {t('توليد وتحميل التقرير PDF', 'Generate Certified Report')}
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="p-4 bg-secondary rounded-xl border flex items-center justify-between">
                    <div>
                      <h4 className="font-black text-sm text-text-primary">{t('التقرير الربع سنوي - الربع الثاني 2026', 'Quarterly Report - Q2 2026')}</h4>
                      <span className="text-[10px] text-text-muted">{t('جاهز للتحميل • تاريخ الإصدار 2026-07-01', 'Ready to download • Released July 1st, 2026')}</span>
                    </div>
                    <button onClick={exportToPDF} className="p-2 rounded-lg bg-gold-light text-gold-deep hover:bg-gold-primary hover:text-white transition-all">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-4 bg-secondary rounded-xl border flex items-center justify-between">
                    <div>
                      <h4 className="font-black text-sm text-text-primary">{t('كشف الحساب الضريبي والزكاة 2025', 'Zakat & Tax Statement 2025')}</h4>
                      <span className="text-[10px] text-text-muted">{t('جاهز للتحميل • تم اعتماده من المدقق الشرعي', 'Ready to download • Certified by Shariah Board')}</span>
                    </div>
                    <button onClick={exportToPDF} className="p-2 rounded-lg bg-gold-light text-gold-deep hover:bg-gold-primary hover:text-white transition-all">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* TAB 7: SUPPORT */}
          {activeTab === 'support' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black">{t('الدعم المباشر والطلبات الاستشارية', 'Support & Communication')}</h2>
                  <p className="text-xs text-text-muted">{t('افتح تذكرة جديدة لمستشارك المالي أو تابع الردود على طلباتك السابقة', 'Open a new ticket for your financial advisor or check your previous requests')}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Form to submit ticket */}
                <Card className="p-6 lg:col-span-1 space-y-4 h-fit">
                  <h3 className="font-black text-base flex items-center gap-1.5">
                    <MessageSquare className="w-5 h-5 text-gold-deep" /> {t('أرسل تذكرة دعم لمستشارك', 'Submit Support Ticket')}
                  </h3>
                  <form onSubmit={handleCreateTicket} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-text-secondary block">{t('موضوع الطلب', 'Subject / Title')}</label>
                      <input required type="text" placeholder={t('مثال: استفسار بخصوص الأرباح', 'e.g. Dividend distribution inquiry')} value={newTicketTitle} onChange={(e) => setNewTicketTitle(e.target.value)} className="w-full bg-[#F8FAFC] dark:bg-[#13132A] border border-border-default rounded-md py-2 px-3 focus:border-gold-primary outline-none text-xs font-bold" />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-text-secondary block">{t('رسالتك بالتفصيل', 'Your Message')}</label>
                      <textarea required rows={4} placeholder={t('اكتب استفسارك المالي أو طلبك هنا بالتفصيل...', 'Describe your financial inquiry here...')} value={newTicketMessage} onChange={(e) => setNewTicketMessage(e.target.value)} className="w-full bg-[#F8FAFC] dark:bg-[#13132A] border border-border-default rounded-md py-2 px-3 focus:border-gold-primary outline-none text-xs font-bold resize-none" />
                    </div>

                    <Button type="submit" className="w-full py-2.5 text-xs gap-1.5">
                      <Send className="w-4 h-4" /> {t('إرسال التذكرة ومتابعة', 'Send Message')}
                    </Button>
                  </form>
                </Card>

                {/* Tickets list */}
                <Card className="p-6 lg:col-span-2 space-y-4">
                  <h3 className="font-black text-base">{t('طلبات الدعم والاستشارات السابقة', 'Support Tickets History')}</h3>
                  
                  {tickets.length === 0 ? (
                    <div className="text-center py-12 text-text-muted text-xs font-bold">
                      {t('لا توجد طلبات دعم سابقة', 'No previous support tickets')}
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      {tickets.map((tk) => (
                        <div key={tk.id} className="p-4 rounded-xl border bg-secondary/30 space-y-2">
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span className="text-text-primary font-black">{lang === 'ar' ? tk.title : tk.titleEn}</span>
                            <span className="font-mono text-[10px] text-text-muted">{tk.date} • {tk.id}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] text-text-muted">{t('النوع: تذكرة دعم مالي', 'Type: Financial Ticket')}</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                              tk.status === 'answered' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-amber-500/10 text-amber-600'
                            }`}>
                              {tk.status === 'answered' ? t('تم الرد', 'Answered') : t('قيد المراجعة', 'Pending')}
                            </span>
                          </div>

                          {tk.reply && (
                            <div className="mt-3 p-3 rounded-lg bg-gold-light/40 border border-border-gold text-xs leading-relaxed text-text-secondary">
                              <span className="font-black block text-gold-deep mb-1">💬 {t('رد مستشارك خالد بن الوليد:', 'Reply from Advisor Khaled:')}</span>
                              {tk.reply}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              </div>
            </div>
          )}

          {/* TAB 8: ADVISOR */}
          {activeTab === 'advisor' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black">{t('المستشار المالي المخصص لحسابك', 'Personal Financial Advisor')}</h2>
                  <p className="text-xs text-text-muted">{t('تواصل وتفاعل مع خبير إدارة الثروات المسؤول عن محفظتك مباشرة', 'Consult and book private meetings with the wealth expert managing your account')}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Advisor Bio */}
                <Card className="p-6 lg:col-span-1 text-center space-y-4">
                  <div className="w-24 h-24 rounded-full gradient-gold mx-auto flex items-center justify-center text-white text-3xl font-black shadow-gold-md">
                    خ
                  </div>
                  <div>
                    <h3 className="font-black text-lg text-text-primary">خالد بن الوليد</h3>
                    <p className="text-xs text-text-muted">{t('رئيس قسم استشارات وإدارة الثروات للعملاء المتميزين', 'Head of Wealth Management & Client Consulting')}</p>
                  </div>
                  <div className="text-xs font-bold text-text-secondary space-y-2 border-t pt-4 text-right rtl:text-right ltr:text-left">
                    <div>📧 {t('البريد الإلكتروني', 'Email')}: <span className="font-mono text-text-primary">khaled.w@tharwahcapital.com</span></div>
                    <div>📞 {t('الهاتف الداخلي', 'Direct Line')}: <span className="font-mono text-text-primary">+966 11 942 1052</span></div>
                    <div>💼 {t('الخبرة الاستشارية', 'Experience')}: <span className="text-text-primary">12 {t('عاماً في الأسواق', 'years')}</span></div>
                  </div>
                </Card>

                {/* Consultation Booking & Meeting list */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Book Consult */}
                  <Card className="p-6 space-y-4">
                    <h3 className="font-black text-base flex items-center gap-1.5">
                      <Calendar className="w-5 h-5 text-gold-deep" /> {t('حجز موعد استشارة استثمارية خاصة', 'Book Investment Consultation')}
                    </h3>
                    <form onSubmit={handleBookMeeting} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-text-secondary block">{t('اختر تاريخ الموعد', 'Select Date')}</label>
                        <input required type="date" value={newMeetingDate} onChange={(e) => setNewMeetingDate(e.target.value)} className="w-full bg-[#F8FAFC] dark:bg-[#13132A] border border-border-default rounded-md py-2.5 px-3 focus:border-gold-primary outline-none text-xs font-bold" />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-text-secondary block">{t('اختر التوقيت', 'Select Time')}</label>
                        <select value={newMeetingTime} onChange={(e) => setNewMeetingTime(e.target.value)} className="w-full bg-[#F8FAFC] dark:bg-[#13132A] border border-border-default rounded-md py-2.5 px-3 focus:border-gold-primary outline-none text-xs font-bold">
                          <option value="10:00 AM">10:00 AM</option>
                          <option value="11:30 AM">11:30 AM</option>
                          <option value="01:00 PM">01:00 PM</option>
                          <option value="03:00 PM">03:00 PM</option>
                        </select>
                      </div>

                      <div className="md:col-span-2 pt-2">
                        <Button type="submit" className="w-full py-3 text-xs font-bold gap-1.5">
                          <Check className="w-4 h-4" /> {t('تأكيد حجز الموعد', 'Confirm Meeting Booking')}
                        </Button>
                      </div>
                    </form>
                  </Card>

                  {/* List of booked sessions */}
                  <Card className="p-6 space-y-4">
                    <h3 className="font-black text-base">{t('مواعيد الجلسات الاستشارية المحجوزة', 'Upcoming Consultations')}</h3>
                    <div className="space-y-3">
                      {meetings.map((meet) => (
                        <div key={meet.id} className="p-4 rounded-xl border bg-[#F8FAFC] dark:bg-primary/50 flex items-center justify-between gap-4">
                          <div className="space-y-1">
                            <h4 className="font-black text-sm text-text-primary">{meet.advisor}</h4>
                            <div className="text-xs text-text-secondary flex items-center gap-4">
                              <span>📅 {meet.date}</span>
                              <span>⏰ {meet.time}</span>
                            </div>
                          </div>
                          <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-600 text-xs font-black uppercase">
                            {meet.status === 'confirmed' ? t('مؤكد', 'Confirmed') : meet.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black">{t('إعدادات وتفضيلات حساب المستثمر', 'Account Preferences & Security')}</h2>
                  <p className="text-xs text-text-muted">{t('تغيير تفضيلات العرض واللغة وتحديث معلومات التواصل والأمان', 'Change language, display preferences, contact details and security')}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Security settings */}
                <Card className="p-6 space-y-4">
                  <h3 className="font-black text-base flex items-center gap-1.5">
                    <Lock className="w-5 h-5 text-gold-deep" /> {t('أمان الحساب وكلمة المرور', 'Account Security')}
                  </h3>
                  <form onSubmit={(e) => { e.preventDefault(); showToast(t('تم تحديث كلمة المرور بنجاح', 'Password updated successfully')); }} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-text-secondary block">{t('كلمة المرور الحالية', 'Current Password')}</label>
                      <input required type="password" placeholder="••••••••" className="w-full bg-[#F8FAFC] dark:bg-[#13132A] border border-border-default rounded-md py-2.5 px-3 focus:border-gold-primary outline-none text-xs font-bold" />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-text-secondary block">{t('كلمة المرور الجديدة', 'New Password')}</label>
                      <input required type="password" placeholder="••••••••" className="w-full bg-[#F8FAFC] dark:bg-[#13132A] border border-border-default rounded-md py-2.5 px-3 focus:border-gold-primary outline-none text-xs font-bold" />
                    </div>

                    <Button type="submit" className="w-full py-2.5 text-xs font-bold">
                      {t('حفظ وتحديث كلمة المرور', 'Update Password')}
                    </Button>
                  </form>
                </Card>

                {/* Profile settings */}
                <Card className="p-6 space-y-4">
                  <h3 className="font-black text-base flex items-center gap-1.5">
                    <User className="w-5 h-5 text-gold-deep" /> {t('معلومات وتفاصيل التواصل الموثقة', 'Contact Information')}
                  </h3>
                  <div className="space-y-4 text-xs font-bold text-text-secondary">
                    <div className="space-y-1">
                      <label className="text-text-muted">{t('الاسم القانوني للمستثمر', 'Legal Name')}</label>
                      <div className="p-2.5 bg-secondary rounded border text-text-primary font-black">أحمد الغامدي</div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-text-muted">{t('البريد الإلكتروني المسجل', 'Registered Email')}</label>
                      <div className="p-2.5 bg-secondary rounded border text-text-primary font-black font-mono">ahmed@example.com</div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-text-muted">{t('رقم الجوال النشط', 'Phone Number')}</label>
                      <div className="relative">
                        <Phone className="absolute rtl:right-3 ltr:left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input required type="text" value={clientPhone} onChange={(e) => setClientPhone(e.target.value)} className="w-full bg-[#F8FAFC] dark:bg-[#13132A] border border-border-default rounded-md py-2.5 rtl:pr-10 rtl:pl-4 ltr:pl-10 ltr:pr-4 focus:border-gold-primary outline-none text-xs font-bold font-mono" />
                      </div>
                    </div>

                    <Button onClick={() => showToast(t('تم تحديث معلومات التواصل بنجاح', 'Contact info updated successfully'))} className="w-full py-2.5 text-xs font-bold">
                      {t('حفظ تعديلات التواصل', 'Save Contact Info')}
                    </Button>
                  </div>
                </Card>

              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
}
