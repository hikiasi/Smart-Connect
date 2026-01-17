import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/use-cart";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { CheckoutModal } from "./CheckoutModal";
import { formatCurrency } from "@/lib/utils"; // Assume this util or just inline format

function formatPrice(cents: number) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    minimumFractionDigits: 0,
  }).format(cents / 100);
}

export function CartDrawer() {
  const { items, removeFromCart, updateQuantity, total, isOpen, setIsOpen } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:w-[540px] flex flex-col">
        <SheetHeader>
          <SheetTitle className="text-2xl font-heading flex items-center gap-2">
            Корзина <span className="text-muted-foreground text-lg font-normal">({items.length})</span>
          </SheetTitle>
        </SheetHeader>
        
        <ScrollArea className="flex-1 -mx-6 px-6 my-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[50vh] text-center space-y-4">
              <div className="bg-muted p-4 rounded-full">
                <Trash2 className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-lg font-medium">Корзина пуста</p>
              <p className="text-muted-foreground max-w-xs">Перейдите в каталог, чтобы найти оборудование для вашей безопасности.</p>
              <Button variant="outline" onClick={() => setIsOpen(false)}>В каталог</Button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="h-20 w-20 rounded-lg overflow-hidden bg-muted flex-shrink-0 border border-border/50">
                    <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-semibold text-sm line-clamp-2">{item.name}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{item.category}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border rounded-md">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 rounded-none"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 rounded-none"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <div className="font-bold text-primary">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-muted-foreground hover:text-destructive h-8 w-8"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        {items.length > 0 && (
          <div className="space-y-4 pt-4 border-t bg-background">
            <div className="flex items-center justify-between font-bold text-lg">
              <span>Итого:</span>
              <span className="text-primary text-xl">{formatPrice(total)}</span>
            </div>
            <CheckoutModal trigger={
              <Button className="w-full h-12 text-base shadow-lg shadow-primary/20" size="lg">
                Оформить заказ <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            } />
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
