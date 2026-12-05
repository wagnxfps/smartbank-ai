import { Link } from "@tanstack/react-router";
import {
  ArrowLeftRight,
  LayoutDashboard,
  LineChart,
  Menu,
  MessagesSquare,
  ShieldCheck,
  Unplug,
  Wallet,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const navItems = [
  { to: "/", label: "Painel", icon: LayoutDashboard },
  { to: "/contas", label: "Contas", icon: Wallet },
  { to: "/transacoes", label: "Transações", icon: ArrowLeftRight },
  { to: "/analise", label: "Análise", icon: LineChart },
  { to: "/assistente", label: "Assistente", icon: MessagesSquare },
] as const;

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <BrandMark />
      <span className="font-display text-lg font-semibold tracking-tight">
        SmartBank <span className="text-primary">AI</span>
      </span>
    </Link>
  );
}

export function SandboxBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-warning/40 bg-warning/10 px-2.5 py-1 text-xs font-semibold text-warning">
      <span className="size-1.5 rounded-full bg-warning" />
      Sandbox · dados fictícios
    </span>
  );
}

function NavContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col gap-8 p-5">
      <Brand />
      <nav aria-label="Principal" className="flex flex-col gap-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: to === "/" }}
            {...(onNavigate ? { onClick: onNavigate } : {})}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            activeProps={{
              className: "bg-sidebar-accent text-sidebar-accent-foreground [&>svg]:text-primary",
            }}
          >
            <Icon className="size-4.5 shrink-0" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto space-y-3 rounded-2xl border border-sidebar-border bg-background/60 p-4 text-xs leading-relaxed text-muted-foreground">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-warning" />
          <p>
            <span className="font-semibold text-foreground">Ambiente Sandbox.</span> Dados fictícios
            da Plaid, sem bancos reais.
          </p>
        </div>
        <div className="flex items-start gap-2.5">
          <Unplug className="mt-0.5 size-4 shrink-0" />
          <p>
            <span className="font-semibold text-foreground">MCP não conectado</span> neste
            aplicativo. As respostas são locais.
          </p>
        </div>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-sidebar-border bg-sidebar lg:block">
        <NavContent />
      </aside>

      <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-md lg:hidden">
        <Brand />
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex">
            <SandboxBadge />
          </span>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Abrir menu"
              className="inline-flex size-10 items-center justify-center rounded-xl border border-border text-foreground hover:bg-accent"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-72 border-sidebar-border bg-sidebar p-0">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <NavContent onNavigate={() => setOpen(false)} />
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <p className="flex h-8 items-center justify-center border-b border-warning/30 bg-warning/10 px-4 text-center text-xs font-medium text-warning sm:hidden">
        Sandbox · dados fictícios da Plaid
      </p>
      <div className="lg:pl-64">{children}</div>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">{description}</p>
      </div>
      <div className="hidden lg:block">
        <SandboxBadge />
      </div>
    </div>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 sm:px-8 sm:py-10">
      {children}
    </main>
  );
}
