export function Footer() {
    return (
        <footer className="mt-16 border-t border-[#252b32] py-10 sm:mt-20">
            <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <div className="relative flex size-10 items-center justify-center rounded-xl border border-[#536174] text-xl font-bold text-white">
                        P
                        <span className="absolute -bottom-2.5 size-1 rounded-full bg-[#55e5d5]" />
                    </div>

                    <div>
                        <p className="font-semibold text-[#929ba9]">principled</p>
                        <p className="mt-1 text-[10px] tracking-[2px] text-[#71849a]">
                            CLEAN CODE ACADEMY
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 text-xs text-[#71849a]">
                    <span>Створено для розробників, які цінують якість коду.</span>
                </div>
            </div>
        </footer>
    );
}