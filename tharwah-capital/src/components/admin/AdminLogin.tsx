import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, AlertTriangle, ShieldCheck } from 'lucide-react';
import { saveAdminSession } from '@/lib/auth';
import { useNavigate } from '@tanstack/react-router';
import { useLang } from '@/contexts/LanguageContext';

export function AdminLogin() {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setTimeout(() => {
      if (email === 'admin@tharwah.com' && password === 'admin123') {
        saveAdminSession({ email, role: 'super', name: 'Admin User' });
        navigate({ to: '/Akadmin' });
      } else {
        setAttempts(a => a + 1);
        setError(t('بيانات الدخول غير صحيحة', 'Invalid credentials'));
      }
      setLoading(false);
    }, 900);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8FAFC] to-[#F0F4F8] dark:from-[#0D0D1A] dark:to-[#13132A] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#0EA5E9]/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-[#C9A84C]/10 rounded-full blur-[80px]" />

      <form onSubmit={handleSubmit} className="relative z-10 w-full max-w-[460px] bg-white dark:bg-[#13132A] border border-[#E2E8F0] dark:border-[#2A2A4A] rounded-3xl shadow-2xl overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#C9A84C]" />
        <div className="p-8 md:p-10">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0EA5E9]/20 to-[#0EA5E9]/5 border-2 border-[#0EA5E9]/20 flex items-center justify-center shadow-lg shadow-[#0EA5E9]/10">
              <ShieldCheck className="w-8 h-8 text-[#0EA5E9]" />
            </div>
          </div>
          <h2 className="text-2xl font-black text-center text-text-primary mb-1">{t('لوحة تحكم المشرفين', 'Admin Control Panel')}</h2>
          <p className="text-center text-sm text-text-muted mb-8">{t('منطقة مقيدة — للمشرفين المعتمدين فقط', 'Restricted Area — Authorized Admins Only')}</p>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-[#FF4560]/10 border border-[#FF4560]/20 flex items-center gap-2 text-[#FF4560] text-sm font-semibold">
              <AlertTriangle className="w-4 h-4 shrink-0" /> {error}
            </div>
          )}

          {attempts > 0 && attempts < 5 && (
            <div className="mb-4 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/30 text-amber-700 text-xs font-medium flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> {t(`تحذير: باقي ${5 - attempts} محاولات`, `Warning: ${5 - attempts} attempts remaining`)}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="adm-email" className="block text-xs font-bold text-text-muted mb-1.5">{t('البريد الإلكتروني', 'Email')}</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input id="adm-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@tharwah.com" className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary dark:bg-[#1A1A3A] border border-border-default text-text-primary text-sm focus:outline-none focus:border-gold-primary transition-colors" required />
              </div>
            </div>
            <div>
              <label htmlFor="adm-pw" className="block text-xs font-bold text-text-muted mb-1.5">{t('كلمة المرور', 'Password')}</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input id="adm-pw" type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="w-full pl-10 pr-10 py-3 rounded-lg bg-secondary dark:bg-[#1A1A3A] border border-border-default text-text-primary text-sm focus:outline-none focus:border-gold-primary transition-colors" required />
                <button type="button" onClick={() => setShowPw(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-gold-deep transition-colors" aria-label="toggle password">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <button type="submit" disabled={loading || attempts >= 5} className="w-full mt-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] text-white font-black text-sm shadow-lg shadow-[#0EA5E9]/20 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                {t('جاري التحقق...', 'Verifying...')}
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                {t('دخول للوحة التحكم', 'Enter Admin Panel')}
              </>
            )}
          </button>
        </div>
        <div className="border-t border-border-light p-4 bg-secondary/50 dark:bg-[#1A1A3A]/30 text-center text-xs text-text-muted">
          {t('كل محاولات الوصول غير المصرح به مُراقبة ومُسجَّلة', 'All unauthorized access attempts are monitored and logged')}
        </div>
      </form>
    </div>
  );
}
