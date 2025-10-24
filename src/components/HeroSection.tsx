import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="relative h-[600px] md:h-[700px] flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1637777277337-f114350fb088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyc3R5bGlzdCUyMHNhbG9uJTIwbmF0dXJhbCUyMGxpZ2h0fGVufDF8fHx8MTc2MTI3NzYyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Salon with natural light"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#9DD0B3]/80 to-[#9DD0B3]/40" />
        </div>
        
        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <h1 className="font-display mb-6 text-4xl md:text-5xl lg:text-6xl leading-tight">
            あなたの"好き"で生きていく、
            <br />
            美容師という働き方をもっと自由に。
          </h1>
          
          <p className="text-lg md:text-xl opacity-95 max-w-2xl mx-auto leading-relaxed">
            正社員・業務委託・新卒・未経験まで
            <br />
            一人ひとりの"理想の働き方"が叶うサロンです。
          </p>
        </div>
      </div>
      
      {/* Decorative Plant Element */}
      <div className="absolute bottom-0 right-0 w-48 h-48 opacity-20 pointer-events-none hidden lg:block">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1761060448966-599b89701b90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwcGxhbnQlMjBsZWF2ZXN8ZW58MXx8fHwxNzYxMjc3NjI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Plant decoration"
          className="w-full h-full object-contain"
        />
      </div>
    </section>
  );
}
