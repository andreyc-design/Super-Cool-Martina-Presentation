import { CodeBlock } from "@/shared/components/CodeBlock";
import { lspExamples } from "@/features/solid/liskov-substitution/lsp.examples";
import {PrincipleSection} from "@/shared/PrincipleSection";
import {PrincipleNavigation} from "@/shared/components/PrincipleNavigation";


export default function LiskovSubstitution() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
      {/* Header */}
      <header className="mb-16">
        <p className="mb-5 text-sm font-medium tracking-[0.25em] text-[#e879d5]">
          SOLID PRINCIPLES / 03
        </p>

        <h1 className="mb-6 text-4xl font-semibold tracking-tight text-white md:text-6xl">
          L — Liskov Substitution Principle
        </h1>

        <p className="max-w-3xl text-lg leading-8 text-white/55">
          Об’єкти суперкласу мають бути взаємозамінними з об’єктами його підкласів без порушення роботи застосунку.
        </p>

        <div className="mt-8 max-w-3xl space-y-4 text-base leading-8 text-white/70">
          <p>
            Третій принцип SOLID — це Liskov Substitution Principle, або принцип
            підстановки Лісков, який запропонувала Барбара Лісков (Barbara
            Liskov) у 1987 році під час виступу «Data Abstraction and
            Hierarchy».
          </p>

          <p>
            Основна ідея цього принципу полягає в тому, що об&apos;єкт
            дочірнього типу повинен замінювати об&apos;єкт батьківського типу
            без порушення роботи програми. Тобто, якщо я створюю певний базовий
            клас або інтерфейс, то інші класи, які його наслідують або
            реалізують, повинні відповідати очікуваній поведінці.
          </p>

          <p>
            Недостатньо просто мати однакові методи — важливо, щоб вони
            працювали так, як від них очікується. Я розумію цей принцип як
            необхідність правильно визначати поведінку об&apos;єктів, щоб не
            виникало ситуацій, коли одна реалізація працює, а інша, хоча й має
            той самий тип, призводить до помилок.
          </p>
        </div>
      </header>

      <div className="space-y-8">
        {/* 01 — The Problem */}
        <PrincipleSection number="01" label="ПРОБЛЕМА">
          <h2 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
            When inheritance breaks expected behavior
          </h2>

          <p className="mb-7 max-w-3xl leading-8 text-white/60">
            Розглянемо простий приклад зі всесвіту Гаррі Поттера. Уявімо, що я
            створюю програму, у якій описую магічних істот. Для початку я
            визначаю базовий клас MagicalCreature із двома методами: рух та
            політ.
          </p>

          <CodeBlock
            code={lspExamples.component}
            lang="typescript"
            filename={""}
          />

          <p className="my-7 max-w-3xl leading-8 text-white/60">
            Тепер у мене є дві магічні істоти — сова та домашній ельф. Сова може
            літати, але домашній ельф не має такої здібності. Попри це, обидва
            класи успадковують метод fly() від базового класу.
          </p>

          <p className="mb-3 text-sm font-medium text-white/80">
            Що відбувається під час їх використання?
          </p>

          <CodeBlock code={lspExamples.usage} lang="typescript" filename={""} />

          <div className="mt-6 rounded-xl border border-red-400/15 bg-red-400/[0.04] p-5">
            <p className="mb-2 text-sm font-medium text-red-300">THE PROBLEM</p>

            <p className="text-sm leading-7 text-white/60">
              Функція makeCreatureFly очікує будь-яку магічну істоту, але не
              кожна з них може літати. Тому домашній ельф не може повноцінно
              замінити інший об&apos;єкт цього типу без виникнення помилки.
              Очікувана поведінка базового класу порушується.
            </p>
          </div>
        </PrincipleSection>

        {/* 02 — The Solution */}
        <PrincipleSection number="02" label="THE SOLUTION">
          <h2 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
            Відокремлюйте спільну поведінку від специфічних можливостей.
          </h2>

          <p className="mb-7 max-w-3xl leading-8 text-white/60">
            Щоб виправити цю проблему, я б не додавала політ до базового типу
            всіх магічних істот. Натомість я можу розділити спільну поведінку та
            окремі здібності через інтерфейси. Так кожна істота реалізовуватиме
            лише те, що їй дійсно властиво.
          </p>

          <p className="mb-3 text-sm font-medium text-white/80">
            Визначайте окремі контракти.
          </p>

          <CodeBlock
            code={lspExamples.interfaces}
            lang="typescript"
            filename={""}
          />

          <p className="my-7 max-w-3xl leading-8 text-white/60">
            Тепер MagicalCreature визначає лише спільну поведінку — рух, а
            FlyingCreature розширює цей контракт і додає можливість літати.
            Таким чином, не всі магічні істоти повинні мати метод fly().
          </p>

          <p className="mb-3 text-sm font-medium text-white/80">
            Реалізовуйте лише необхідну поведінку.
          </p>

          <CodeBlock
            code={lspExamples.goodComponent}
            lang="typescript"
            filename={""}
          />

          <div className="mt-6 rounded-xl border border-green-400/15 bg-green-400/[0.04] p-5">
            <p className="mb-2 text-sm font-medium text-green-300">
              РЕЗУЛЬТАТ
            </p>

            <p className="text-sm leading-7 text-white/60">
              Сова реалізує FlyingCreature, оскільки може літати, а домашній
              ельф реалізує лише MagicalCreature. Жоден із класів не змушений
              підтримувати поведінку, яка йому не властива.
            </p>
          </div>
        </PrincipleSection>

        {/* 03 — Using the Contracts */}
        <PrincipleSection number="03" label="ВИКОРИСТАННЯ КОНТРАКТІВ.">
          <h2 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
            Work with objects according to their capabilities
          </h2>

          <p className="mb-7 max-w-3xl leading-8 text-white/60">
            Тепер я можу створити окремі функції відповідно до можливостей
            магічних істот. Функція moveCreature прийматиме будь-яку істоту, яка
            відповідає контракту MagicalCreature, а makeCreatureFly — лише тих,
            які реалізують FlyingCreature.
          </p>

          <CodeBlock
            code={lspExamples.goodUsage}
            lang="typescript"
            filename={""}
          />

          <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-5">
            <p className="mb-3 text-sm font-medium text-white/80">
              ЩО ЗМІНИЛОСЯ?
            </p>

            <ul className="space-y-3 text-sm leading-7 text-white/60">
              <li>
                <span className="text-white/85">MagicalCreature</span> —
                спільний контракт для всіх магічних істот.
              </li>

              <li>
                <span className="text-white/85">FlyingCreature</span> — окремий
                контракт для тих, хто може літати.
              </li>

              <li>
                <span className="text-white/85">makeCreatureFly()</span> —
                приймає лише об&apos;єкти, які підтримують політ.
              </li>
            </ul>
          </div>

          <p className="mt-6 max-w-3xl leading-8 text-white/60">
            Тепер обидві істоти можуть використовуватися там, де очікується
            MagicalCreature, оскільки вони відповідають його контракту. А
            функція для польоту приймає лише тих істот, які дійсно можуть
            літати.
          </p>
        </PrincipleSection>

        {/* 04 — My Takeaway */}
        <PrincipleSection number="04" label="МІЙ ВИСНОВОК">
          <h2 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
            Тип має гарантувати очікувану поведінку.
          </h2>

          <p className="max-w-3xl leading-8 text-white/65">
            Для мене принцип LSP полягає в тому, щоб будь-яка реалізація певного
            типу могла замінити іншу без порушення роботи програми. Тобто, якщо
            об&apos;єкт відповідає певному контракту, то його поведінка повинна
            відповідати очікуванням, які цей контракт визначає.
          </p>

          <p className="mt-4 max-w-3xl leading-8 text-white/65">
            Це дозволяє використовувати різні реалізації однаково, не
            побоюючись, що заміна однієї на іншу призведе до непередбачуваних
            помилок.
          </p>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-sm font-medium text-[#e879d5]">
              Підтипи мають бути взаємозамінними без порушення очікуваної поведінки.
            </p>
          </div>
        </PrincipleSection>
        <PrincipleNavigation
            prev={{ label: "Open/Closed", href: "/solid/open-closed" }}
            next={{ label: "Interfaced Segregation", href: "/solid/interface-segregation" }}
        />
      </div>
    </main>
  );
}
