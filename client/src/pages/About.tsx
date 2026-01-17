import { Shield, Users, Award, Briefcase } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function About() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Intro */}
      <section className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6">О Компании</h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          SecureTech — это команда профессионалов, объединившаяся для создания безопасной среды. 
          Мы работаем на рынке систем безопасности с 2015 года и реализовали более 1000 проектов.
        </p>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
        <div className="text-center p-6 bg-muted/30 rounded-xl">
          <div className="text-4xl font-bold text-primary mb-2">8+</div>
          <div className="text-sm text-muted-foreground">Лет на рынке</div>
        </div>
        <div className="text-center p-6 bg-muted/30 rounded-xl">
          <div className="text-4xl font-bold text-primary mb-2">1k+</div>
          <div className="text-sm text-muted-foreground">Сданных объектов</div>
        </div>
        <div className="text-center p-6 bg-muted/30 rounded-xl">
          <div className="text-4xl font-bold text-primary mb-2">15</div>
          <div className="text-sm text-muted-foreground">Инженеров в штате</div>
        </div>
        <div className="text-center p-6 bg-muted/30 rounded-xl">
          <div className="text-4xl font-bold text-primary mb-2">3 г.</div>
          <div className="text-sm text-muted-foreground">Гарантии на работы</div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Values */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="flex flex-col items-center text-center">
          <div className="h-16 w-16 bg-blue-50 rounded-full flex items-center justify-center mb-6">
            <Shield className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-xl font-bold mb-3">Надежность</h3>
          <p className="text-muted-foreground">
            Мы не экономим на кабеле и расходных материалах. Безопасность не терпит компромиссов.
          </p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="h-16 w-16 bg-blue-50 rounded-full flex items-center justify-center mb-6">
            <Users className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-xl font-bold mb-3">Клиентоориентированность</h3>
          <p className="text-muted-foreground">
            Подбираем решение под ваш бюджет, не навязывая лишнего оборудования.
          </p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="h-16 w-16 bg-blue-50 rounded-full flex items-center justify-center mb-6">
            <Award className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-xl font-bold mb-3">Компетентность</h3>
          <p className="text-muted-foreground">
            Регулярно проходим обучение у производителей оборудования (Hikvision, Dahua, Ajax).
          </p>
        </div>
      </section>

      {/* Team/Office Photo Placeholder */}
      <section className="mt-20 rounded-2xl overflow-hidden h-[400px] relative">
         {/* Office meeting photo */}
         <img 
           src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
           alt="Наш офис"
           className="w-full h-full object-cover"
         />
         <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h2 className="text-white text-3xl md:text-4xl font-heading font-bold">Работаем для вашего спокойствия</h2>
         </div>
      </section>
    </div>
  );
}
