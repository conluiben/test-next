import Section from "@/components/container/Section";
import Timeline from "./Timeline";

const Services = () => {
  return (
    <Section
      classNameOuter="bg-slate-200"
      classNameInner="text-center lg:text-left"
    >
      <div className="mb-12">
        <h2 className="text-3xl font-[600]">Be a growth partner</h2>
        <p>
          We provide our partners with research-driven insights to support
          growth and transformational change.
        </p>
      </div>
      <div className="flex justify-between gap-x-16">
        <Timeline className="flex-1" />
      </div>
    </Section>
  );
};

export default Services;
