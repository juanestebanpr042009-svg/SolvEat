import Link from "next/link";
import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { FoodList } from "./FoodList";
import { BotonCuenta } from "@/components/BotonCuenta";

export const metadata: Metadata = {
  title: "Muéstrame lo que tienes en la nevera · SolvEat",
};

export default function FoodListPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" aria-label="Volver al inicio">
          <Logo />
        </Link>
        <BotonCuenta />
      </header>
      <main className="flex w-full flex-1 flex-col px-6 py-8">
        <FoodList />
      </main>
      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 SolvEat</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}
