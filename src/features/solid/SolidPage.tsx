import Link from "next/link";
import { ArrowRight } from "lucide-react";

const principles = [
  {
    letter: "S",
    name: "Single Responsibility Principle",
    description: "Одна чітка причина для змін.",
    slug: "single-responsibility",
  },
  {
    letter: "O",
    name: "Open/Closed Principle",
    description: "Розширюйте поведінку, не переписуючи код.",
    slug: "open-closed",
  },
  {
    letter: "L",
    name: "Liskov Substitution Principle",
    description: "Підтипи мають зберігати гарантії базового типу.",
    slug: "liskov-substitution",
  },
  {
    letter: "I",
    name: "Interface Segregation Principle",
    description: "Надавайте перевагу вузьким інтерфейсам замість великих.",
    slug: "interface-segregation",
  },
  {
    letter: "D",
    name: "Dependency Inversion Principle",
    description: "Залежте від абстракцій, а не від деталей.",
    slug: "dependency-inversion",
  },
];

export function SolidPage() {
  return (
    <main className="min-h-screen border-x border-[#252b32] bg-[#080a0c] text-[#e8ebf0]">
      <article className="mx-auto w-full max-w-[1200px] px-8 py-10 lg:px-14">
        {/* Header */}
        <header>
          <div className="inline-flex items-center gap-2 rounded-md border border-[#49336f] bg-[#171222] px-3 py-2 text-[11px] font-semibold tracking-[2px] text-[#e98add]">
            <span className="size-1.5 rounded-full bg-[#e98add] shadow-[0_0_10px_#e98add]" />
            A FIVE-PART MINI-COURSE
          </div>

          <h1 className="mt-10 text-6xl font-light tracking-[-4px] sm:text-7xl lg:text-[80px]">
            SOLID <span className="text-[#e98add]">Principles</span>
          </h1>

          <p className="mt-8 text-lg text-[#c3cbd6] sm:text-2xl">
            Five practical guidelines for writing flexible, maintainable and
            scalable software.
          </p>
        </header>

        {/* Why SOLID */}
        <section className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <p className="text-xs font-medium tracking-[2px] text-[#71849a]">
              ГОЛОВНА ІДЕЯ
            </p>

            <h2 className="mt-6 text-2xl font-medium tracking-tight text-white sm:text-3xl">
              Навіщо потрібен SOLID?
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-7 text-[#929ba9] sm:text-base">
              <p>
                Коли я почала більше цікавитися якістю коду, то познайомилася з
                принципами SOLID. Це п&apos;ять принципів
                об&apos;єктно-орієнтованого програмування, які Роберт Мартін
                (Uncle Bob) представив у 1995 році. Їхня основна мета — зробити
                код більш зрозумілим, гнучким і простим у підтримці, зменшуючи
                залежності між його частинами.
              </p>

              <p>
                Якщо код має занадто багато взаємозалежностей, його стає складно
                змінювати та розширювати. Це може призвести до так званого
                спагеті-коду, якому властиві жорсткість, коли зміни вимагають
                додаткових правок, крихкість, коли одна зміна може порушити
                роботу інших частин, та нерухомість, коли код складно повторно
                використати в іншому контексті.
              </p>

              <p>
                Саме SOLID допомагає уникати таких проблем і створювати код, з
                яким простіше працювати надалі.
              </p>
            </div>
          </div>

          <aside className="h-fit rounded-xl border border-[#343b43] bg-[#12171b] p-5 lg:mt-[-10px]">
            <p className="text-xs font-medium tracking-[2px] text-[#71849a]">
              SOLID
            </p>

            <p className="mt-4 text-sm leading-7 text-[#a0a9b6]">
              П’ять принципів, які допомагають зменшити залежності між частинами
              коду та зробити його простішим для підтримки й розширення.
            </p>
          </aside>
        </section>

        {/* Principle cards */}
        <section
          aria-label="SOLID principles"
          className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {principles.map((principle, index) => (
            <article
              key={principle.letter}
              className={`group flex min-h-[300px] flex-col rounded-xl border bg-[#12171b] p-6 transition duration-200 hover:-translate-y-1 hover:border-[#70476f] ${
                index === 0 ? "border-[#49336f]" : "border-[#292f37]"
              }`}
            >
              <span className="text-5xl font-semibold leading-none text-[#e98add]">
                {principle.letter}
              </span>

              <h2 className="mt-7 text-lg font-medium leading-6 text-white">
                {principle.name}
              </h2>

              <p className="mt-3 text-sm leading-5 text-[#929ba9]">
                {principle.description}
              </p>

              <div className="mt-auto pt-5">
                <div className="mb-5 border-t border-[#252b32]" />

                <Link
                  href={`/solid/${principle.slug}`}
                  className="inline-flex items-center gap-2 text-sm text-[#e8ebf0] transition group-hover:text-[#e98add]"
                >
                  Learn more
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </article>
          ))}
        </section>

        <div className="mt-16 border-t border-[#252b32]" />
      </article>
    </main>
  );
}
