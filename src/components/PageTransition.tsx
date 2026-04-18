import { useEffect, useState } from "react";

interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

export function PageTransition({ children, className = "" }: PageTransitionProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Assim que o componente é montado na tela, mudamos o estado.
    // O Tailwind se encarrega de fazer a animação do estado invisível para o visível.
    setIsVisible(true);
  }, []);

  return (
    <div
      className={`w-full h-full transition-all duration-500 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } ${className}`}
    >
      {children}
    </div>
  );
}