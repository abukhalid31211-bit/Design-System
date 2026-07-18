import { createFileRoute } from '@tanstack/react-router';
import { useLang } from '@/contexts/LanguageContext';
import { LatestNews } from '@/components/home/LatestNews';

export const Route = createFileRoute('/news')({ component: NewsPage });

function NewsPage() {
  const { t } = useLang();
  return (
    <div className="w-full">
      <div className="pt-28 pb-12 bg-primary dark:bg-elevated text-center border-b border-border-light">
        <h1 className="text-4xl font-black text-text-primary mb-4">{t('الأخبار والتحليلات', 'News & Analysis')}</h1>
        <p className="text-text-secondary">{t('أحدث الأخبار المالية والتغطيات', 'Latest financial news and coverage')}</p>
      </div>
      <LatestNews />
    </div>
  );
}
