import { PortfolioPage } from "@/components/portfolio-page";
import portfolioData from "@/data/portfolio.json";
import type { PortfolioData } from "@/types/portfolio";

export default function Home() {
  return <PortfolioPage data={portfolioData as PortfolioData} />;
}
