import { Card } from './ui/card';
import { Briefcase, DollarSign, Clock, Calendar, TrendingUp, Users } from 'lucide-react';

export function JobOverview() {
  const jobDetails = [
    {
      icon: Briefcase,
      label: "職種",
      value: "美容師／スタイリスト",
      subtext: "正社員・業務委託"
    },
    {
      icon: DollarSign,
      label: "給与（正社員）",
      value: "月給25万円〜60万円＋歩合",
      subtext: "前年度昇給実績 7,000円〜2万円"
    },
    {
      icon: DollarSign,
      label: "給与（業務委託）",
      value: "完全歩合制 40〜50％",
      subtext: "確定申告サポートあり"
    },
    {
      icon: DollarSign,
      label: "給与（新卒・未経験）",
      value: "月給23万円〜",
      subtext: "営業中の練習OK、最短デビュー可"
    },
    {
      icon: Clock,
      label: "勤務時間",
      value: "10:00〜19:00",
      subtext: "週4〜5日勤務・固定シフト制"
    },
    {
      icon: Calendar,
      label: "休日",
      value: "完全週休2日制",
      subtext: "年間休日110日・6連休のリフレッシュ休暇あり"
    },
    {
      icon: TrendingUp,
      label: "賞与・昇給",
      value: "年1回（0.5〜1.5ヶ月分）",
      subtext: "昇給あり"
    },
    {
      icon: Users,
      label: "顧客単価",
      value: "1万円〜"
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display mb-4 text-[#5A5A5A]">募集要項</h2>
          <div className="w-20 h-1 bg-[#9DD0B3] mx-auto rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobDetails.map((detail, index) => {
            const Icon = detail.icon;
            return (
              <Card key={index} className="p-6 rounded-3xl border-none shadow-sm hover:shadow-md transition-shadow duration-300 bg-[#F5F2EA]">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#9DD0B3]/20 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#7AB896]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-[#5A5A5A]/70 mb-1">{detail.label}</p>
                    <p className="text-[#5A5A5A] mb-1">{detail.value}</p>
                    {detail.subtext && (
                      <p className="text-sm text-[#5A5A5A]/60">{detail.subtext}</p>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
        
        <div className="mt-8 text-center">
          <Card className="inline-block px-8 py-4 rounded-full border-none bg-[#9DD0B3]/10">
            <p className="text-[#5A5A5A]">✨ 残業なし</p>
          </Card>
        </div>
      </div>
    </section>
  );
}
