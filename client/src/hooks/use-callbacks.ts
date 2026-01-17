import { useMutation } from "@tanstack/react-query";
import { api, type InsertCallback } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCreateCallback() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertCallback) => {
      const res = await fetch(api.callbacks.create.path, {
        method: api.callbacks.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to request callback");
      }
      return api.callbacks.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Заявка отправлена!",
        description: "Наш менеджер перезвонит вам в течение 15 минут.",
      });
    },
    onError: (error) => {
      toast({
        title: "Ошибка",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
