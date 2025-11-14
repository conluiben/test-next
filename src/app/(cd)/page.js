import CallToAction from "@/components/pages/home/CallToAction";
import CompanyNews from "@/components/pages/home/CompanyNews";
import Hero from "@/components/pages/home/Hero";
import Insights from "@/components/pages/home/Insights";
import JoinPanel from "@/components/pages/home/JoinPanel";
import News from "@/components/pages/home/News";
import Partners from "@/components/pages/home/Partners";
import Services from "@/components/pages/home/Services";

export default function Home() {
  return (
    <div>
      <Hero />
      <Insights />
      <Services />
      <JoinPanel />
      <CompanyNews />
      <News />
      <Partners />
      <CallToAction />
    </div>
  );
}
