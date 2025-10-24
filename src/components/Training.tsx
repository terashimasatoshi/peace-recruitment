import { Card } from './ui/card';
import { BookOpen, Users, Award, GraduationCap } from 'lucide-react';

export function Training() {
  const beginnerPrograms = [
    { icon: BookOpen, title: "ベーシック技術研修", description: "基礎からしっかり学べる" },
    { icon: Users, title: "モデル技術チェック", description: "実践的なフィードバック" },
    { icon: Award, title: "営業中の練習可能", description: "実務で成長できる環境" }
  ];

  const advancedSupport = [
    { icon: GraduationCap, title: "社外講習費補助", description: "スキルアップを金銭的にサポート" },
    { icon: Users, title: "外部トレーナー研修", description: "一流の技術を学べる機会" }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display mb-4 text-[#5A5A5A]">研修・成長支援</h2>
          <div className="w-20 h-1 bg-[#9DD0B3] mx-auto rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Beginner Programs */}
          <div>
            <h3 className="mb-6 text-[#5A5A5A] text-center lg:text-left">
              新人・未経験者向け研修制度
            </h3>
            <div className="space-y-4">
              {beginnerPrograms.map((program, index) => {
                const Icon = program.icon;
                return (
                  <Card key={index} className="p-6 rounded-3xl border-none shadow-sm bg-[#F5F2EA] hover:shadow-md transition-shadow duration-300">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#9DD0B3]/20 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-[#7AB896]" />
                      </div>
                      <div>
                        <h4 className="mb-1 text-[#5A5A5A]">{program.title}</h4>
                        <p className="text-sm text-[#5A5A5A]/70 leading-relaxed">{program.description}</p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
          
          {/* Advanced Support */}
          <div>
            <h3 className="mb-6 text-[#5A5A5A] text-center lg:text-left">
              スキルアップ支援
            </h3>
            <div className="space-y-4">
              {advancedSupport.map((support, index) => {
                const Icon = support.icon;
                return (
                  <Card key={index} className="p-6 rounded-3xl border-none shadow-sm bg-gradient-to-br from-[#9DD0B3]/20 to-[#9DD0B3]/5 hover:shadow-md transition-shadow duration-300">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-[#7AB896]" />
                      </div>
                      <div>
                        <h4 className="mb-1 text-[#5A5A5A]">{support.title}</h4>
                        <p className="text-sm text-[#5A5A5A]/70 leading-relaxed">{support.description}</p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
