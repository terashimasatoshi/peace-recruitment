import { Card } from './ui/card';
import { Gift, Home, Users, Award, TrendingUp, Shield } from 'lucide-react';

export function Compensation() {
  const standardBenefits = [
    { icon: Gift, label: "通勤手当", value: "実費支給" },
    { icon: Award, label: "役職手当", value: "1〜3万円" },
    { icon: Users, label: "家族手当", value: "お子様1人あたり 5,000円" },
    { icon: Home, label: "住宅手当", value: "1〜2万円" },
    { icon: TrendingUp, label: "皆勤手当", value: "1万円" },
    { icon: Award, label: "技術手当", value: "5,000〜3万円" }
  ];

  const additionalBenefits = [
    { label: "決算賞与", value: "上限なし（実績支給）" },
    { label: "歩合手当", value: "上限なし（売上連動）" }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display mb-4 text-[#5A5A5A]">充実の待遇・福利厚生</h2>
          <div className="w-20 h-1 bg-[#9DD0B3] mx-auto rounded-full" />
        </div>
        
        {/* Standard Benefits */}
        <div className="mb-12">
          <h3 className="mb-6 text-center text-[#5A5A5A]">一律支給手当</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {standardBenefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="p-6 rounded-3xl border-none shadow-sm hover:shadow-md transition-shadow duration-300 bg-[#F5F2EA]">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#9DD0B3]/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-[#7AB896]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#5A5A5A]/70 mb-1">{benefit.label}</p>
                      <p className="text-[#5A5A5A] leading-relaxed">{benefit.value}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
        
        {/* Additional Benefits */}
        <div className="mb-12">
          <h3 className="mb-6 text-center text-[#5A5A5A]">その他手当</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {additionalBenefits.map((benefit, index) => (
              <Card key={index} className="p-6 rounded-3xl border-none shadow-sm bg-gradient-to-br from-[#9DD0B3]/20 to-[#9DD0B3]/5">
                <p className="text-sm text-[#5A5A5A]/70 mb-1">{benefit.label}</p>
                <p className="text-[#5A5A5A] leading-relaxed">{benefit.value}</p>
              </Card>
            ))}
          </div>
        </div>
        
        {/* Insurance */}
        <Card className="p-8 rounded-3xl border-none shadow-md bg-[#9DD0B3]/10 text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Shield className="w-6 h-6 text-[#7AB896]" />
            <h3 className="text-[#5A5A5A]">社会保険完備</h3>
          </div>
          <p className="text-[#5A5A5A] leading-relaxed">有給消化率ほぼ100％</p>
        </Card>
      </div>
    </section>
  );
}
