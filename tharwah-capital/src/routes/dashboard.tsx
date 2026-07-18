import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useLang } from '@/contexts/LanguageContext';
import { clearClientSession, isClientAuthed, getClientSession } from '@/lib/auth';
import { useEffect } from 'react';
import { Button } from '@/components/ui/Button';

export const Route = createFileRoute('/dashboard')({ component: DashboardPage });

function DashboardPage() {
  const { t } = useLang();
  const navigate = useNavigate();
  const session = getClientSession();

  useEffect(() => {
    if (!isClientAuthed()) {
      navigate({ to: '/login' });
    }
  }, [navigate]);

  if (!isClientAuthed()) return null;

  return (
    <div className="max-w-[1440px] mx-auto p-8 pt-32">
      <div className="bg-gold-light border border-border-gold rounded-xl p-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-text-primary mb-2">{t('مرحباً', 'Welcome')}, {session?.name}</h1>
          <p className="text-text-secondary">{t('هذه لوحة تحكم العميل الخاصة بك.', 'This is your client dashboard.')}</p>
        </div>
        <Button variant="danger" onClick={() => { clearClientSession(); navigate({ to: '/' }); }}>
          {t('تسجيل الخروج', 'Logout')}
        </Button>
      </div>
    </div>
  );
}
