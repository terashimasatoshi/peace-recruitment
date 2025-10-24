import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Mail, Phone, User, MessageSquare } from 'lucide-react';
import { useState } from 'react';

export function CTASection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const subject = encodeURIComponent('【応募】HAIR&MAKE peace スタイリスト求人');
    const body = encodeURIComponent(
      `お名前: ${formData.name}\n` +
      `メールアドレス: ${formData.email}\n` +
      `電話番号: ${formData.phone}\n\n` +
      `メッセージ・ご質問:\n${formData.message}`
    );
    
    const mailtoLink = `mailto:terashima@minervacosmetics.jp?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
    
    // Reset form
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="application-form" className="py-20 px-6 bg-gradient-to-b from-[#F5F2EA] to-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display mb-4 text-[#5A5A5A]">応募フォーム</h2>
          <div className="w-20 h-1 bg-[#9DD0B3] mx-auto rounded-full mb-6" />
          <p className="text-[#5A5A5A]/70 leading-relaxed">
            見学・相談もお気軽にどうぞ
          </p>
        </div>
        
        <Card className="p-8 md:p-12 rounded-3xl border-none shadow-xl bg-white">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2 text-[#5A5A5A]">
                <User className="w-4 h-4 text-[#7AB896]" />
                お名前 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="rounded-2xl border-[#9DD0B3]/30 focus:border-[#9DD0B3] focus:ring-[#9DD0B3] bg-[#F5F2EA]/50"
                placeholder="山田 太郎"
              />
            </div>
            
            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2 text-[#5A5A5A]">
                <Mail className="w-4 h-4 text-[#7AB896]" />
                メールアドレス <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="rounded-2xl border-[#9DD0B3]/30 focus:border-[#9DD0B3] focus:ring-[#9DD0B3] bg-[#F5F2EA]/50"
                placeholder="example@email.com"
              />
            </div>
            
            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2 text-[#5A5A5A]">
                <Phone className="w-4 h-4 text-[#7AB896]" />
                電話番号 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleChange}
                className="rounded-2xl border-[#9DD0B3]/30 focus:border-[#9DD0B3] focus:ring-[#9DD0B3] bg-[#F5F2EA]/50"
                placeholder="090-1234-5678"
              />
            </div>
            
            {/* Message */}
            <div className="space-y-2">
              <Label htmlFor="message" className="flex items-center gap-2 text-[#5A5A5A]">
                <MessageSquare className="w-4 h-4 text-[#7AB896]" />
                メッセージ・ご質問
              </Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="rounded-2xl border-[#9DD0B3]/30 focus:border-[#9DD0B3] focus:ring-[#9DD0B3] bg-[#F5F2EA]/50 resize-none"
                placeholder="応募動機やご質問などをお書きください"
              />
            </div>
            
            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-[#61B285] to-[#9DD0B3] hover:from-[#7AB896] hover:to-[#8BC9A9] text-white py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              応募する
            </Button>
            
            <p className="text-xs text-center text-[#5A5A5A]/60 leading-relaxed">
              応募後、担当者より3営業日以内にご連絡いたします。
            </p>
          </form>
        </Card>
      </div>
    </section>
  );
}
