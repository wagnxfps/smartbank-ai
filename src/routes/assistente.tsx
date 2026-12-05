import { createFileRoute } from "@tanstack/react-router";
import type { ChatStatus } from "ai";
import { RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { SandboxBadge } from "@/components/app-shell";
import { BrandMark } from "@/components/brand-mark";
import { answerQuestion } from "@/lib/assistant";
import { quickQuestions } from "@/lib/finance-data";

type ChatMessage = { id: string; role: "user" | "assistant"; text: string };

export const Route = createFileRoute("/assistente")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = search["q"];
    return typeof q === "string" && q.trim() ? { q } : {};
  },
  head: () => ({
    meta: [
      { title: "Assistente | SmartBank AI" },
      {
        name: "description",
        content:
          "Converse em português com o assistente financeiro do SmartBank AI sobre saldos, despesas e padrões de gastos.",
      },
      { property: "og:title", content: "Assistente | SmartBank AI" },
      {
        property: "og:description",
        content:
          "Converse em português com o assistente financeiro do SmartBank AI sobre saldos, despesas e padrões de gastos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AssistantPage,
});

function AssistantPage() {
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();
  // A quick question opened from the dashboard arrives in the URL and seeds the conversation.
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    q
      ? [
          { id: "m0", role: "user", text: q },
          { id: "m1", role: "assistant", text: answerQuestion(q) },
        ]
      : [],
  );
  const [status, setStatus] = useState<ChatStatus>("ready");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const composer = useRef<HTMLDivElement>(null);
  const focusInput = () => composer.current?.querySelector("textarea")?.focus();

  useEffect(() => {
    composer.current?.querySelector("textarea")?.focus();
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const ask = (raw: string) => {
    const text = raw.trim();
    if (!text || status !== "ready") return;
    setMessages((list) => [...list, { id: `m${list.length}`, role: "user", text }]);
    setStatus("submitted");
    timer.current = setTimeout(() => {
      setMessages((list) => [
        ...list,
        { id: `m${list.length}`, role: "assistant", text: answerQuestion(text) },
      ]);
      setStatus("ready");
    }, 500);
    focusInput();
  };

  const restart = () => {
    if (timer.current) clearTimeout(timer.current);
    setMessages([]);
    setStatus("ready");
    void navigate({ to: ".", search: {}, replace: true });
    focusInput();
  };

  return (
    <main className="mx-auto flex h-[calc(100dvh-6rem)] w-full max-w-4xl flex-col px-4 sm:h-[calc(100dvh-4rem)] sm:px-8 lg:h-dvh">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border py-4">
        <div className="flex min-w-0 items-center gap-3">
          <BrandMark className="size-10" />
          <div className="min-w-0">
            <h1 className="truncate text-lg font-semibold">Assistente financeiro</h1>
            <p className="truncate text-xs text-muted-foreground">
              Respostas locais com dados fictícios do Sandbox
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden lg:inline-flex">
            <SandboxBadge />
          </span>
          <button
            type="button"
            onClick={restart}
            disabled={messages.length === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent disabled:opacity-40"
          >
            <RotateCcw className="size-4" />
            <span className="hidden sm:inline">Nova conversa</span>
            <span className="sr-only sm:hidden">Nova conversa</span>
          </button>
        </div>
      </header>

      <Conversation className="min-h-0">
        <ConversationContent className="gap-6 px-0 py-6">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-12 text-center">
              <BrandMark className="size-16 rounded-2xl" />
              <h2 className="text-2xl font-semibold">Como posso ajudar?</h2>
              <p className="max-w-md text-sm text-muted-foreground">
                Pergunte sobre saldos, contas, despesas e padrões de gastos. Respondo só com o que
                está nos dados fictícios do Sandbox da Plaid.
              </p>
            </div>
          ) : null}

          {messages.map((message) =>
            message.role === "user" ? (
              <Message key={message.id} from="user">
                <MessageContent className="group-[.is-user]:rounded-2xl group-[.is-user]:rounded-br-md group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground">
                  {message.text}
                </MessageContent>
              </Message>
            ) : (
              <Message key={message.id} from="assistant" className="max-w-full">
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                  <BrandMark className="size-8 rounded-lg" />
                  <MessageContent className="pt-1 leading-relaxed">
                    <MessageResponse>{message.text}</MessageResponse>
                  </MessageContent>
                </div>
              </Message>
            ),
          )}

          {status === "submitted" ? (
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
              <BrandMark className="size-8 rounded-lg" />
              <Shimmer className="text-sm">Analisando os dados do Sandbox...</Shimmer>
            </div>
          ) : null}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <div ref={composer} className="space-y-3 pb-4">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {quickQuestions.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => ask(question)}
              className="shrink-0 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
            >
              {question}
            </button>
          ))}
        </div>
        <PromptInput onSubmit={({ text }) => ask(text)} className="rounded-2xl bg-card">
          <PromptInputTextarea placeholder="Pergunte sobre suas finanças..." />
          <PromptInputFooter className="justify-end">
            <PromptInputSubmit status={status} aria-label="Enviar pergunta" />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </main>
  );
}
