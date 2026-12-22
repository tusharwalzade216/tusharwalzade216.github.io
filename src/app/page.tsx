import { portfolioData } from "@/data/portfolio";
import { PortfolioClient } from "@/components/PortfolioClient";

export default function HomePage() {
  return <PortfolioClient data={portfolioData} />;
}
