import { codeToHtml, type ThemeRegistration } from "shiki";

const principledTheme: ThemeRegistration = {
  name: "principled-custom",
  type: "dark",
  colors: {
    "editor.background": "#11161b",
    "editor.foreground": "#e8ebf0",
  },
  tokenColors: [
    {
      // const, export, default, function, return, import, if
      scope: ["keyword", "storage.type", "storage.modifier"],
      settings: { foreground: "#b69aff" },
    },
    {
      // змінні, параметри, назви функцій і типів
      scope: [
        "variable",
        "entity.name.function",
        "entity.name.type",
        "support.type",
      ],
      settings: { foreground: "#f4d58d" },
    },
    {
      // рядки та шаблонні літерали (`simple`, "text")
      scope: ["string", "string.template"],
      settings: { foreground: "#61e6d5" },
    },
    {
      // дужки, коми, крапки з комою, оператори (=, =>)
      scope: ["punctuation", "keyword.operator", "meta.brace"],
      settings: { foreground: "#a1a1aa" },
    },
    {
      // числа та булеві значення (true, false, 8)
      scope: ["constant.numeric", "constant.language"],
      settings: { foreground: "#e98add" },
    },
    {
      // коментарі
      scope: ["comment"],
      settings: { foreground: "#53616d", fontStyle: "italic" },
    },
  ],
};

interface CodeBlockProps {
  code: string;
  filename: string;
  lang?: "tsx" | "typescript" | "javascript";
  branch?: string;
  status?: string;
}

export async function CodeBlock({
  code,
  filename,
  lang = "tsx",
  branch = "main",
  status = "synced",
}: CodeBlockProps) {
  "use cache";

  const trimmedCode = code.trim();
  const lines = trimmedCode.split("\n");
  const lineCount = lines.length;
  const lastCol = lines[lineCount - 1]?.length ?? 0;

  const html = await codeToHtml(trimmedCode, {
    lang,
    theme: principledTheme,
  });

  return (
    <div className="mt-6 overflow-hidden rounded-[14px] border border-[#303640] bg-[#11161b] shadow-[0_20px_80px_rgba(0,0,0,0.35)]">
      {/* Editor header */}
      <div className="flex h-14 items-center justify-between border-b border-[#292f37] px-5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#e77979]" />
          <span className="h-2 w-2 rounded-full bg-[#e3bd65]" />
          <span className="h-2 w-2 rounded-full bg-[#63b99c]" />

          <span className="ml-2 text-xs text-[#727e89]">{filename}</span>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#727e89]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#61e6d5]" />
          {status}
        </div>
      </div>

      {/* Code */}
      <div
        className="shiki-code overflow-x-auto px-5 py-7 font-mono text-[13px] sm:text-sm [&_pre]:!bg-transparent [&_pre]:!p-0"
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {/* Editor footer */}
      <div className="flex h-10.5 items-center gap-5 border-t border-[#292f37] px-5 text-[10px] text-[#727e89]">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#61e6d5]" />
          {branch}
        </div>

        <span>
          {lang === "tsx" || lang === "typescript" ? "TypeScript" : lang}
        </span>
        <span>
          Ln {lineCount}, Col {lastCol}
        </span>
      </div>
    </div>
  );
}
