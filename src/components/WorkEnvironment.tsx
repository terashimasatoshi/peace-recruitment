import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Heart, Calendar, Users as UsersIcon, Star } from 'lucide-react';

export function WorkEnvironment() {
  const highlights = [
    {
      icon: Calendar,
      title: "固定休＋有給でプライベートも充実",
      description: "完全週休2日制で計画的に休暇を取得できます"
    },
    {
      icon: UsersIcon,
      title: "チームワーク重視の穏やかな雰囲気",
      description: "お互いをサポートし合える温かい職場環境"
    },
    {
      icon: Star,
      title: "営業中の練習制度で最短デビュー",
      description: "実践的なスキルアップが可能です"
    },
    {
      icon: Heart,
      title: "個人の目標や夢を応援する評価制度あり",
      description: "あなたのキャリアプランを全力でサポート"
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#F5F2EA]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display mb-4 text-[#5A5A5A]">働く環境</h2>
          <div className="w-20 h-1 bg-[#9DD0B3] mx-auto rounded-full mb-6" />
          <p className="text-xl text-[#5A5A5A] max-w-3xl mx-auto leading-relaxed">
            "Peace"は、
            <br />
            <strong className="text-[#7AB896]">働く人の幸せと自由</strong>を大切にするサロンです。
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Image */}
          <div className="rounded-3xl overflow-hidden shadow-lg">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1706973320004-98a2fe6ddb7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMHRlYW0lMjB3b3JraW5nfGVufDF8fHx8MTc2MTI3NzYyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Team working together"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Highlights */}
          <div className="space-y-4">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <Card key={index} className="p-6 rounded-3xl border-none shadow-sm bg-white hover:shadow-md transition-shadow duration-300">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#9DD0B3]/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-[#7AB896]" />
                    </div>
                    <div>
                      <h3 className="mb-2 text-[#5A5A5A]">{highlight.title}</h3>
                      <p className="text-sm text-[#5A5A5A]/70 leading-relaxed">{highlight.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
        
        {/* Quote */}
        <Card className="p-10 rounded-3xl border-none shadow-lg bg-gradient-to-br from-[#9DD0B3]/20 to-white text-center max-w-3xl mx-auto">
          <p className="text-xl text-[#5A5A5A] italic leading-relaxed">
            "売上ではなく人で評価する"文化があります。
          </p>
        </Card>
      </div>
    </section>
  );
}
