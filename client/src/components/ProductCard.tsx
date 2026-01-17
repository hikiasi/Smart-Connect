import { Product } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/hooks/use-cart";
import { ShoppingCart, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

function formatPrice(cents: number) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    minimumFractionDigits: 0,
  }).format(cents / 100);
}

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="h-full flex flex-col overflow-hidden group card-hover border-border/60">
        <div className="relative h-48 sm:h-56 overflow-hidden bg-white p-4">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
          {product.inStock ? (
            <Badge className="absolute top-2 right-2 bg-green-500 hover:bg-green-600">
              В наличии
            </Badge>
          ) : (
            <Badge variant="destructive" className="absolute top-2 right-2">
              Нет в наличии
            </Badge>
          )}
        </div>
        
        <CardHeader className="pb-2">
          <div className="text-xs font-semibold text-accent uppercase tracking-wider mb-1">
            {product.category}
          </div>
          <CardTitle className="text-lg line-clamp-2 min-h-[3.5rem]">
            {product.name}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1">
          <ul className="text-sm text-muted-foreground space-y-1">
            {product.features && product.features.slice(0, 3).map((feature, idx) => (
              <li key={idx} className="flex items-start">
                <Check className="h-4 w-4 mr-2 text-primary shrink-0 mt-0.5" />
                <span className="line-clamp-1">{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>
        
        <CardFooter className="pt-0 flex items-center justify-between border-t border-border/50 p-4 bg-secondary/20">
          <div className="text-xl font-bold text-primary">
            {formatPrice(product.price)}
          </div>
          <Button 
            onClick={() => addToCart(product)} 
            disabled={!product.inStock}
            size="sm"
            className="shadow-md shadow-primary/10"
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            В корзину
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
