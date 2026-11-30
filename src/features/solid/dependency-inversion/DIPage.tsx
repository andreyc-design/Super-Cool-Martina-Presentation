import { CodeBlock } from "@/shared/components/CodeBlock";
import { dipExamples } from "@/features/solid/dependency-inversion/dipExamples";
import {PrincipleSection} from "@/shared/PrincipleSection";
import {PrincipleNavigation} from "@/shared/components/PrincipleNavigation";


export default function DependencyInversionContent() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
      {/* Header */}
      <header className="mb-16">
        <p className="mb-5 text-sm font-medium tracking-[0.25em] text-[#e879d5]">
          SOLID PRINCIPLES / 05
        </p>

        <h1 className="mb-6 text-4xl font-semibold tracking-tight text-white md:text-6xl">
          D — Dependency Inversion Principle
        </h1>

        <p className="max-w-3xl text-lg leading-8 text-white/55">
          Модулі високого рівня не повинні залежати від модулів низького рівня.
          Обидва мають залежати від абстракцій.
        </p>

        <div className="mt-8 max-w-3xl space-y-4 text-base leading-8 text-white/70">
          <p>
            П&apos;ятий і останній принцип SOLID — це Dependency Inversion
            Principle, або принцип інверсії залежностей. Його основна ідея
            полягає в тому, що високорівневі модулі не повинні залежати від
            низькорівневих. Натомість обидва повинні залежати від абстракцій.
          </p>

          <p>
            Щоб краще зрозуміти цей принцип, спочатку потрібно розібратися, що
            таке високорівневі та низькорівневі модулі.
          </p>

          <p>
            Уявімо, що ми розробляємо інтернет-магазин, у якому є
            функціональність авторизації. Вона відповідає за те, щоб користувач
            міг увійти у свій акаунт. Для цього потрібно перевірити, чи існує
            користувач, чи правильний пароль і чи не заблокований акаунт.
          </p>

          <p>
            Усі ці правила є частиною бізнес-логіки авторизації, тому такий
            модуль можна назвати високорівневим. А база даних або конкретний
            механізм отримання даних користувача є низькорівневими компонентами,
            оскільки відповідають за технічні деталі реалізації.
          </p>

          <p>
            Якщо високорівнева логіка напряму залежить від конкретних технічних
            компонентів, зміни в них можуть змусити нас змінювати й саму
            бізнес-логіку. Саме такої залежності ми й намагаємося уникнути.
          </p>
        </div>
      </header>

      <div className="space-y-8">
        {/* 01 — Understanding Dependencies */}
        <PrincipleSection number="01" label="UNDERSTANDING DEPENDENCIES">
          <h2 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
            Модулі високого та низького рівня
          </h2>

          <p className="mb-7 max-w-3xl leading-8 text-white/60">
            У нашому прикладі високорівневим модулем буде AuthService, оскільки
            він містить правила авторизації: перевіряє існування користувача,
            статус акаунта та правильність пароля.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <p className="mb-3 text-sm font-medium text-[#e879d5]">
                HIGH-LEVEL MODULE
              </p>

              <h3 className="mb-3 text-lg font-semibold text-white">
                AuthService
              </h3>

              <p className="text-sm leading-7 text-white/60">
                Містить бізнес-логіку та визначає правила, за якими відбувається
                авторизація користувача.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <p className="mb-3 text-sm font-medium text-[#e879d5]">
                LOW-LEVEL MODULE
              </p>

              <h3 className="mb-3 text-lg font-semibold text-white">
                DatabaseUserRepository
              </h3>

              <p className="text-sm leading-7 text-white/60">
                Відповідає за конкретний спосіб отримання даних користувача з
                бази даних.
              </p>
            </div>
          </div>

          <p className="mt-7 max-w-3xl leading-8 text-white/60">
            Наприклад, у майбутньому я можу захотіти змінити базу даних або
            перейти на інший спосіб отримання користувачів. При цьому самі
            правила авторизації можуть залишитися незмінними.
          </p>

          <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-5">
            <p className="mb-2 text-sm font-medium text-white/80">
              Головна ідея
            </p>

            <p className="text-sm leading-7 text-white/60">
              Бізнес-логіка повинна бути незалежною від конкретних технічних
              рішень, які використовуються для її роботи.
            </p>
          </div>
        </PrincipleSection>

        {/* 02 — The Problem */}
        <PrincipleSection number="02" label="THE PROBLEM">
          <h2 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
            Коли бізнес-логіка залежить від деталей реалізації
          </h2>

          <p className="mb-7 max-w-3xl leading-8 text-white/60">
            Спочатку я можу реалізувати авторизацію таким чином: створити клас
            DatabaseUserRepository, який працюватиме з базою даних, а всередині
            AuthService самостійно створити його екземпляр.
          </p>

          <CodeBlock
            code={dipExamples.component}
            lang="typescript"
            filename={""}
          />

          <p className="mt-7 max-w-3xl leading-8 text-white/60">
            У цьому випадку AuthService сам створює об&apos;єкт
            DatabaseUserRepository. Тобто високорівнева логіка авторизації
            напряму прив&apos;язана до конкретної реалізації, яка працює з базою
            даних.
          </p>

          <p className="mt-4 max-w-3xl leading-8 text-white/60">
            Якщо я захочу змінити спосіб отримання даних, наприклад, перейти на
            іншу базу даних, мені доведеться змінювати й сам AuthService.
          </p>

          <div className="mt-6 rounded-xl border border-red-400/15 bg-red-400/[0.04] p-5">
            <p className="mb-2 text-sm font-medium text-red-300">Problem</p>

            <p className="text-sm leading-7 text-white/60">
              AuthService залежить від конкретного класу, а не від абстракції.
              Через це зміна технічної реалізації може впливати на
              бізнес-логіку, яку хотілося б залишити незалежною.
            </p>
          </div>
        </PrincipleSection>

        {/* 03 — The Solution */}
        <PrincipleSection number="03" label="THE SOLUTION">
          <h2 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
            Залежте від абстракцій, а не від реалізацій.
          </h2>

          <p className="mb-7 max-w-3xl leading-8 text-white/60">
            Щоб уникнути такої залежності, я можу використати абстракцію. Для
            цього спочатку визначу інтерфейс UserRepository, який описуватиме,
            що саме потрібно моїй логіці авторизації для роботи, але не
            визначатиме, як це реалізовано.
          </p>

          <p className="mb-3 text-sm font-medium text-white/80">
            Визначте абстракцію
          </p>

          <CodeBlock
            code={dipExamples.abstraction}
            lang="typescript"
            filename={""}
          />

          <p className="mt-7 max-w-3xl leading-8 text-white/60">
            Цей інтерфейс описує, що ми повинні мати можливість знайти
            користувача за email і отримати його дані або null, якщо такого
            користувача не існує. При цьому він не визначає, де саме
            зберігаються дані та як відбувається пошук.
          </p>

          <p className="my-7 max-w-3xl leading-8 text-white/60">
            Тепер я можу реалізувати саму бізнес-логіку авторизації. Зверни
            увагу: AuthService отримує UserRepository через конструктор і працює
            з ним через визначений контракт.
          </p>

          <p className="mb-3 text-sm font-medium text-white/80">
            High-level module
          </p>

          <CodeBlock
            code={dipExamples.authService}
            lang="typescript"
            filename={""}
          />

          <div className="mt-6 rounded-xl border border-green-400/15 bg-green-400/[0.04] p-5">
            <p className="mb-2 text-sm font-medium text-green-300">
              THE RESULT
            </p>

            <p className="text-sm leading-7 text-white/60">
              AuthService більше не знає, де зберігаються користувачі та як саме
              відбувається їх пошук. Він залежить лише від інтерфейсу
              UserRepository і використовує його метод findByEmail().
            </p>
          </div>
        </PrincipleSection>

        {/* 04 — Dependency Injection */}
        <PrincipleSection number="04" label="DEPENDENCY INJECTION">
          <h2 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
            Передавайте залежності, а не створюйте їх
          </h2>

          <p className="mb-7 max-w-3xl leading-8 text-white/60">
            Тепер потрібно створити конкретну реалізацію інтерфейсу
            UserRepository. Наприклад, я можу використати базу даних і
            реалізувати пошук користувача в окремому класі.
          </p>

          <p className="mb-3 text-sm font-medium text-white/80">
            Low-level module
          </p>

          <CodeBlock
            code={dipExamples.repository}
            lang="typescript"
            filename={""}
          />

          <p className="mt-7 max-w-3xl leading-8 text-white/60">
            Цей клас є низькорівневим модулем, оскільки відповідає за конкретний
            спосіб отримання даних. Він знає, як працювати з базою даних, але не
            визначає правила авторизації.
          </p>

          <p className="my-7 max-w-3xl leading-8 text-white/60">
            Тепер я можу створити об&apos;єкт AuthService і передати йому
            необхідну реалізацію через конструктор. Такий підхід називається
            Dependency Injection — впровадження залежностей.
          </p>

          <p className="mb-3 text-sm font-medium text-white/80">
            Впровадьте залежність
          </p>

          <CodeBlock
            code={dipExamples.injection}
            lang="typescript"
            filename={""}
          />

          <p className="mt-7 max-w-3xl leading-8 text-white/60">
            Якщо в майбутньому я захочу змінити базу даних або спосіб отримання
            користувачів, достатньо буде створити іншу реалізацію
            UserRepository. Наприклад, це може бути клас, який отримує дані
            через зовнішній API.
          </p>

          <p className="mb-3 mt-7 text-sm font-medium text-white/80">
            Інша реалізація
          </p>

          <CodeBlock
            code={dipExamples.alternative}
            lang="typescript"
            filename={""}
          />

          <div className="mt-6 rounded-xl border border-green-400/15 bg-green-400/[0.04] p-5">
            <p className="mb-2 text-sm font-medium text-green-300">
              THE RESULT
            </p>

            <p className="text-sm leading-7 text-white/60">
              AuthService можна використовувати з різними реалізаціями
              UserRepository, не змінюючи його внутрішню логіку. Головне, щоб
              нова реалізація відповідала тому самому інтерфейсу.
            </p>
          </div>
        </PrincipleSection>

        {/* 05 — My Takeaway */}
        <PrincipleSection number="05" label="MY TAKEAWAY">
          <h2 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
            Зберігайте незалежність бізнес-логіки
          </h2>

          <p className="max-w-3xl leading-8 text-white/65">
            Для мене принцип DIP полягає в тому, щоб відокремлювати основну
            логіку програми від конкретних технічних деталей. Високорівневі
            модулі не повинні знати, як саме працюють низькорівневі компоненти.
            Натомість вони повинні взаємодіяти через спільні абстракції.
          </p>

          <p className="mt-4 max-w-3xl leading-8 text-white/65">
            Це дозволяє змінювати окремі реалізації, не переписуючи
            бізнес-логіку, робить код більш гнучким і спрощує його підтримку та
            тестування.
          </p>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-sm font-medium text-[#e879d5]">
              ЗАЛЕЖТЕ ВІД АБСТРАКЦІЙ, А НЕ ВІД РЕАЛІЗАЦІЙ
            </p>
          </div>
        </PrincipleSection>
        <PrincipleNavigation
            prev={{ label: "Interfaced Segregation", href: "/solid/interface-segregation" }}
        />
      </div>
    </main>
  );
}
