import { createFileRoute } from '@tanstack/react-router';
import { useLang } from '@/contexts/LanguageContext';
import { MarketsPreview } from '@/components/home/MarketsPreview';

export const Route = createFileRoute('/markets')({ component: MarketsPage });

function MarketsPage() {
  const { t } = useLang();
  return (
    <div className="w-full">
      <div className="pt-28 pb-12 bg-primary dark:bg-elevated text-center border-b border-border-light">
        <h1 className="text-4xl font-black text-text-primary mb-4">{t('الأسواق المالية', 'Financial Markets')}</h1>
        <p className="text-text-secondary">{t('تابع بيانات الأسواق الحية والمؤشرات', 'Follow live market data and indicators')}</p>
      </div>
      <MarketsPreview />
    </div>
  );
}
