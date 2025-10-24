import { Card } from './ui/card';
import { Scissors, Sparkles, Heart } from 'lucide-react';

export function JobDescription() {
  return (
    <section className="py-20 px-6 bg-[#F5F2EA]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <Scissors className="w-8 h-8 text-[#9DD0B3]" />
          </div>
          <h2 className="font-display mb-4 text-[#5A5A5A]">
            美容師としての"技術と心"を磨く場所
          </h2>
          <div className="w-20 h-1 bg-[#9DD0B3] mx-auto rounded-full" />
        </div>
        
        <Card className="p-8 md:p-12 rounded-3xl border-none shadow-md bg-white">
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="mb-4 text-[#5A5A5A]">業務内容</h3>
              <p className="text-[#5A5A5A] leading-relaxed">
                美容室業務全般
                <br />
                特に<strong className="text-[#7AB896]">髪質改善とヘアカラー</strong>に力を入れており、
                <br />
                他店にはないオーガニック商材を使用しています。
              </p>
            </div>
            
            <div className="flex items-start gap-3 p-4 bg-[#9DD0B3]/10 rounded-2xl">
              <Sparkles className="w-6 h-6 text-[#9DD0B3] flex-shrink-0 mt-1" />
              <p className="text-[#5A5A5A] leading-relaxed">
                まつ毛パーマや着付けなど、
                <br />
                <strong>特殊技術をお持ちの方には別途手当あり。</strong>
              </p>
            </div>
            
            <div className="flex items-start gap-3 p-4 bg-[#9DD0B3]/10 rounded-2xl">
              <Heart className="w-6 h-6 text-[#9DD0B3] flex-shrink-0 mt-1" />
              <p className="text-[#5A5A5A] leading-relaxed">
                💡 <strong>ブランクがあってもOK！</strong>
                <br />
                子育てや他業種からの復帰も全力でサポートします。
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
