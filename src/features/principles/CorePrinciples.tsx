import {principles} from "@/shared/constants/principles";

import PrincipleCard from "@/features/principles/core-principles/PrincipleCard";
import { Footer } from "@/shared/components/PrincipleFooter";


export default function CorePrinciples() {
  return (
    <section className="border-t border-[#242a31] bg-[#090a0d] px-6 py-8 sm:px-10 lg:px-12">
      <div className="mx-auto w-full max-w-[1200px]">
        {/* Section header */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-[34px] font-medium tracking-[-0.055em] text-[#f4f4f5] sm:text-[42px]">
              Core principles
            </h2>

            <p className="mt-4 text-[15px] text-[#8795a5]">
              The mental models that make complex software feel simple.
            </p>
          </div>
        </div>

        {/* Principle cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle) => (
            <PrincipleCard key={principle.title} {...principle} />
          ))}
        </div>
      </div>
      <Footer />
    </section>
  );
}
