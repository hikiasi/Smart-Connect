import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, ShieldCheck, Wrench, Video, Lock } from "lucide-react";
import { CallbackModal } from "@/components/CallbackModal";
import { useServices } from "@/hooks/use-services";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const { data: services } = useServices();

  const features = [
    {
      icon: <ShieldCheck className="h-8 w-8 text-accent" />,
      title: "Гарантия качества",
      desc: "Используем только сертифицированное оборудование проверенных брендов.",
    },
    {
      icon: <Wrench className="h-8 w-8 text-accent" />,
      title: "Профессиональный монтаж",
      desc: "Опытные инженеры с допусками к электромонтажным работам.",
    },
    {
      icon: <Video className="h-8 w-8 text-accent" />,
      title: "Техническая поддержка",
      desc: "Обучение пользованию системой и гарантийное обслуживание.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0 opacity-40">
           {/* Abstract tech/security background image placeholder */}
           <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
           <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
        </div>
        
        <div className="container relative z-10 px-4">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl text-white"
          >
            <div className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-sm text-accent backdrop-blur-sm mb-6">
              <span className="flex h-2 w-2 rounded-full bg-accent mr-2 animate-pulse"></span>
              Профессиональные системы безопасности
            </div>
            <h1 className="font-heading text-5xl md:text-6xl font-bold leading-tight mb-6">
              Ваша безопасность — <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">наша профессия</span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-xl">
              Установка видеонаблюдения, домофонов и систем контроля доступа под ключ. 
              Современные решения для дома, офиса и бизнеса.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/catalog">
                <Button size="lg" className="h-14 px-8 text-lg bg-accent hover:bg-accent/90 border-none">
                  Перейти в каталог
                </Button>
              </Link>
              <CallbackModal trigger={
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg text-white border-white/20 hover:bg-white/10 hover:text-white">
                  Бесплатная консультация
                </Button>
              } />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Stripe */}
      <section className="bg-primary py-12 text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex flex-col md:flex-row items-center md:items-start gap-4"
              >
                <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm border border-white/10">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl mb-2">{feature.title}</h3>
                  <p className="text-blue-100 text-sm">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">Наши услуги</h2>
            <p className="text-muted-foreground text-lg">
              Предлагаем полный цикл работ: от проектирования до обслуживания систем безопасности любой сложности.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services?.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow border-border/50 overflow-hidden group">
                  <div className="h-2 bg-gradient-to-r from-primary to-accent" />
                  <CardContent className="p-6 pt-8">
                    <div className="mb-6 h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      {/* Dynamic Icon rendering based on string name would go here, simplified for now */}
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <h3 className="font-heading font-bold text-xl mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      {service.description}
                    </p>
                    <div className="text-sm font-semibold text-accent">
                      {service.priceRange}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-slate-900 rounded-3xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/20 to-transparent pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 md:p-12 items-center relative z-10">
              <div className="text-white space-y-6">
                <h2 className="font-heading text-3xl md:text-4xl font-bold">
                  Готовы обезопасить свой объект?
                </h2>
                <p className="text-slate-300 text-lg">
                  Оставьте заявку прямо сейчас, и мы подготовим индивидуальное коммерческое предложение в течение 24 часов.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-accent mr-3" />
                    Бесплатный выезд инженера на замер
                  </li>
                  <li className="flex items-center text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-accent mr-3" />
                    Смета работ и оборудования
                  </li>
                  <li className="flex items-center text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-accent mr-3" />
                    Гарантия на работы 3 года
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-2xl">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-slate-900">Заказать звонок</h3>
                  <p className="text-muted-foreground text-sm">Мы перезвоним вам для уточнения деталей</p>
                </div>
                {/* Embedded form could go here, reusing modal logic conceptually */}
                <CallbackModal trigger={
                  <Button className="w-full h-12 text-lg bg-primary hover:bg-primary/90">
                    Оставить заявку
                  </Button>
                } />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
