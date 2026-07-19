import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from '@tanstack/react-router';
import { useLang } from '@/contexts/LanguageContext';
import {
  Home, Users, Briefcase, CreditCard, MessageSquare,
  FileText, BarChart2, UserCheck, Layout, Ticket,
  TrendingUp, HelpCircle, Star, Info, Palette, ShieldCheck,
  Bell, Settings, Lock, UserCog, Menu, ChevronRight, ChevronLeft,
  LogOut, Shield, Search
} from 'lucide-react';
import { clearAdminSession, getAdminSession } from '@/lib/auth';

const menuGroups = [
  {
    title: 'الرئيسية',
    items: [
      { label: 'لوحة التحكم', icon: Home, to: '/Akadmin' },
    ],
  },
  {
    title: 'إدارة العملاء',
    items: [
      { label: 'العملاء', icon: Users, to: '/Akadmin/clients', badge: 3 },
      { label: 'المحافظ', icon: Briefcase, to: '/Akadmin/portfolios' },
      { label: 'العمليات', icon: CreditCard, to: '/Akadmin/transactions', badge: 7 },
      { label: 'الرسائل', icon: MessageSquare, to: '/Akadmin/messages', badge: 2 },
    ],
  },
  {
    title: 'المحتوى والتقارير',
    items: [
      { label: 'المحتوى', icon: FileText, to: '/Akadmin/content' },
      { label: 'التقارير', icon: BarChart2, to: '/Akadmin/reports' },
      { label: 'الفريق', icon: UserCheck, to: '/Akadmin/team' },
    ],
  },
  {
    title: 'إدارة الموقع',
    items: [
      { label: 'قسم البطل', icon: Layout, to: '/Akadmin/hero' },
      { label: 'الخدمات', icon: Ticket, to: '/Akadmin/services_mgr' },
      { label: 'الأسواق', icon: TrendingUp, to: '/Akadmin/markets_mgr' },
      { label: 'الأسئلة الشائعة', icon: HelpCircle, to: '/Akadmin/faq_mgr' },
      { label: 'الشهادات', icon: Star, to: '/Akadmin/testimonials' },
      { label: 'من نحن', icon: Info, to: '/Akadmin/about_mgr' },
      { label: 'التصميم', icon: Palette, to: '/Akadmin/site_design' },
      { label: 'الخصوصية', icon: ShieldCheck, to: '/Akadmin/privacy_policy' },
    ],
  },
  {
    title: 'النظام',
    items: [
      { label: 'الإشعارات', icon: Bell, to: '/Akadmin/notifications', badge: 5 },
      { label: 'الإعدادات', icon: Settings, to: '/Akadmin/settings' },
      { label: 'الأمان', icon: Lock, to: '/Akadmin/security' },
      { label: 'المشرفون', icon: UserCog, to: '/Akadmin/sub_admins', special: true },
    ],
  },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const navigate = useNavigate();
  const session = getAdminSession();
  const { lang, t } = useLang();
  const location = useLocation();

  useEffect(() => {
    if (!session) {
      navigate({ to: '/Akadmin' });
    }
  }, [session, navigate]);

  if (!session) return null;

  const isSuper = session.role === 'super';
  const currentPath = location.pathname;

  const handleLogout = () => {
    clearAdminSession();
    navigate({ to: '/' });
  };

  const isActive = (to: string) => {
    if (to === '/Akadmin') return currentPath === '/Akadmin';
    return currentPath.startsWith(to);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0D0D1A] flex font-[Cairo]" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Sidebar */}
      <aside className={`sticky top-0 h-screen bg-white dark:bg-[#13132A] border-l border-[#E2E8F0] dark:border-[#2A2A4A] shadow-sm flex flex-col transition-all duration-300 ${collapsed ? 'w-[72px]' : 'w-[240px]'}`}>
        {/* Logo */}
        <div className="h-[64px] border-b border-[#E2E8F0] dark:border-[#2A2A4A] flex items-center px-4 gap-3 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] flex items-center justify-center shadow-md shadow-[#0EA5E9]/20">
            <Shield className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-none">
              <span className="text-[11px] font-black text-text-primary tracking-tight">Golden Horizon</span>
              <span className="text-[9px] font-medium text-[#0EA5E9] tracking-wide">Admin Panel</span>
            </div>
          )}
          <button onClick={() => setCollapsed(c => !c)} className="ml-auto text-text-muted hover:text-[#0EA5E9] transition-colors p-1" aria-label="Toggle sidebar">
            {collapsed ? <Menu className="w-4 h-4" /> : (lang === 'ar' ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />)}
          </button>
        </div>

        {/* Role Badge */}
        {!collapsed && (
          <div className="mx-3 mt-3 mb-2 px-3 py-1.5 rounded-lg text-[10px] font-bold text-center tracking-wide border"
            style={{
              background: isSuper ? 'rgba(201,168,76,0.08)' : 'rgba(14,165,233,0.06)',
              borderColor: isSuper ? 'rgba(201,168,76,0.2)' : 'rgba(14,165,233,0.15)',
              color: isSuper ? '#C9A84C' : '#0EA5E9',
            }}>
            {isSuper ? '👑 Super Admin' : '🔵 System Admin'}
          </div>
        )}

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden px-2 py-2 space-y-1">
          {menuGroups.map((group, gi) => (
            <div key={gi} className={gi > 0 ? 'pt-2' : ''}>
              {!collapsed && (
                <h3 className="text-[9px] font-black text-text-muted uppercase tracking-[0.15em] px-2 mb-1">{group.title}</h3>
              )}
              {group.items.map((item) => {
                if (!isSuper && item.special) return null;
                const active = isActive(item.to);
                return (
                  <Link key={item.to} to={item.to as any} className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 relative group ${
                    active ? 'bg-[#0EA5E9]/10 text-[#0EA5E9] font-bold' : 'text-text-secondary hover:bg-[#0EA5E9]/5 hover:text-[#0EA5E9]'
                  } ${collapsed ? 'justify-center' : ''}`}>
                    <item.icon className={`w-[18px] h-[18px] shrink-0 ${active ? 'text-[#0EA5E9]' : 'text-text-muted group-hover:text-[#0EA5E9]'}`} />
                    {!collapsed && (
                      <span className="truncate">{lang === 'ar' ? item.label : item.label}</span>
                    )}
                    {!collapsed && item.badge !== undefined && (
                      <span className="ml-auto text-[9px] font-black bg-[#FF4560] text-white rounded-full px-1.5 py-0.5 min-w-[18px] text-center">{item.badge}</span>
                    )}
                    {collapsed && item.badge !== undefined && (
                      <span className="absolute top-1 right-1 w-[7px] h-[7px] bg-[#FF4560] rounded-full ring-2 ring-white dark:ring-[#13132A]" />
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Profile / Logout */}
        <div className="border-t border-[#E2E8F0] dark:border-[#2A2A4A] p-3 shrink-0">
          <button onClick={handleLogout} className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-text-secondary hover:bg-[#FF4560]/5 hover:text-[#FF4560] transition-all">
            <LogOut className="w-[18px] h-[18px]" />
            {!collapsed && <span className="truncate">{t('تسجيل الخروج', 'Sign Out')}</span>}
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-40 h-[64px] bg-white/80 dark:bg-[#0D0D1A]/80 backdrop-blur-md border-b border-[#E2E8F0] dark:border-[#2A2A4A] flex items-center justify-between px-6">
          <div className="text-xs text-text-muted font-medium">Golden Horizon / Admin</div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-[#F1F5F9] dark:bg-[#13132A] px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#2A2A4A]">
              <Search className="w-3.5 h-3.5 text-text-muted" />
              <span className="text-xs text-text-muted">{t('بحث...', 'Search...')}</span>
              <kbd className="text-[9px] bg-[#CBD5E1] dark:bg-[#2A2A4A] px-1 rounded">⌘K</kbd>
            </div>
            <button onClick={() => setNotificationsOpen(o => !o)} className="relative p-2 rounded-lg hover:bg-[#F1F5F9] dark:hover:bg-[#13132A] transition-colors">
              <Bell className="w-5 h-5 text-text-muted" />
              <span className="absolute top-1.5 right-1.5 w-[8px] h-[8px] bg-[#FF4560] rounded-full ring-2 ring-white dark:ring-[#0D0D1A]" />
            </button>
            <div className="flex items-center gap-2 px-2 py-1 rounded-lg bg-gradient-to-r from-[#C9A84C]/10 to-[#C9A84C]/5 border border-[#C9A84C]/20">
              <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#E8C96A] flex items-center justify-center text-[9px] font-black text-white">A</span>
              <span className="text-xs font-bold text-[#C9A84C] hidden md:inline">Super</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          {React.Children.map(children, child => (
            <>{child}</>
          ))}
        </main>
      </div>
    </div>
  );
}
