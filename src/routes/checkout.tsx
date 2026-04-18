import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCart } from "../store/useCart";
import { formatCurrency } from "../lib/utils";
import { API_BASE_URL, STORE_ID } from "../lib/backend";
import { useState, type FormEvent } from "react";
import { PageTransition } from "../components/PageTransition";

type PaymentMethod = "PIX" | "BOLETO" | "CREDIT_CARD" | "WHATSAPP";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
});

function CheckoutPage() {
  const items = useCart((state) => state.items);
  const getTotal = useCart((state) => state.getTotal);
  const clearCart = useCart((state) => state.clearCart);
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("PIX");
  const [error, setError] = useState<string | null>(null);

  if (!STORE_ID) {
    return (
      <div className="p-4">
        <p className="font-semibold text-red-500">
          STORE_ID não configurado. Verifique o arquivo .env.local.
        </p>
      </div>
    );
  }

  const total = getTotal();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError("Seu carrinho está vazio.");
      return;
    }

    const formData = new FormData(e.currentTarget);

    const rawDocument = String(formData.get("document") || "").replace(
      /\D/g,
      "",
    );
    if (rawDocument.length < 11) {
      setError("CPF/CNPJ inválido. Use ao menos 11 números.");
      return;
    }

    const rawZip = String(formData.get("zipCode") || "").replace(/\D/g, "");
    const rawPhone = String(formData.get("phone") || "").replace(/\D/g, "");

    const payload = {
      storeId: STORE_ID,
      items: items.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      })),
      customer: {
        name: String(formData.get("name") || ""),
        email: String(formData.get("email") || ""),
        document: rawDocument,
        phone: rawPhone || undefined,
      },
      shipping: {
        address: String(formData.get("address") || ""),
        city: String(formData.get("city") || ""),
        state: String(formData.get("state") || ""),
        zipCode: rawZip,
        country: String(formData.get("country") || "Brasil"),
      },
      paymentMethod,
    } as const;

    try {
      setIsSubmitting(true);

      const res = await fetch(`${API_BASE_URL}/api/public/checkout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      let data: any = null;
      try {
        data = await res.json();
      } catch {
        // Ignora erro de parse caso não tenha body
      }

      if (!res.ok) {
        if (res.status === 400 && data && data.error) {
          setError(
            typeof data.error === "string"
              ? data.error
              : "Dados do checkout inválidos.",
          );
          return;
        }

        throw new Error(
          `Falha no checkout (${res.status}): ${
            (data && (data.error || data.message)) || res.statusText
          }`,
        );
      }

      if (data?.action === "REDIRECT_CHECKOUT" && data?.checkoutUrl) {
        clearCart();
        window.location.href = data.checkoutUrl;
        return;
      }

      if (data?.action === "WHATSAPP_REDIRECT") {
        clearCart();
        const whatsappNumber: string | undefined = data.whatsappNumber;
        const orderNumber: string | undefined = data.orderNumber;
        const totalAmount: number | undefined = data.total;

        if (!whatsappNumber) {
          throw new Error("Resposta WHATSAPP_REDIRECT sem número de WhatsApp.");
        }

        const message = encodeURIComponent(
          `Olá! Quero finalizar o pedido ${orderNumber ?? ""} no valor de R$ ${
            totalAmount ?? ""
          }.`,
        );

        window.location.href = `https://wa.me/${whatsappNumber}?text=${message}`;
        return;
      }

      if (data?.action === "PAYMENT_GATEWAY") {
        sessionStorage.setItem("lastCheckoutResult", JSON.stringify(data));
        clearCart();
        navigate({ to: "/sucesso" });
        return;
      }

      throw new Error("Resposta inesperada do checkout.");
    } catch (err: any) {
      setError(err.message ?? "Erro ao processar o checkout.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      {/* 1. min-h-[100dvh] garante a altura exata da tela e pb-32 dá espaço para a barra fixa no final */}
      <div className="min-h-[100dvh] bg-zinc-50 flex flex-col pb-32 relative">
        <div className="mx-auto w-full max-w-md px-4 py-6 flex flex-col">
          
          <button
            type="button"
            onClick={() => step === 1 ? navigate({ to: "/" }) : setStep(1)}
            className="mb-4 text-sm font-medium text-zinc-500 underline self-start"
          >
            {step === 1 ? "Voltar para a loja" : "Voltar para resumo"}
          </button>

          {items.length === 0 ? (
            <div className="mt-20 flex flex-col items-center justify-center text-center">
              <h1 className="mb-2 text-2xl font-bold">Carrinho vazio</h1>
              <p className="text-sm text-zinc-500">
                Volte para a loja para adicionar produtos.
              </p>
            </div>
          ) : (
            <>
              {/* Barra de Progresso */}
              <div className="flex gap-2 mb-6">
                <div className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${step >= 1 ? 'bg-black' : 'bg-zinc-200'}`} />
                <div className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${step === 2 ? 'bg-black' : 'bg-zinc-200'}`} />
              </div>

              <h1 className="mb-6 text-2xl font-bold">
                {step === 1 ? "Resumo do pedido" : "Finalizar compra"}
              </h1>

              {/* ETAPA 1: RESUMO DO PEDIDO */}
              {step === 1 && (
                <div className="rounded-2xl bg-white p-5 shadow-sm mb-6">
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div
                        key={`${item.id}-${JSON.stringify(item.variant)}`}
                        className="flex items-center justify-between text-sm"
                      >
                        <div className="pr-4">
                          <p className="font-semibold text-zinc-900">{item.name}</p>
                          <p className="text-xs text-zinc-500 mt-0.5">
                            {item.quantity}x {formatCurrency(item.price)}
                          </p>
                        </div>
                        <p className="font-bold text-zinc-900">
                          {formatCurrency(item.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4">
                    <span className="font-medium text-zinc-500">Total a pagar</span>
                    <span className="text-xl font-black text-black">
                      {formatCurrency(total)}
                    </span>
                  </div>
                </div>
              )}

              {/* ETAPA 2: DADOS E PAGAMENTO */}
              {step === 2 && (
                <form
                  id="checkout-form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="rounded-2xl bg-white p-5 shadow-sm space-y-4">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                      Dados do cliente
                    </h2>
                    <input
                      name="name"
                      placeholder="Nome completo"
                      required
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                    />
                    <input
                      name="email"
                      type="email"
                      placeholder="E-mail"
                      required
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                    />
                    <input
                      name="document"
                      placeholder="CPF ou CNPJ"
                      required
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                    />
                    <input
                      name="phone"
                      placeholder="WhatsApp com DDD"
                      required
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                    />
                  </div>

                  <div className="rounded-2xl bg-white p-5 shadow-sm space-y-4">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                      Endereço de entrega
                    </h2>
                    <input
                      name="address"
                      placeholder="Endereço e Número"
                      required
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                    />
                    <div className="flex gap-3">
                      <input
                        name="city"
                        placeholder="Cidade"
                        required
                        className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                      />
                      <input
                        name="state"
                        placeholder="UF"
                        required
                        className="w-20 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                      />
                    </div>
                    <div className="flex gap-3">
                      <input
                        name="zipCode"
                        placeholder="CEP"
                        required
                        className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                      />
                      <input
                        name="country"
                        placeholder="País"
                        defaultValue="Brasil"
                        required
                        className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                      />
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white p-5 shadow-sm space-y-4">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                      Pagamento
                    </h2>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      {(["PIX", "BOLETO", "CREDIT_CARD"] as PaymentMethod[]).map(
                        (method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPaymentMethod(method)}
                            className={`rounded-xl border px-3 py-3 font-bold transition-all ${
                              paymentMethod === method
                                ? "border-black bg-black text-white shadow-md"
                                : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300"
                            }`}
                          >
                            {method === "PIX"
                              ? "PIX"
                              : method === "BOLETO"
                              ? "Boleto"
                              : "Crédito"}
                          </button>
                        ),
                      )}
                    </div>
                  </div>
                </form>
              )}
            </>
          )}
        </div>

        {/* BARRA FIXA (STICKY FOOTER) NA PARTE INFERIOR */}
        {items.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-zinc-200 p-4 z-50 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
            <div className="max-w-md mx-auto flex flex-col gap-2">
              {/* O erro aparece colado ao botão, para o usuário ver antes de tentar de novo */}
              {error && step === 2 && (
                <p className="text-xs font-medium text-red-600 text-center">{error}</p>
              )}
              
              {step === 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full rounded-2xl bg-black py-4 text-sm font-bold text-white transition-transform active:scale-95 shadow-lg"
                >
                  Continuar para pagamento
                </button>
              ) : (
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={isSubmitting}
                  className="w-full rounded-2xl bg-black py-4 text-sm font-bold text-white transition-transform active:scale-95 shadow-lg disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    "Processando..."
                  ) : (
                    `Pagar ${formatCurrency(total)}`
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}