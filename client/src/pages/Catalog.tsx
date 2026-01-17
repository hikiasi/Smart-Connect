import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Search, SlidersHorizontal, Loader2 } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CATEGORIES = [
  { id: "all", label: "Все товары" },
  { id: "camera", label: "Камеры" },
  { id: "intercom", label: "Домофоны" },
  { id: "access_control", label: "СКУД" },
  { id: "accessory", label: "Аксессуары" },
];

export default function Catalog() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  
  const queryCategory = activeCategory === "all" ? undefined : activeCategory;
  const { data: products, isLoading, error } = useProducts(queryCategory);

  const filteredProducts = products?.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="font-heading text-4xl font-bold mb-3">Каталог оборудования</h1>
          <p className="text-muted-foreground max-w-xl">
            Широкий выбор оборудования для систем безопасности от ведущих мировых производителей.
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col lg:flex-row justify-between gap-6 mb-8 sticky top-20 z-30 bg-background/95 backdrop-blur py-4 border-b">
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full lg:w-auto overflow-x-auto">
          <TabsList className="h-12 bg-muted/50 p-1">
            {CATEGORIES.map((cat) => (
              <TabsTrigger 
                key={cat.id} 
                value={cat.id}
                className="h-10 px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="flex gap-4 w-full lg:w-auto">
          <div className="relative w-full lg:w-80">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Поиск по названию..." 
              className="pl-9 h-12" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon" className="h-12 w-12 shrink-0">
            <SlidersHorizontal className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      ) : error ? (
        <div className="text-center py-20 text-destructive">
          Ошибка загрузки товаров. Попробуйте обновить страницу.
        </div>
      ) : filteredProducts?.length === 0 ? (
        <div className="text-center py-20 bg-muted/30 rounded-xl">
          <p className="text-xl font-medium text-muted-foreground">Товары не найдены</p>
          <Button 
            variant="link" 
            onClick={() => { setActiveCategory("all"); setSearchTerm(""); }}
            className="mt-2"
          >
            Сбросить фильтры
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
