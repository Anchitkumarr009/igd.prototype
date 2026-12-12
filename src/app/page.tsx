import { CommandPlatform } from "@/components/CommandPlatform";
import { Engage } from "@/components/Engage";
import { Footer } from "@/components/Footer";
import { GridChain } from "@/components/GridChain";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { KeyProducts } from "@/components/KeyProducts";
import { SectionNavigator } from "@/components/SectionNavigator";
import { OperationSindoor } from "@/components/OperationSindoor";
import { ProvenPerformance } from "@/components/ProvenPerformance";
import { UseCases } from "@/components/UseCases";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0f1729]">
      <a
        href="#products"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded"
      >
        Skip to content
      </a>
      <Header />
      <main className="flex-1 pt-16">
        <Hero />
        <GridChain />
        <KeyProducts />
        <CommandPlatform />
        <UseCases />
        <OperationSindoor />
        <ProvenPerformance />
        <Engage />
      </main>
      <Footer />
      <SectionNavigator />
    </div>
  );
}
