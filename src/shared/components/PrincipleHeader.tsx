type HeaderAccent = "teal" | "purple";

interface PrincipleHeaderProps {
    badgeText: string;
    title: string;
    subtitle: string;
    description: string;
    currentNumber: string;
    totalNumber?: string;
    variant?: HeaderAccent;
}

const badgeStyles: Record<
    HeaderAccent,
    { wrapper: string; dot: string }
> = {
    teal: {
        wrapper: "border-[#245b56] bg-[#10201f] text-[#55e5d5]",
        dot: "bg-[#55e5d5] shadow-[0_0_10px_#55e5d5]",
    },
    purple: {
        wrapper: "border-[#49336f] bg-[#171222] text-[#b795ff]",
        dot: "bg-[#b795ff] shadow-[0_0_10px_#b795ff]",
    },
};

export function PrincipleHeader({
                                    badgeText,
                                    title,
                                    subtitle,
                                    description,
                                    currentNumber,
                                    totalNumber = "04",
                                    variant = "teal",
                                }: PrincipleHeaderProps) {
    const styles = badgeStyles[variant];

    return (
        <header>
            <div
                className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-[11px] font-semibold tracking-[2px] ${styles.wrapper}`}
            >
                <span className={`size-1.5 rounded-full ${styles.dot}`} />
                {badgeText}
            </div>

            <div className="mt-8 flex items-end justify-between gap-6">
                <div>
                    <h1 className="text-6xl font-light tracking-[-4px] sm:text-7xl lg:text-[80px]">
                        {title}
                    </h1>

                    <h2 className="mt-5 text-xl font-medium text-white sm:text-2xl">
                        {subtitle}
                    </h2>

                    <p className="mt-3 text-sm text-[#929ba9] sm:text-base">
                        {description}
                    </p>
                </div>

                <div className="hidden items-baseline gap-1 text-[#647184] sm:flex">
                    <span className="text-4xl font-semibold">{currentNumber}</span>
                    <span className="text-sm">/{totalNumber}</span>
                </div>
            </div>
        </header>
    );
}