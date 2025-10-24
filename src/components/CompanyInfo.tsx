import { Card } from './ui/card';
import { MapPin, Building2, Heart } from 'lucide-react';

export function CompanyInfo() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display mb-4 text-[#5A5A5A]">会社情報</h2>
          <div className="w-20 h-1 bg-[#9DD0B3] mx-auto rounded-full" />
        </div>
        
        <Card className="p-10 md:p-12 rounded-3xl border-none shadow-lg bg-gradient-to-br from-[#9DD0B3]/10 to-white">
          <div className="space-y-8">
            {/* Company Name */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#9DD0B3]/20 flex items-center justify-center flex-shrink-0">
                <Building2 className="w-6 h-6 text-[#7AB896]" />
              </div>
              <div>
                <p className="text-sm text-[#5A5A5A]/70 mb-1">企業名</p>
                <p className="text-[#5A5A5A] leading-relaxed">
                  HAIR&MAKE peace
                  <br />
                  （株式会社ミネルバコスメティックス）
                </p>
              </div>
            </div>
            
            {/* Location */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#9DD0B3]/20 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-[#7AB896]" />
              </div>
              <div>
                <p className="text-sm text-[#5A5A5A]/70 mb-1">所在地</p>
                <p className="text-[#5A5A5A] leading-relaxed">
                  福井県福井市高柳1丁目802
                  <br />
                  アーバンヒルズ
                </p>
              </div>
            </div>
            
            {/* Message */}
            <div className="pt-6 border-t border-[#9DD0B3]/20">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#9DD0B3]/20 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-[#7AB896]" />
                </div>
                <div>
                  <p className="text-sm text-[#5A5A5A]/70 mb-2">メッセージ</p>
                  <p className="text-[#5A5A5A] leading-relaxed">
                    お客様の髪と心に寄り添うサロンとして、
                    <br />
                    スタッフの幸せを何より大切にしています。
                    <br />
                    一緒に"Peace"をつくっていける仲間をお待ちしています。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
