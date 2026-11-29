import Link from "next/link";
import { CodeBlock } from "@/shared/components/CodeBlock";
import { PrincipleSection } from "@/shared/PrincipleSection";
import { srpExamples } from "@/features/solid/single-responsibility/src.examples";

export default function SRPPage() {
  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100">
      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10 lg:px-14 lg:py-20">
        {/* HEADER */}
        <header className="mb-20">
          <h1 className="max-w-5xl text-5xl font-medium leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-[76px]">
            <span className="text-[#e879d5]">S</span>
            <span className="text-zinc-500"> — </span>
            Single Responsibility Principle
          </h1>

          <p className="mt-6 text-xl font-medium text-zinc-200 sm:text-2xl">
            A module should have one clear responsibility.
          </p>

          <p className="mt-6 max-w-3xl text-sm leading-7 text-zinc-400 sm:text-base">
            Кожна частина коду повинна бути зосереджена на одній задачі.
            Відповідальність — це причина, через яку код може потребувати змін,
            а не просто кількість методів чи функцій.
          </p>
        </header>

        {/* 01 — THE PROBLEM */}
        <PrincipleSection
          number="01"
          label="THE PROBLEM"
          title="Коли один компонент відповідає за забагато речей"
          description="Наприклад, у React я можу створити компонент UserProfile, який одночасно отримує дані користувача з API, обробляє їх, відповідає за редагування та збереження інформації, а також відображає її на сторінці. У такому випадку компонент бере на себе забагато обов'язків."
        >
          <div className="rounded-lg border border-dashed border-[#b85b9f80] bg-[#e879d508] px-5 py-5">
            <p className="font-mono text-sm leading-7 text-[#e879d5]">
              UserProfile → API Requests + Data Handling + Editing + UI
            </p>
          </div>

          <p className="mt-6 text-sm leading-7 text-zinc-400">
            У такому компоненті зміни в роботі з API, логіці редагування або
            самому інтерфейсі можуть впливати на одну й ту саму частину коду. Це
            ускладнює його підтримку та подальший розвиток.
          </p>

          <CodeBlock
            filename="UserProfile.tsx — before SRP"
            code={srpExamples.badExample}
          />
        </PrincipleSection>

        {/* 02 — THE SOLUTION */}
        <PrincipleSection
          number="02"
          label="THE SOLUTION"
          title="Розділяємо логіку за відповідальностями"
          description="Я б розділила цю логіку, винісши роботу із запитами в окремий хук, а компонент залишила відповідальним за UI. Таким чином, кожна частина матиме чіткіше визначену роль."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-[#ffffff18] bg-[#ffffff05] p-5">
              <p className="mb-3 font-mono text-sm text-[#e879d5]">
                useUser.ts
              </p>
              <p className="text-sm leading-7 text-zinc-400">
                Отримання та оновлення даних користувача через API.
              </p>
            </div>

            <div className="rounded-lg border border-[#ffffff18] bg-[#ffffff05] p-5">
              <p className="mb-3 font-mono text-sm text-[#e879d5]">
                UserProfile.tsx
              </p>
              <p className="text-sm leading-7 text-zinc-400">
                Відображення інформації та взаємодія користувача з інтерфейсом.
              </p>
            </div>
          </div>

          <CodeBlock
            filename="useUser.ts — data logic"
            code={srpExamples.hook}
          />
          <CodeBlock
            filename="UserProfile.tsx — UI"
            code={srpExamples.component}
          />

          <div className="mt-6 rounded-lg border border-[#ffffff18] bg-[#ffffff05] p-5">
            <p className="mb-2 text-sm font-medium text-zinc-200">Результат</p>
            <p className="text-sm leading-7 text-zinc-400">
              Логіка роботи із запитами до API відокремлена від компонента, який
              відповідає за відображення. Це робить код більш структурованим, а
              його підтримку та подальші зміни — простішими.
            </p>
          </div>
        </PrincipleSection>

        {/* 03 — SRP AND DRY */}
        <PrincipleSection
          number="03"
          label="SRP & DRY"
          title="Не кожне повторення потрібно усувати"
          description="При цьому я не вважаю, що будь-яке схоже написання коду потрібно обов'язково об'єднувати, щоб дотримуватися принципу DRY (Don't Repeat Yourself)."
        >
          <p className="mb-6 text-sm leading-7 text-zinc-400 sm:text-base">
            Наприклад, у мене можуть бути дві окремі форми: одна для реєстрації
            користувача, а інша для зміни пароля. Обидві можуть містити поля
            введення та перевірку даних, але при цьому виконують різні задачі й
            мають різні правила валідації.
          </p>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-zinc-300">
                Форма реєстрації
              </p>
              <CodeBlock
                filename="registration.ts"
                code={srpExamples.registration}
                lang="typescript"
              />
            </div>

            <div>
              <p className="text-sm font-medium text-zinc-300">
                Форма зміни пароля
              </p>
              <CodeBlock
                filename="passwordChange.ts"
                code={srpExamples.passwordChange}
                lang="typescript"
              />
            </div>
          </div>

          <p className="mt-7 text-sm leading-7 text-zinc-400 sm:text-base">
            Хоча ці функції мають схожу частину логіки, вони відповідають за
            різні правила. Тому я не стала б об'єднувати їх лише заради того,
            щоб прибрати схожі рядки коду. У майбутньому ці правила можуть
            змінюватися незалежно одне від одного, і надмірне об'єднання лише
            ускладнить підтримку.
          </p>
        </PrincipleSection>

        {/* 04 — TAKEAWAY */}
        <PrincipleSection
          number="04"
          label="MY TAKEAWAY"
          title="Зрозуміла структура важливіша за мінімальну кількість рядків"
          description="Для мене важливо розуміти, що DRY спрямований на усунення дублювання однієї й тієї самої логіки, а SRP — на правильне розмежування відповідальностей."
        >
          <div className="rounded-lg border border-[#e879d540] bg-[#e879d50a] p-5 sm:p-6">
            <p className="text-sm leading-7 text-zinc-300 sm:text-base">
              Тому я не намагаюся зробити код максимально коротким, а намагаюся
              зробити його зрозумілим, логічно структурованим і зручним для
              подальшої роботи.
            </p>
          </div>
        </PrincipleSection>

        {/* NAVIGATION */}
        <footer className="mt-16 flex items-center justify-between border-t border-[#ffffff18] pt-8">
          <Link
            href="/principles"
            className="text-sm text-zinc-500 transition hover:text-white"
          >
            ← Усі принципи
          </Link>

          <Link
            href="/solid/open-closed"
            className="text-sm text-zinc-300 transition hover:text-[#e879d5]"
          >
            Next: Open/Closed
          </Link>
        </footer>
      </div>
    </main>
  );
}
