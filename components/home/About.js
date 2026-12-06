import GradientCursiveText from "@/components/GradientCursiveText";
import { CompareCards } from "@/components/CompareCards";
export default function About() {
  return (
    <div id="about" className="flex justify-center items-center ">
      <div>
        <h1 className="lg:px-[12vw] md:px-[10wv] px-4  font-black lg:text-4xl md:text-3xl text-xl text-center lg:mb-4 md:mb-4 mb-2">
          The growth operating system for{" "}
          <GradientCursiveText>Modern Brands.</GradientCursiveText>
        </h1>
        <p className="lg:px-[12vw] md:px-[10wv] px-4  font-extralight text-center lg:text-sm md:text-sm text-xs">
          Most agencies provide separate components – a logo, advertising and a
          website which does not integrate with your sales pipeline. With
          DIGIFLOWORX these elements are all unified so a cohesive approach is
          taken to both brand and content; performance marketing and digital
          technology. All are aligned around the common goal of driving business
          growth.
        </p>
        <CompareCards />
      </div>
    </div>
  );
}
