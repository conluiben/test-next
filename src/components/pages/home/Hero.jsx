import Button from "@/components/ui/Button";
import Section from "@/components/container/Section";
import bannerBg from "@/assets/banners/banner1-bg.jpg";

export default function Hero() {
  return (
    <Section
      isFullHeight
      classNameOuter="w-full bg-no-repeat bg-cover bg-center relative"
      classNameInner="text-center lg:text-left text-white"
      backgroundImg={bannerBg}
    >
      <div className="w-full lg:w-2/3 2xl:w-1/2 z-2 relative">
        <h1 className="text-5xl font-semibold mb-2 2xl:text-[7vh]">
          Growth Partnerships
        </h1>
        <p className="text-lg/5 mb-8 2xl:text-[2.5vh] 2xl:leading-12 2xl:mb-12">
          Turning Data Into Insights and Insights Into Action
        </p>
        <Button>Talk to our Team</Button>
      </div>
      {/* overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-10 z-1"></div>
      {/* overlay */}
      {/* <Navbar /> */}
    </Section>
  );
}
