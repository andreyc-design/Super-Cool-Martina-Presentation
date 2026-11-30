import { CodeBlock } from "@/shared/components/CodeBlock";
import { ispExamples } from "@/features/solid/interface-segregation/ispExamples";
import { PrincipleSection } from "@/shared/PrincipleSection";
import { PrincipleNavigation } from "@/shared/components/PrincipleNavigation";
import { Footer } from "@/shared/components/PrincipleFooter";

export default function InterfaceSegregationContent() {
  return (
      <main className="min-h-screen bg-[#09090b] text-zinc-100">
        <article className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10 lg:px-14 lg:py-20">
          {/* Header */}
          <header className="mb-20">
            <p className="mb-5 text-sm font-medium tracking-[0.25em] text-[#e879d5]">
              SOLID PRINCIPLES / 04
            </p>

            <h1 className="max-w-5xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              <span className="text-[#e879d5]">I</span>
              <span className="text-zinc-500"> — </span>
              Interface Segregation Principle
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/60">
              Клієнти не повинні залежати від інтерфейсів, якими вони не
              користуються.
            </p>

            <div className="mt-8 max-w-3xl space-y-4 text-sm leading-7 text-zinc-400 sm:text-base">
              <p>
                Четвертий принцип SOLID — це Interface Segregation Principle, або
                принцип розділення інтерфейсів. Його суть полягає в тому, що
                клієнти не повинні залежати від інтерфейсів, якими вони не
                користуються.
              </p>

              <p>
                Я розумію цей принцип так: не варто створювати один великий
                інтерфейс, який об'єднує багато різних можливостей, якщо
                різним класам потрібні лише окремі з них. Натомість краще
                розділяти його на менші та конкретніші інтерфейси.
              </p>

              <p>
                Наприклад, якщо в системі є різні типи користувачів, не потрібно
                описувати всі їхні можливості в одному універсальному інтерфейсі.
                Звичайний користувач, модератор і адміністратор мають різні
                завдання, тому й набір необхідних їм методів відрізняється.
              </p>
            </div>
          </header>

          <div className="space-y-16">
            {/* 01 — ПРОБЛЕМА */}
            <PrincipleSection
                number="01"
                label="ПРОБЛЕМА"
                title="Коли один інтерфейс намагається охопити все"
            >
              <div className="mb-7 max-w-3xl space-y-4 text-sm leading-7 text-zinc-400 sm:text-base">
                <p>
                  Уявімо, що я розробляю систему, у якій є три типи користувачів:
                  звичайний користувач, модератор і адміністратор.
                </p>

                <p>
                  Кожен із них має власні можливості. Звичайний користувач може
                  переглядати контент і залишати коментарі. Модератор, окрім
                  цього, може видаляти коментарі. Адміністратор має ще більше
                  можливостей: він може керувати користувачами та налаштуваннями
                  системи.
                </p>

                <p>
                  Спочатку може здатися зручним створити один спільний інтерфейс{" "}
                  <code className="font-mono text-zinc-200">User</code>, який
                  міститиме всі ці методи.
                </p>
              </div>

              <p className="mb-3 text-sm font-medium text-white/80">
                Один великий інтерфейс
              </p>

              <CodeBlock
                  filename="user.bad.ts"
                  code={ispExamples.badInterface}
                  lang="typescript"
              />

              <div className="mt-7 max-w-3xl space-y-4 text-sm leading-7 text-zinc-400 sm:text-base">
                <p>
                  У цьому прикладі звичайний користувач змушений реалізовувати всі
                  методи інтерфейсу{" "}
                  <code className="font-mono text-zinc-200">User</code>, хоча
                  більшість із них йому не потрібна. Наприклад, він не може
                  керувати іншими користувачами або змінювати налаштування
                  системи.
                </p>

                <p>
                  Через це доводиться залишати непотрібні методи порожніми або
                  додавати помилки, якщо хтось спробує їх викликати.
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-red-400/15 bg-red-400/[0.04] p-5">
                <p className="mb-2 text-xs font-medium tracking-[1.5px] text-red-300">
                  У ЧОМУ ПРОБЛЕМА?
                </p>

                <p className="text-sm leading-7 text-zinc-400">
                  Проблема полягає в тому, що один великий інтерфейс об'єднує
                  можливості різних типів користувачів і змушує кожен клас
                  залежати від методів, які не відповідають його призначенню.
                </p>
              </div>
            </PrincipleSection>

            {/* 02 — РІШЕННЯ */}
            <PrincipleSection
                number="02"
                label="РІШЕННЯ"
                title="Розділяйте великі інтерфейси на менші"
            >
              <div className="mb-7 max-w-3xl space-y-4 text-sm leading-7 text-zinc-400 sm:text-base">
                <p>
                  Щоб дотримуватися ISP, я б розділила один великий інтерфейс на
                  декілька менших. Кожен із них описуватиме окрему можливість
                  системи.
                </p>

                <p>
                  Наприклад, замість одного інтерфейсу{" "}
                  <code className="font-mono text-zinc-200">User</code> можна
                  створити окремі інтерфейси для перегляду контенту, коментування,
                  модерації та адміністрування.
                </p>
              </div>

              <p className="mb-3 text-sm font-medium text-white/80">
                Визначайте вузькоспеціалізовані інтерфейси
              </p>

              <CodeBlock
                  filename="user-interfaces.ts"
                  code={ispExamples.interfaces}
                  lang="typescript"
              />

              <div className="mt-7 max-w-3xl space-y-4 text-sm leading-7 text-zinc-400 sm:text-base">
                <p>
                  Тепер кожен інтерфейс описує лише одну конкретну можливість.
                  Класи можуть реалізовувати декілька інтерфейсів одночасно, але
                  тільки ті, які їм дійсно потрібні.
                </p>

                <p>
                  Замість одного великого контракту ми отримали декілька менших і
                  незалежних контрактів. Це дозволяє не додавати класам зайві
                  вимоги.
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] p-5">
                <p className="mb-2 text-xs font-medium tracking-[1.5px] text-emerald-300">
                  РЕЗУЛЬТАТ
                </p>

                <p className="text-sm leading-7 text-zinc-400">
                  Кожен інтерфейс відповідає за окрему можливість. Тепер класи
                  можуть використовувати лише ті контракти, які відповідають їхнім
                  завданням.
                </p>
              </div>
            </PrincipleSection>

            {/* 03 — РЕАЛІЗАЦІЯ ІНТЕРФЕЙСІВ */}
            <PrincipleSection
                number="03"
                label="РЕАЛІЗАЦІЯ ІНТЕРФЕЙСІВ"
                title="Кожен клас реалізує лише те, що йому потрібно"
            >
              <div className="mb-7 max-w-3xl space-y-4 text-sm leading-7 text-zinc-400 sm:text-base">
                <p>
                  Тепер я можу реалізувати створені інтерфейси для кожного типу
                  користувача окремо.
                </p>

                <p>
                  Звичайний користувач матиме можливість переглядати контент і
                  залишати коментарі. Модератор отримає додаткову можливість
                  видаляти коментарі. Адміністратор зможе керувати користувачами
                  та налаштуваннями системи.
                </p>
              </div>

              <p className="mb-3 text-sm font-medium text-white/80">
                Реалізація інтерфейсів
              </p>

              <CodeBlock
                  filename="user-roles.ts"
                  code={ispExamples.implementations}
                  lang="typescript"
              />

              <p className="my-7 max-w-3xl text-sm leading-7 text-zinc-400 sm:text-base">
                Тепер кожен клас реалізує лише ті можливості, які відповідають
                його призначенню. Звичайному користувачу більше не потрібно мати
                методи для керування системою, а модератору — реалізовувати
                адміністративні функції.
              </p>

              <p className="mb-3 text-sm font-medium text-white/80">
                Використання реалізованих інтерфейсів
              </p>

              <CodeBlock
                  filename="usage.ts"
                  code={ispExamples.usage}
                  lang="typescript"
              />

              <p className="mt-7 max-w-3xl text-sm leading-7 text-zinc-400 sm:text-base">
                Кожен об'єкт використовує лише ті можливості, які йому
                доступні через реалізовані інтерфейси.
              </p>

              <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="mb-4 text-xs font-medium tracking-[1.5px] text-white/80">
                  ЩО ЗМІНИЛОСЯ?
                </p>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-lg border border-white/10 bg-white/[0.02] p-4">
                    <p className="font-mono text-sm font-medium text-[#e879d5]">
                      RegularUser
                    </p>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">
                      Реалізує лише{" "}
                      <code className="text-zinc-200">ContentViewer</code> та{" "}
                      <code className="text-zinc-200">Commenter</code>.
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-white/[0.02] p-4">
                    <p className="font-mono text-sm font-medium text-[#e879d5]">
                      Moderator
                    </p>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">
                      Додатково реалізує{" "}
                      <code className="text-zinc-200">CommentModerator</code>.
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-white/[0.02] p-4">
                    <p className="font-mono text-sm font-medium text-[#e879d5]">
                      Admin
                    </p>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">
                      Реалізує всі інтерфейси, необхідні для адміністрування
                      системи.
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-7 text-zinc-400">
                  У результаті кожен клас залежить лише від тих контрактів, які
                  йому потрібні. Якщо в майбутньому з'явиться новий тип
                  користувача, я зможу поєднати для нього необхідні інтерфейси, не
                  змінюючи вже створені.
                </p>
              </div>
            </PrincipleSection>

            {/* 04 — ISP VS LSP */}
            <PrincipleSection
                number="04"
                label="ISP VS LSP"
                title="Два принципи — різні проблеми"
            >
              <p className="mb-7 max-w-3xl text-sm leading-7 text-zinc-400 sm:text-base">
                На перший погляд, LSP та ISP можуть здаватися схожими, адже
                обидва стосуються взаємодії між типами та їхніми контрактами.
                Проте вони вирішують різні проблеми.
              </p>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
                  <p className="mb-2 text-sm font-medium text-[#e879d5]">LSP</p>

                  <h3 className="mb-3 text-lg font-semibold text-white">
                    Сумісність поведінки
                  </h3>

                  <p className="text-sm leading-7 text-zinc-400">
                    Чи можна замінити об'єкт базового типу об'єктом його
                    підтипу без порушення очікуваної поведінки програми?
                  </p>

                  <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-zinc-500">
                    Приклад: підтип не може виконати поведінку, яку гарантує
                    базовий тип.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
                  <p className="mb-2 text-sm font-medium text-[#e879d5]">ISP</p>

                  <h3 className="mb-3 text-lg font-semibold text-white">
                    Проєктування інтерфейсів
                  </h3>

                  <p className="text-sm leading-7 text-zinc-400">
                    Чи не змушує інтерфейс клас реалізовувати методи, які йому не
                    потрібні?
                  </p>

                  <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-zinc-500">
                    Приклад: звичайний користувач змушений реалізовувати методи
                    керування системою.
                  </p>
                </div>
              </div>

              <p className="mt-7 max-w-3xl text-sm leading-7 text-zinc-400 sm:text-base">
                Отже, LSP стосується правильності взаємозаміни типів, а ISP —
                того, наскільки добре спроєктовані інтерфейси та чи не містять
                вони зайвих вимог.
              </p>
            </PrincipleSection>

            {/* 05 — МІЙ ВИСНОВОК */}
            <PrincipleSection
                number="05"
                label="МІЙ ВИСНОВОК"
                title="Створюйте інтерфейси лише з необхідними можливостями"
            >
              <div className="max-w-3xl space-y-4 text-sm leading-7 text-zinc-400 sm:text-base">
                <p>
                  Для мене принцип ISP полягає в тому, щоб не намагатися
                  об'єднати всі можливості в один універсальний інтерфейс.
                  Краще створювати менші контракти, кожен із яких описує конкретну
                  поведінку.
                </p>

                <p>
                  Це особливо важливо, коли в системі є різні типи об'єктів
                  із різними можливостями. Такий підхід дозволяє уникати зайвих
                  залежностей, робить код зрозумілішим і спрощує його підтримку.
                </p>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-sm font-medium tracking-wide text-[#e879d5]">
                  ЗАЛЕЖТЕ ЛИШЕ ВІД ТОГО, ЩО ВАМ СПРАВДІ ПОТРІБНО.
                </p>
              </div>
            </PrincipleSection>
          </div>

          <PrincipleNavigation
              prev={{
                label: "Liskov Substitution",
                href: "/solid/liskov-substitution",
              }}
              next={{
                label: "Dependency Inversion",
                href: "/solid/dependency-inversion",
              }}
              allPrinciplesHref="/solid"
              allPrinciplesLabel="Усі принципи SOLID"
          />

          <Footer />
        </article>
      </main>
  );
}