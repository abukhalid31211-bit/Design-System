// ─────────────────────────────────────────────────────────────
// 4.5 — Portfolios إدارة المحافظ الاستثمارية
// ─────────────────────────────────────────────────────────────
import React, { useMemo, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Briefcase, TrendingUp, TrendingDown, Eye, RefreshCcw } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { usePortfolios, useClients, Portfolio } from '@/lib/adminData';
import {
  PageHeader, Panel, PanelHeader, Pill, StatCard, SearchInput,
  FilterTabs, EmptyState, ClientAvatar, Tr, DataTable, Td, GhostBtn,
} from '@/components/admin/ui';

const RISK_COLORS: Record<string, string> = {
  'محافظ جداً': '#3B82F6', 'محافظ': '#0EA5E9', 'متوازن': '#C9A84C', 'متوازن مائل للنمو': '#00D97E', 'نمو': '#F59E0B', 'نمو جريء': '#FF4560',
};

export function Portfolios() {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const [portfolios] = usePortfolios();
  const [clients] = useClients();
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [selected, setSelected] = useState<Portfolio | null>(null);

  const clientOf = (id: string) => clients.find(c => c.id === id);

  const stats = useMemo(() => {
    const total = portfolios.reduce((s, p) => s + p.value, 0);
    const winners = portfolios.filter(p => p.growth > 5).length;
    const neutral = portfolios.filter(p => p.growth >= -5 && p.growth <= 5).length;
    const losers = portfolios.filter(p => p.growth < -5).length;
    const avgGrowth = portfolios.length ? portfolios.reduce((s, p) => s + p.growth, 0) / portfolios.length : 0;
    return { total, winners, neutral, losers, avgGrowth };
  }, [portfolios]);

  const risks = useMemo(() => Array.from(new Set(portfolios.map(p => p.risk))), [portfolios]);

  const filtered = useMemo(() => portfolios.filter(p => {
    const c = clientOf(p.clientId);
    const q = search.trim();
    const okQ = !q || p.name.includes(q) || p.nameEn.toLowerCase().includes(q.toLowerCase()) || p.id.toLowerCase().includes(q.toLowerCase()) || (c && (c.name.includes(q) || c.nameEn.toLowerCase().includes(q.toLowerCase())));
    const okR = riskFilter === 'all' || p.risk === riskFilter;
    return okQ && okR;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [portfolios, clients, search, riskFilter]);

  return (
    <div className="space-y-5">
      <PageHeader
        title={t('إدارة المحافظ الاستثمارية', 'Portfolios Management')}
        subtitle={t('مراقبة أصول واستراتيجيات محافظ العملاء ومؤشرات أدائها', 'Monitor client portfolio assets, strategies, and performance indicators')}
      />

      {/* مؤشر صحة المحافظ */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <StatCard label={t('إجمالي قيمة المحافظ (ر.س)', 'Total AUM (SAR)')} value={(stats.total / 1000).toFixed(0) + 'K'} icon="💼" color="#C9A84C" />
        <StatCard label={t('متوسط العائد', 'Avg. Return')} value={`+${stats.avgGrowth.toFixed(1)}%`} icon="📈" color="#00D97E" />
        <StatCard label={t('محافظ رابحة', 'Profitable')} value={stats.winners} icon="🟢" color="#00D97E" />
        <StatCard label={t('محافظ محايدة', 'Neutral')} value={stats.neutral} icon="🟡" color="#F59E0B" />
        <StatCard label={t('محافظ خاسرة', 'Losing')} value={stats.losers} icon="🔴" color="#FF4560" />
      </div>

      {/* التصفية */}
      <Panel className="flex flex-col md:flex-row md:items-center gap-3">
        <SearchInput value={search} onChange={setSearch} placeholder={t('بحث باسم المحفظة أو العميل أو الرقم...', 'Search portfolio, client or ID...')} className="md:max-w-sm" />
        <div className="md:ms-auto">
          <FilterTabs
            value={riskFilter}
            onChange={setRiskFilter}
            options={[
              { value: 'all', label: t('كل المخاطر', 'All Risk Levels'), count: portfolios.length },
              ...risks.map(r => ({ value: r, label: r, count: portfolios.filter(p => p.risk === r).length })),
            ]}
          />
        </div>
      </Panel>

      {/* البطاقات */}
      {filtered.length === 0 ? (
        <Panel><EmptyState icon="💼" text={t('لا توجد محافظ مطابقة', 'No portfolios match')} /></Panel>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(p => {
            const c = clientOf(p.clientId);
            const up = p.growth >= 0;
            return (
              <Panel key={p.id} className="flex flex-col gap-4 hover:border-[#0EA5E9]/30 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-text-muted">{p.id}</span>
                  <Pill text={lang === 'ar' ? p.risk : p.riskEn} color={RISK_COLORS[p.risk] || '#0EA5E9'} />
                </div>

                <div>
                  <h3 className="font-black text-sm text-text-primary">{lang === 'ar' ? p.name : p.nameEn}</h3>
                  <p className="text-[11px] text-text-muted mt-1 line-clamp-2">{lang === 'ar' ? p.strategy : p.strategyEn}</p>
                </div>

                {c && (
                  <button
                    onClick={() => navigate({ to: '/Akadmin/clients/$clientId', params: { clientId: c.id } })}
                    className="flex items-center gap-2 rounded-lg p-2 transition-colors hover:bg-[#0EA5E9]/5 -mx-2"
                  >
                    <ClientAvatar name={lang === 'ar' ? c.name : c.nameEn} idSeed={c.id} size={24} />
                    <span className="text-xs font-semibold text-text-primary">{lang === 'ar' ? c.name : c.nameEn}</span>
                  </button>
                )}

                {/* توزيع الأصول المصغّر */}
                <div className="flex h-2 rounded-full overflow-hidden">
                  {p.holdings.map((h, i) => (
                    <div
                      key={i}
                      title={`${lang === 'ar' ? h.name : h.nameEn} ${h.weight}%`}
                      style={{
                        width: `${h.weight}%`,
                        background: ['#0EA5E9', '#C9A84C', '#00D97E', '#F59E0B', '#8B5CF6', '#3B82F6'][i % 6],
                      }}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {p.holdings.slice(0, 3).map((h, i) => (
                    <span key={i} className="flex items-center gap-1 text-[10px] text-text-muted">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: ['#0EA5E9', '#C9A84C', '#00D97E', '#F59E0B', '#8B5CF6', '#3B82F6'][i % 6] }} />
                      {lang === 'ar' ? h.name : h.symbol} {h.weight}%
                    </span>
                  ))}
                  {p.holdings.length > 3 && <span className="text-[10px] text-text-muted">+{p.holdings.length - 3}</span>}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0] dark:border-border-default mt-auto">
                  <div>
                    <div className="text-[10px] text-text-muted">{t('القيمة السوقية', 'Market Value')}</div>
                    <div className="font-black font-mono text-sm text-text-primary">{p.value.toLocaleString()} <span className="text-[10px] text-text-muted font-normal">SAR</span></div>
                  </div>
                  <div className="text-end">
                    <div className="text-[10px] text-text-muted">{t('العائد التراكمي', 'Cumulative Return')}</div>
                    <div className="font-black font-mono text-sm flex items-center gap-1 justify-end" style={{ color: up ? '#00D97E' : '#FF4560' }}>
                      {up ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                      {up ? '+' : ''}{p.growth}%
                    </div>
                  </div>
                </div>

                <GhostBtn icon={Eye} onClick={() => setSelected(p)}>{t('تفاصيل الأصول', 'Holdings Details')}</GhostBtn>
              </Panel>
            );
          })}
        </div>
      )}

      {/* تفاصيل المحفظة */}
      {selected && (
        <Panel>
          <PanelHeader
            icon={Briefcase} iconColor="#C9A84C"
            title={`${lang === 'ar' ? selected.name : selected.nameEn} — ${selected.id}`}
            subtitle={lang === 'ar' ? selected.strategy : selected.strategyEn}
            action={<GhostBtn icon={RefreshCcw} onClick={() => setSelected(null)}>{t('إغلاق', 'Close')}</GhostBtn>}
          />
          <div className="mt-4">
            <DataTable headers={[t('الأصل', 'Asset'), t('الرمز', 'Symbol'), t('الوزن', 'Weight'), t('القيمة (ر.س)', 'Value (SAR)'), t('التغير اليومي', 'Daily Change')]}>
              {selected.holdings.map((h, i) => (
                <Tr key={i}>
                  <Td bold>{lang === 'ar' ? h.name : h.nameEn}</Td>
                  <Td mono>{h.symbol}</Td>
                  <Td>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-[#E2E8F0] dark:bg-tertiary overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${h.weight}%`, background: '#C9A84C' }} />
                      </div>
                      <span className="font-mono text-[11px]">{h.weight}%</span>
                    </div>
                  </Td>
                  <Td mono>{h.value.toLocaleString()}</Td>
                  <Td><span className="font-mono font-bold" style={{ color: h.change >= 0 ? '#00D97E' : '#FF4560' }}>{h.change >= 0 ? '▲' : '▼'} {Math.abs(h.change)}%</span></Td>
                </Tr>
              ))}
            </DataTable>
          </div>
        </Panel>
      )}
    </div>
  );
}
