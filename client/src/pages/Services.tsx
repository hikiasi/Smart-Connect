import { useServices } from "@/hooks/use-services";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CallbackModal } from "@/components/CallbackModal";
import { Check, Loader2 } from "lucide-react";

export default function ServicesPage() {
  const { data: services, isLoading } = useServices();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="font-heading text-4xl font-bold mb-4">Наши Услуги</h1>
        <p className="text-lg text-muted-foreground">
          Мы предоставляем полный спектр услуг по обеспечению безопасности объектов любого масштаба: от квартиры до промышленного предприятия.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        {services?.map((service) => (
          <Card key={service.id} className="flex flex-col border-border/60 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <CardTitle className="text-2xl font-bold">{service.title}</CardTitle>
                <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                  {service.priceRange}
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <p className="text-muted-foreground mb-6 flex-1 text-base leading-relaxed">
                {service.description}
              </p>
              
              <div className="space-y-4">
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-slate-700">Что входит:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500"/> Выезд инженера</li>
                    <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500"/> Составление сметы</li>
                    <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500"/> Монтажные работы</li>
                    <li className="flex items-center"><Check className="h-4 w-4 mr-2 text-green-500"/> Пусконаладка</li>
                  </ul>
                </div>
                
                <CallbackModal trigger={
                  <Button className="w-full" variant="outline">Заказать расчет</Button>
                } />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
