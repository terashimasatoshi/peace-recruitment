import { HeroSection } from './components/HeroSection';
import { JobOverview } from './components/JobOverview';
import { JobDescription } from './components/JobDescription';
import { Compensation } from './components/Compensation';
import { WorkEnvironment } from './components/WorkEnvironment';
import { Training } from './components/Training';
import { Requirements } from './components/Requirements';
import { CompanyInfo } from './components/CompanyInfo';
import { CTASection } from './components/CTASection';
import { Leaf } from 'lucide-react';

export default function App() {
  const scrollToForm = () => {
    const formSection = document.getElementById('application-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2EA]">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#9DD0B3]/20 flex items-center justify-center">
              <Leaf className="w-6 h-6 text-[#7AB896]" />
            </div>
            <div>
              <h1 className="text-[#5A5A5A]">HAIR&MAKE peace</h1>
              <p className="text-xs text-[#5A5A5A]/60">採用情報</p>
            </div>
          </div>
          <button
            onClick={scrollToForm}
            className="hidden md:block px-6 py-2 bg-[#9DD0B3] hover:bg-[#7AB896] text-white rounded-full transition-colors duration-300"
          >
            応募する
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <HeroSection />
        <JobOverview />
        <JobDescription />
        <Compensation />
        <WorkEnvironment />
        <Training />
        <Requirements />
        <CompanyInfo />
        <CTASection />
      </main>

      {/* Footer */}
      <footer className="bg-[#5A5A5A] text-white py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-[#9DD0B3]/20 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-[#9DD0B3]" />
            </div>
            <p className="leading-relaxed">HAIR&MAKE peace</p>
          </div>
          <p className="text-sm text-white/70 mb-2 leading-relaxed">
            株式会社ミネルバコスメティックス
          </p>
          <p className="text-xs text-white/60 leading-relaxed">
            福井県福井市高柳1丁目802 アーバンヒルズ
          </p>
          <div className="mt-8 pt-8 border-t border-white/10">
            <p className="text-xs text-white/50">
              © 2025 HAIR&MAKE peace. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
