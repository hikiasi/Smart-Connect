import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { CallbackModal } from "@/components/CallbackModal";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-heading text-4xl font-bold mb-10 text-center">Контакты</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <Card className="bg-primary text-primary-foreground border-none">
          <CardContent className="p-8 flex flex-col items-center text-center">
            <Phone className="h-10 w-10 mb-4 opacity-80" />
            <h3 className="font-bold text-xl mb-2">Телефон</h3>
            <p className="text-blue-100 mb-4">Звоните круглосуточно</p>
            <a href="tel:+79990000000" className="text-2xl font-heading font-bold hover:opacity-80 transition-opacity">
              +7 (999) 000-00-00
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-8 flex flex-col items-center text-center">
            <Mail className="h-10 w-10 mb-4 text-primary" />
            <h3 className="font-bold text-xl mb-2">Email</h3>
            <p className="text-muted-foreground mb-4">Для коммерческих предложений</p>
            <a href="mailto:info@securetech.ru" className="text-xl font-medium text-primary hover:underline">
              info@securetech.ru
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-8 flex flex-col items-center text-center">
            <MapPin className="h-10 w-10 mb-4 text-primary" />
            <h3 className="font-bold text-xl mb-2">Офис</h3>
            <p className="text-muted-foreground mb-4">Ждем вас в гости</p>
            <address className="text-lg not-italic">
              г. Москва, ул. Ленина, д. 10, оф. 205
            </address>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Map Placeholder */}
        <div className="h-[400px] bg-muted rounded-2xl overflow-hidden relative">
           <iframe 
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2245.584988448557!2d37.61763531593026!3d55.74976798055255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46b54a50b315e573%3A0xa886bf5a3d9b2e68!2sThe%20Moscow%20Kremlin!5e0!3m2!1sen!2sru!4v1626162345678!5m2!1sen!2sru" 
             width="100%" 
             height="100%" 
             style={{ border: 0 }} 
             allowFullScreen 
             loading="lazy" 
             title="Office Location"
           ></iframe>
        </div>

        <div className="space-y-8">
           <div>
             <h2 className="text-2xl font-bold mb-4">Режим работы</h2>
             <div className="space-y-4">
               <div className="flex items-center justify-between border-b pb-2">
                 <span className="flex items-center"><Clock className="h-4 w-4 mr-2 text-muted-foreground"/> Понедельник - Пятница</span>
                 <span className="font-medium">09:00 - 20:00</span>
               </div>
               <div className="flex items-center justify-between border-b pb-2">
                 <span className="flex items-center"><Clock className="h-4 w-4 mr-2 text-muted-foreground"/> Суббота</span>
                 <span className="font-medium">10:00 - 18:00</span>
               </div>
               <div className="flex items-center justify-between border-b pb-2">
                 <span className="flex items-center"><Clock className="h-4 w-4 mr-2 text-muted-foreground"/> Воскресенье</span>
                 <span className="font-medium">Выходной</span>
               </div>
             </div>
           </div>

           <div className="bg-primary/5 p-6 rounded-xl border border-primary/10">
             <h3 className="text-lg font-bold mb-2">Остались вопросы?</h3>
             <p className="text-muted-foreground mb-4 text-sm">
               Наши менеджеры готовы проконсультировать вас по любым вопросам выбора оборудования и установки.
             </p>
             <CallbackModal trigger={
               <Button className="w-full">Связаться с нами</Button>
             } />
           </div>
        </div>
      </div>
    </div>
  );
}
