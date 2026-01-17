import { Link } from "wouter";
import { Shield, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-accent" />
              <span className="font-heading font-bold text-2xl uppercase tracking-wider text-white">
                Secure<span className="text-accent">Tech</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Профессиональная установка систем безопасности, видеонаблюдения и контроля доступа. Ваша безопасность — наша работа.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="hover:text-accent hover:bg-white/5">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-accent hover:bg-white/5">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-accent hover:bg-white/5">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-bold text-white uppercase tracking-wide">Разделы</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-accent transition-colors">Главная</Link></li>
              <li><Link href="/catalog" className="hover:text-accent transition-colors">Каталог оборудования</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Наши услуги</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">О компании</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Контакты</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-bold text-white uppercase tracking-wide">Услуги</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-slate-400">Монтаж видеонаблюдения</li>
              <li className="text-slate-400">Установка домофонов</li>
              <li className="text-slate-400">Системы контроля доступа</li>
              <li className="text-slate-400">Охранная сигнализация</li>
              <li className="text-slate-400">Обслуживание систем</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-bold text-white uppercase tracking-wide">Контакты</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 text-accent shrink-0" />
                <span>г. Москва, ул. Ленина, д. 10, оф. 205</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-accent shrink-0" />
                <a href="tel:+79990000000" className="hover:text-white transition-colors">+7 (999) 000-00-00</a>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-accent shrink-0" />
                <a href="mailto:info@securetech.ru" className="hover:text-white transition-colors">info@securetech.ru</a>
              </li>
            </ul>
          </div>
        </div>
        
        <Separator className="my-8 bg-slate-800" />
        
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>© 2024 SecureTech. Все права защищены.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-300">Политика конфиденциальности</a>
            <a href="#" className="hover:text-slate-300">Публичная оферта</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
