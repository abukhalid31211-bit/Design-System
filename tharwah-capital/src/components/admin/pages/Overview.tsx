import React from 'react';
import { Users, Briefcase, TrendingUp, CreditCard, BarChart3 } from 'lucide-react';

export function Overview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-text-primary mb-1">لوحة التحكم</h1>
        <p className="text-sm text-text-muted">نظرة عامة على المنصة</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Users, label: 'العملاء النشطون', value: '5,240', change: '+12%', color: 'text-success' },
          { icon: Briefcase, label: 'المحافظ المُدارة', value: '1,842', change: '+8%', color: 'text-info' },
          { icon: TrendingUp, label: 'متوسط العائد', value: '+18.5%', change: '+2.1%', color: 'text-gold-deep' },
          { icon: CreditCard, label: 'المعاملات اليوم', value: '342', change: '+5%', color: 'text-gold-deep' },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-[#13132A] border border-[#E2E8F0] dark:border-[#2A2A4A] rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0EA5E9]/10 to-[#0EA5E9]/5 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-[#0EA5E9]" />
              </div>
            </div>
            <div className="text-3xl font-black text-text-primary mb-1">{stat.value}</div>
            <div className="text-xs font-medium text-text-muted mb-1">{stat.label}</div>
            <div className={`text-xs font-bold ${stat.color}`}>{stat.change}</div>
          </div>
        ))}
      </div>
      <div className="bg-white dark:bg-[#13132A] border border-[#E2E8F0] dark:border-[#2A2A4A] rounded-2xl p-6 shadow-sm">
        <h3 className="font-black text-lg mb-4 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-[#C9A84C]" /> النشاط الأخير</h3>
        <div className="space-y-3">
          {[
            { text: 'تم تسجيل مستثمر جديد: أحمد الغامدي', time: 'منذ 5 دقائق', type: 'success' },
            { text: 'تم تحديث محفظة: سارة المنصوري', time: 'منذ 12 دقيقة', type: 'info' },
            { text: 'تم إكمال معاملة: خالد العتيبي', time: 'منذ 28 دقيقة', type: 'gold' },
            { text: 'تم إرسال تقرير شهري لـ 342 عميل', time: 'منذ ساعة', type: 'success' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 py-2.5 border-b border-[#E2E8F0] dark:border-[#2A2A4A] last:border-0">
              <div className={`w-2 h-2 rounded-full shrink-0 ${item.type === 'success' ? 'bg-[#00D97E]' : item.type === 'info' ? 'bg-[#0EA5E9]' : 'bg-[#C9A84C]'}`} />
              <span className="text-sm text-text-secondary flex-1">{item.text}</span>
              <span className="text-xs text-text-muted">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
