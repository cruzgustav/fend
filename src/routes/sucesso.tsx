import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

type PaymentResponse = {
  payment?: {
    pixQrCode?: string | null;
    pixCode?: string | null;
    boletoUrl?: string | null;
  };
  [key: string]: unknown;
};

export const Route = createFileRoute("/sucesso")({
  component: SuccessPage,
});

function SuccessPage() {
  const [data, setData] = useState<PaymentResponse | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("lastCheckoutResult");
    if (raw) {
      try {
        setData(JSON.parse(raw));
      } catch {
        setData(null);
      }
    }
  }, []);

  const pixQrCode = data?.payment?.pixQrCode ?? null;
  const pixCode = data?.payment?.pixCode ?? null;
  const boletoUrl = data?.payment?.boletoUrl ?? null;

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-md px-4 py-10 text-center">
        <h1 className="mb-2 text-2xl font-bold">Pedido confirmado!</h1>
        <p className="mb-6 text-sm text-zinc-600">
          Enviamos os detalhes do seu pedido para o seu e-mail.
        </p>

        {pixQrCode && (
          <div className="mb-6 space-y-3 rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-sm font-semibold">Pague com PIX</p>
            <img
              src={`data:image/png;base64,${pixQrCode}`}
              alt="QR Code PIX"
              className="mx-auto h-52 w-52 rounded-xl border object-contain"
            />
            {pixCode && (
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(pixCode);
                    alert("Código PIX copiado!");
                  } catch {
                    alert("Não foi possível copiar o código PIX.");
                  }
                }}
                className="w-full rounded-xl bg-black py-2 text-sm font-semibold text-white"
              >
                Copiar código PIX
              </button>
            )}
          </div>
        )}

        {boletoUrl && (
          <div className="mb-6 space-y-3 rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-sm font-semibold">Pague com boleto</p>
            <a
              href={boletoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white"
            >
              Abrir boleto
            </a>
          </div>
        )}

        {!pixQrCode && !boletoUrl && (
          <p className="text-sm text-zinc-600">
            Em instantes você receberá as instruções de pagamento.
          </p>
        )}

        <a
          href="/"
          className="mt-8 inline-flex w-full items-center justify-center rounded-xl border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-800"
        >
          Voltar para a loja
        </a>
      </div>
    </div>
  );
}

