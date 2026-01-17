import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateOrder } from "@/hooks/use-orders";
import { useCart } from "@/hooks/use-cart";
import { useState } from "react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Phone, User, Mail, CreditCard } from "lucide-react";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Имя должно содержать минимум 2 символа"),
  customerPhone: z.string().min(10, "Введите корректный номер телефона"),
  customerEmail: z.string().email("Введите корректный email").optional().or(z.literal("")),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

export function CheckoutModal({ trigger }: { trigger: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const { items, total, clearCart, setIsOpen: setCartOpen } = useCart();
  const mutation = useCreateOrder();
  
  const form = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: "",
      customerPhone: "",
      customerEmail: "",
    },
  });

  const onSubmit = (values: CheckoutValues) => {
    mutation.mutate({
      ...values,
      items,
      totalAmount: total,
    }, {
      onSuccess: () => {
        setOpen(false);
        setCartOpen(false);
        clearCart();
        form.reset();
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-heading text-primary">Оформление заказа</DialogTitle>
          <DialogDescription>
            Заполните данные для доставки и связи. Оплата производится после подтверждения менеджером.
          </DialogDescription>
        </DialogHeader>
        
        <div className="bg-muted/50 p-4 rounded-lg mb-4 text-sm">
          <div className="flex justify-between mb-2">
            <span className="text-muted-foreground">Товаров в заказе:</span>
            <span className="font-medium">{items.length} шт.</span>
          </div>
          <div className="flex justify-between font-bold text-base">
            <span>Сумма к оплате:</span>
            <span>{(total / 100).toLocaleString('ru-RU', { style: 'currency', currency: 'RUB', minimumFractionDigits: 0 })}</span>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="customerName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ФИО получателя</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Иванов Иван Иванович" className="pl-9" {...field} />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="customerPhone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Телефон</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="+7 (999) 000-00-00" className="pl-9" {...field} />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="customerEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email (необязательно)</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="email@example.com" className="pl-9" {...field} />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button type="submit" className="w-full h-12 text-base mt-2" disabled={mutation.isPending}>
              {mutation.isPending ? "Обработка..." : "Подтвердить заказ"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
