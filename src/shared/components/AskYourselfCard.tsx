import { BookOpen } from "lucide-react";

type AccentVariant = "teal" | "purple";

interface AskYourselfCardProps {
    question: string;
    title?: string;
    variant?: AccentVariant;
}

const variantStyles: Record<
    AccentVariant,
    {
        border: string;
        iconWrapper: string;
        text: string;
    }
> = {
    teal: {
        border: "border-[#343b43]",
        iconWrapper: "bg-[#19302e] text-[#55e5d5]",
        text: "text-[#55e5d5]",
    },
    purple: {
        border: "border-[#49336f]",
        iconWrapper: "bg-[#231936] text-[#b795ff]",
        text: "text-[#b795ff]",
    },
};

export function AskYourselfCard({
                                    question,
                                    title = "Запитай себе",
                                    variant = "teal",
                                }: AskYourselfCardProps) {
    const styles = variantStyles[variant];

    return (
        <aside
            className={`h-fit rounded-xl border ${styles.border} bg-[#12171b] p-5 lg:mt-[-10px]`}
        >
            <div className="flex items-center gap-3">
                <div
                    className={`flex size-9 items-center justify-center rounded-lg ${styles.iconWrapper}`}
                >
                    <BookOpen size={19} />
                </div>

                <h3 className="text-sm font-semibold text-white">{title}</h3>
            </div>

            <p className={`mt-4 pl-12 font-mono text-sm ${styles.text}`}>
                «{question}»
            </p>
        </aside>
    );
}