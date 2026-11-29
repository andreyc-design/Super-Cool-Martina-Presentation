import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface NavLinkItem {
    label: string;
    href: string;
}

interface PrincipleNavigationProps {
    prev?: NavLinkItem;
    next?: NavLinkItem;
    allPrinciplesHref?: string;
    allPrinciplesLabel?: string;
}

export function PrincipleNavigation({
                                        prev,
                                        next,
                                        allPrinciplesHref = "/principles",
                                        allPrinciplesLabel = "До всіх принципів",
                                    }: PrincipleNavigationProps) {
    return (
        <nav className="mt-16 grid grid-cols-1 items-center gap-6 sm:grid-cols-3">
            <div className="justify-self-start">
                {prev && (
                    <Link
                        href={prev.href}
                        className="group flex items-center gap-3 text-sm text-[#929ba9] transition hover:text-white"
                    >
                        <ArrowLeft
                            size={18}
                            className="transition group-hover:-translate-x-1"
                        />
                        <span>
              <span className="block text-xs text-[#647184]">
                Попередній принцип
              </span>
              <span className="font-medium text-white">{prev.label}</span>
            </span>
                    </Link>
                )}
            </div>

            <div className="justify-self-start sm:justify-self-center">
                <Link
                    href={allPrinciplesHref}
                    className="text-sm text-[#929ba9] transition hover:text-white"
                >
                    {allPrinciplesLabel}
                </Link>
            </div>

            <div className="justify-self-start sm:justify-self-end">
                {next && (
                    <Link
                        href={next.href}
                        className="group flex items-center justify-end gap-3 text-sm text-[#929ba9] transition hover:text-white"
                    >
            <span className="sm:text-right">
              <span className="block text-xs text-[#647184]">
                Наступний принцип
              </span>
              <span className="font-medium text-white">{next.label}</span>
            </span>
                        <ArrowRight
                            size={18}
                            className="transition group-hover:translate-x-1"
                        />
                    </Link>
                )}
            </div>
        </nav>
    );
}