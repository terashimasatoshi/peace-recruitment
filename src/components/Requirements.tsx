import { Card } from './ui/card';
import { CheckCircle, FileCheck, Car, Clock } from 'lucide-react';

export function Requirements() {
  const requirements = [
    {
      icon: FileCheck,
      title: "美容師免許",
      description: "取得見込み可"
    },
    {
      icon: Car,
      title: "普通自動車免許",
      description: "必須"
    },
    {
      icon: Clock,
      title: "試用期間",
      description: "3ヶ月"
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#F5F2EA]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display mb-4 text-[#5A5A5A]">応募要件</h2>
          <div className="w-20 h-1 bg-[#9DD0B3] mx-auto rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {requirements.map((req, index) => {
            const Icon = req.icon;
            return (
              <Card key={index} className="p-8 rounded-3xl border-none shadow-sm bg-white text-center hover:shadow-md transition-shadow duration-300">
                <div className="w-16 h-16 rounded-full bg-[#9DD0B3]/20 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-[#7AB896]" />
                </div>
                <h3 className="mb-2 text-[#5A5A5A]">{req.title}</h3>
                <p className="text-sm text-[#5A5A5A]/70 leading-relaxed">{req.description}</p>
              </Card>
            );
          })}
        </div>
        
        <div className="mt-12 text-center">
          <Card className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-none bg-[#9DD0B3]/10">
            <CheckCircle className="w-5 h-5 text-[#7AB896]" />
            <p className="text-[#5A5A5A] leading-relaxed">
              ブランクのある方、未経験の方も大歓迎です
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
