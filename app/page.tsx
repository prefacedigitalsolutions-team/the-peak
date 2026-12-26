import { Bricolage_Grotesque, Manrope } from "next/font/google";
import HBanner from "@/components/Home/H-bannar";
import HOffer from "@/components/Home/H-offer";
import HWork from "@/components/Home/H-work";
import HPartners from "@/components/Home/H-partners";
import HAbout from "@/components/Home/H-about";
import HFeatured from "@/components/Home/H-featured";
import HSpotlight from "@/components/Home/H-spotlight";


const head = Bricolage_Grotesque({ subsets: ["latin"], variable: "--head" });
const body = Manrope({ subsets: ["latin"] });

export default function Home() {
  return (
    <main className={`${head.variable} ${body.className}`}>
      <HBanner />
      <HOffer />
      <HWork />   
      <HPartners />   
      <HAbout />   
      <HFeatured />  
      <HSpotlight />    
    </main>
  );
}