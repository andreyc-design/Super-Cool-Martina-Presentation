import Link from "next/link";
import { CodeBlock } from "@/shared/components/CodeBlock";
import { PrincipleSection } from "@/shared/PrincipleSection";
import { ocpExamples } from "@/features/solid/open-closed/ocp.examples";

export default function OpenClosedPageContent() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
      {/* Header */}
      <header className="mb-16">
        <p className="mb-5 text-sm font-medium tracking-[0.25em] text-[#e879d5]">
          SOLID PRINCIPLES / 02
        </p>

        <h1 className="mb-6 text-4xl font-semibold tracking-tight text-white md:text-6xl">
          O — Open/Closed Principle
        </h1>

        <p className="max-w-3xl text-lg leading-8 text-white/55">
          Software entities should be open for extension, but closed for
          modification.
        </p>

        <div className="mt-8 max-w-3xl space-y-4 text-base leading-8 text-white/70">
          <p>
            Наступний принцип SOLID — Open/Closed Principle, або принцип
            відкритості/закритості. Його основна ідея полягає в тому, що код має
            бути відкритим для розширення, але закритим для модифікації.
          </p>

          <p>
            Тобто, коли мені потрібно додати нову функціональність, я повинна
            мати можливість зробити це, не змінюючи вже написаний і перевірений
            код, який відповідає за існуючу логіку.
          </p>

          <p>
            На практиці я найчастіше звертаю увагу на ситуації, коли в коді
            з'являється багато умов if/else або switch, які визначають поведінку
            залежно від певного типу, статусу чи значення. Якщо кожен новий
            варіант змушує мене змінювати ту саму функцію або компонент, це може
            бути ознакою порушення OCP.
          </p>
        </div>
      </header>

      <div className="space-y-8">
        {/* 01 — The Problem */}
        <PrincipleSection
          number="01"
          label="THE PROBLEM"
          title="When every new case requires changing existing code"
          description="Уявімо, що я створюю компонент OrderStatus, який відображає повідомлення залежно від статусу замовлення. Спочатку у мене є лише три статуси, але згодом з'являються нові. Якщо реалізувати логіку через switch, кожного разу доведеться доповнювати сам компонент."
        >
          <CodeBlock
            filename="OrderStatus.tsx — before OCP"
            code={ocpExamples.component}
          />

          <div className="mt-6 rounded-xl border border-red-400/15 bg-red-400/[0.04] p-5">
            <p className="mb-2 text-sm font-medium text-red-300">THE PROBLEM</p>
            <p className="text-sm leading-7 text-white/60">
              Щоразу, коли додається новий статус, потрібно змінювати тип
              OrderStatus і доповнювати switch у компоненті. Зі збільшенням
              кількості статусів він поступово обростатиме новими умовами.
            </p>
          </div>
        </PrincipleSection>

        {/* 02 — The Solution */}
        <PrincipleSection
          number="02"
          label="THE SOLUTION"
          title="Separate configuration from component logic"
          description="Щоб застосувати OCP, я можу винести повідомлення для кожного статусу в окремий об'єкт, а компонент залишити відповідальним лише за їх відображення. Таким чином, перелік повідомлень і логіка компонента будуть відокремлені один від одного."
        >
          <CodeBlock
            filename="orderStatusMessages.ts"
            code={ocpExamples.messages}
            lang="typescript"
          />

          <CodeBlock
            filename="OrderStatus.tsx"
            code={ocpExamples.goodComponent}
          />

          <div className="mt-6 rounded-xl border border-green-400/15 bg-green-400/[0.04] p-5">
            <p className="mb-2 text-sm font-medium text-green-300">
              THE RESULT
            </p>
            <p className="text-sm leading-7 text-white/60">
              Компонент більше не містить умов для кожного окремого статусу. Він
              отримує потрібне значення з об'єкта та відображає відповідне
              повідомлення.
            </p>
          </div>
        </PrincipleSection>

        {/* 03 — Adding New Functionality */}
        <PrincipleSection
          number="03"
          label="ADDING NEW FUNCTIONALITY"
          title="Extend without modifying"
          description="Тепер уявімо, що бізнес-логіка змінюється і з'являється новий статус refunded. Щоб додати його, мені достатньо розширити тип OrderStatus і додати нове повідомлення в об'єкт. Сам компонент при цьому змінювати не потрібно."
        >
          <CodeBlock
            filename="orderStatusMessages.ts — extended"
            code={ocpExamples.extendedMessages}
            lang="typescript"
          />

          <p className="mt-6 leading-8 text-white/60">
            Це і є основна ідея OCP: нова функціональність додається через
            розширення існуючої структури, а не через постійне втручання в
            логіку, яка вже працює.
          </p>
        </PrincipleSection>

        {/* 04 — My Takeaway */}
        <PrincipleSection
          number="04"
          label="MY TAKEAWAY"
          title="Think about future extensions"
        >
          <p className="max-w-3xl leading-8 text-white/65">
            Для мене OCP — це вміння організувати код так, щоб додавання нової
            функціональності не змушувало щоразу змінювати логіку, яка вже
            працює.
          </p>

          <p className="mt-4 max-w-3xl leading-8 text-white/65">
            Водночас цей принцип не означає, що код ніколи не потрібно
            змінювати. Його суть у тому, щоб продумувати структуру так, аби
            майбутні зміни можна було реалізовувати простіше, без зайвого
            переписування вже перевіреної логіки.
          </p>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-sm font-medium text-[#e879d5]">
              OPEN FOR EXTENSION. CLOSED FOR MODIFICATION.
            </p>
          </div>
        </PrincipleSection>
      </div>

      {/* Navigation Footer (як на сторінці SRP) */}
      <footer className="mt-16 flex items-center justify-between border-t border-white/10 pt-8">
        <Link
          href="/solid/single-responsibility"
          className="text-sm text-zinc-500 transition hover:text-white"
        >
          ← Prev: SRP
        </Link>

        <Link
          href="/solid/liskov-substitution"
          className="text-sm text-zinc-300 transition hover:text-[#e879d5]"
        >
          Next: LSP →
        </Link>
      </footer>
    </main>
  );
}
