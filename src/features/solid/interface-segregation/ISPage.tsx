import { CodeBlock } from "@/shared/components/CodeBlock";
import { ispExamples } from "@/features/solid/interface-segregation/ispExamples";
import { PrincipleSection } from "@/shared/PrincipleSection";


export default function InterfaceSegregationContent() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
      {/* Header */}
      <header className="mb-16">
        <p className="mb-5 text-sm font-medium tracking-[0.25em] text-[#e879d5]">
          SOLID PRINCIPLES / 04
        </p>

        <h1 className="mb-6 text-4xl font-semibold tracking-tight text-white md:text-6xl">
          I — Interface Segregation Principle
        </h1>

        <p className="max-w-3xl text-lg leading-8 text-white/55">
          Clients should not be forced to depend on interfaces they do not use.
        </p>

        <div className="mt-8 max-w-3xl space-y-4 text-base leading-8 text-white/70">
          <p>
            Четвертий принцип SOLID — це Interface Segregation Principle, або
            принцип розділення інтерфейсів. Його суть полягає в тому, що не
            варто створювати один великий інтерфейс, який містить багато різних
            методів, і змушувати класи реалізовувати всі ці методи, навіть якщо
            частина з них їм не потрібна.
          </p>

          <p>
            Натомість краще створювати менші, більш конкретні інтерфейси, які
            описують окремі можливості. Я розумію цей принцип як необхідність не
            змушувати класи залежати від того, що їм не потрібно.
          </p>

          <p>
            Коли я визначаю певний інтерфейс, я повинна подумати, чи справді всі
            його методи потрібні тим класам, які будуть його реалізовувати. Якщо
            інтерфейс містить забагато різних можливостей, його краще розділити.
          </p>
        </div>
      </header>

      <div className="space-y-8">
        {/* 01 — The Problem */}
        <PrincipleSection number="01" label="THE PROBLEM"
                          title="Коли один інтерфейс намагається робити все"
        >




          <p className="mb-7 max-w-3xl leading-8 text-white/60">
            Розглянемо простий приклад зі всесвіту Гаррі Поттера. Уявімо, що я
            створюю програму, яка описує магічні предмети: чарівну паличку,
            мітлу та зілля. Кожен із них має свої можливості: паличка дозволяє
            виконувати заклинання, мітла — літати, а зілля — використовувати
            певний магічний ефект.
          </p>

          <p className="mb-3 text-sm font-medium text-white/80">
            One large interface
          </p>

          <CodeBlock
            code={ispExamples.component}
            lang="typescript"
            filename={""}
          />

          <p className="mt-7 max-w-3xl leading-8 text-white/60">
            У цьому випадку чарівна паличка та мітла змушені реалізовувати всі
            методи інтерфейсу MagicalItem, навіть якщо більшість із них їм не
            потрібна. Наприклад, мітла не повинна мати метод castSpell() або
            heal(), а чарівна паличка не повинна бути зобов&apos;язана
            реалізовувати політ.
          </p>

          <div className="mt-6 rounded-xl border border-red-400/15 bg-red-400/[0.04] p-5">
            <p className="mb-2 text-sm font-medium text-red-300">THE PROBLEM</p>

            <p className="text-sm leading-7 text-white/60">
              Проблема не в тому, що предмети не можуть виконати певну дію, а в
              тому, що сам інтерфейс змушує їх реалізовувати непотрібні методи.
              Це створює зайві залежності та робить код менш зрозумілим.
            </p>
          </div>
        </PrincipleSection>

        {/* 02 — The Solution */}
        <PrincipleSection number="02" label="THE SOLUTION">
          <h2 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
            Split large interfaces into smaller ones
          </h2>

          <p className="mb-7 max-w-3xl leading-8 text-white/60">
            Щоб дотримуватися ISP, я б розділила один великий інтерфейс на
            декілька менших. Кожен із них описуватиме конкретну можливість
            магічного предмета.
          </p>

          <p className="mb-3 text-sm font-medium text-white/80">
            Define specific interfaces
          </p>

          <CodeBlock
            code={ispExamples.interfaces}
            lang="typescript"
            filename={""}
          />

          <p className="mt-7 max-w-3xl leading-8 text-white/60">
            Тепер кожен інтерфейс відповідає лише за одну можливість:
            SpellCaster — за виконання заклинань, FlyingItem — за політ, а
            HealingItem — за лікувальну дію. Класи можуть реалізовувати лише ті
            інтерфейси, які відповідають їхньому призначенню.
          </p>

          <div className="mt-6 rounded-xl border border-green-400/15 bg-green-400/[0.04] p-5">
            <p className="mb-2 text-sm font-medium text-green-300">
              THE RESULT
            </p>

            <p className="text-sm leading-7 text-white/60">
              Замість одного великого інтерфейсу ми отримали декілька невеликих
              контрактів. Кожен із них описує конкретну поведінку та не містить
              зайвих вимог для своїх реалізацій.
            </p>
          </div>
        </PrincipleSection>


        <PrincipleSection number="03" label="IMPLEMENTING INTERFACES">
          <h2 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
            Each class implements only what it needs
          </h2>

          <p className="mb-7 max-w-3xl leading-8 text-white/60">
            Тепер я можу реалізувати ці інтерфейси лише в тих класах, яким
            відповідні можливості дійсно потрібні. Чарівна паличка
            використовуватиме SpellCaster, мітла — FlyingItem, а зілля —
            HealingItem.
          </p>

          <CodeBlock
            code={ispExamples.goodComponent}
            lang="typescript"
            filename={""}
          />

          <p className="my-7 max-w-3xl leading-8 text-white/60">
            Кожен клас має лише ті методи, які відповідають його призначенню.
            Якщо в майбутньому я захочу додати новий магічний предмет, мені не
            доведеться реалізовувати всі можливості інших предметів.
          </p>

          <p className="mb-3 text-sm font-medium text-white/80">
            Using the implemented interfaces
          </p>

          <CodeBlock code={ispExamples.usage} lang="typescript" filename={""} />

          <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-5">
            <p className="mb-3 text-sm font-medium text-white/80">
              WHAT CHANGED?
            </p>

            <ul className="space-y-3 text-sm leading-7 text-white/60">
              <li>
                <span className="text-white/85">Wand</span> — реалізує лише
                SpellCaster.
              </li>

              <li>
                <span className="text-white/85">Broom</span> — реалізує лише
                FlyingItem.
              </li>

              <li>
                <span className="text-white/85">Potion</span> — реалізує лише
                HealingItem.
              </li>
            </ul>
          </div>
        </PrincipleSection>

        {/* 04 — ISP vs LSP */}
        <PrincipleSection number="04" label="ISP vs LSP">
          <h2 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
            Two principles, different problems
          </h2>

          <p className="mb-7 max-w-3xl leading-8 text-white/60">
            На перший погляд, LSP та ISP справді схожі, адже обидва стосуються
            інтерфейсів, типів та їхньої поведінки. Але вони акцентують увагу на
            різних проблемах.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <p className="mb-3 text-sm font-medium text-[#e879d5]">LSP</p>

              <h3 className="mb-3 text-lg font-semibold text-white">
                Behavioral compatibility
              </h3>

              <p className="text-sm leading-7 text-white/60">
                Чи можна замінити один об&apos;єкт іншим без порушення
                очікуваної поведінки програми?
              </p>

              <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-white/45">
                Приклад: домашній ельф успадкував метод fly(), але не може його
                виконати.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <p className="mb-3 text-sm font-medium text-[#e879d5]">ISP</p>

              <h3 className="mb-3 text-lg font-semibold text-white">
                Interface design
              </h3>

              <p className="text-sm leading-7 text-white/60">
                Чи не змушує інтерфейс реалізовувати методи, які конкретному
                класу не потрібні?
              </p>

              <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-white/45">
                Приклад: чарівна паличка змушена реалізовувати методи польоту та
                лікування.
              </p>
            </div>
          </div>

          <p className="mt-7 max-w-3xl leading-8 text-white/60">
            У попередньому прикладі з совою та домашнім ельфом проблема LSP
            полягала в тому, що ми очікували від об&apos;єктів поведінки, яку
            вони не могли виконати, і це призводило до помилки. А в прикладі з
            магічними предметами проблема ISP полягає в тому, що один великий
            інтерфейс змушував класи реалізовувати непотрібні методи.
          </p>
        </PrincipleSection>

        {/* 05 — My Takeaway */}
        <PrincipleSection number="05" label="MY TAKEAWAY">
          <h2 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
            Keep interfaces focused and specific
          </h2>

          <p className="max-w-3xl leading-8 text-white/65">
            Для мене принцип ISP полягає в тому, щоб створювати інтерфейси, які
            містять лише ті можливості, що дійсно потрібні їхнім реалізаціям.
          </p>

          <p className="mt-4 max-w-3xl leading-8 text-white/65">
            Це дозволяє уникати зайвих залежностей, робить код зрозумілішим і
            спрощує його підтримку, оскільки кожен клас працює лише з тими
            вимогами, які йому необхідні.
          </p>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-sm font-medium text-[#e879d5]">
              DEPEND ONLY ON WHAT YOU ACTUALLY NEED.
            </p>
          </div>
        </PrincipleSection>
      </div>
    </main>
  );
}
