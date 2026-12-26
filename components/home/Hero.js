// // import Aurora from "@/components/Aurora";
// // import { CyberButton } from "@/components/CyberButton";
// // import { ArrowRight } from "lucide-react";
// // import GradientCursiveText from "@/components/GradientCursiveText";
// // import Link from "next/link";

// // function Hero() {
// //   return (
// //     <div
// //       id="hero"
// //       className="relative min-h-screen h-screen flex justify-center items-center lg:px-[12vw] md:px-[10wv] px-4 text-center overflow-hidden"
// //     >
// //       <div className="absolute inset-0 -z-10 bg-black">
// //         <Aurora
// //           colorStops={["#FF0020", "#c80017", "#a80013"]}
// //           blend={0.5}
// //           amplitude={1.0}
// //           speed={1}
// //         />
// //       </div>
// //       <div>
// //         <h1 className=" font-black lg:text-5xl md:text-3xl text-xl lg:px-20 md:px-20 px-4 lg:mb-4 md:mb-4 mb-2">
// //           <GradientCursiveText>Shot </GradientCursiveText>{" "} to
// //           <GradientCursiveText>Stop</GradientCursiveText> the Scroll. Built to
// //           Close the <GradientCursiveText>Sale.</GradientCursiveText>
// //           {/* We Don't Just Build <GradientCursiveText>Brands.</GradientCursiveText>{" "}
// //           We Build <GradientCursiveText>Growth</GradientCursiveText> Systems. */}
// //         </h1>
// //         <p className="lg:text-sm md:text-sm text-xs lg:font-semibold md:font-semibold font-light">
// //           Most companies hire one team to shoot, another to design, and a third
// //           to market and lose momentum at every step. Digifloworx unites visual
// //           production, web engineering, and performance marketing into one
// //           continuous system. 
// //         </p>
// //         <div className="lg:flex md:flex hidden gap-4 justify-center mt-4">
// //           <Link href={"/#contact-us"}>
// //             <CyberButton variant="primary" size="lg" className="cursor-pointer">
// //               Start Your Growth System
// //               <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
// //             </CyberButton>
// //           </Link>
// //           <Link href={"/#process"}>
// //             <CyberButton
// //               variant="secondary"
// //               size="lg"
// //               className="cursor-pointer"
// //             >
// //               See Our Process
// //               <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
// //             </CyberButton>
// //           </Link>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Hero;

// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { ArrowRight } from "lucide-react";
// import ParticleRays from "@/components/ParticleRays";
// import { CyberButton } from "@/components/CyberButton";
// import GradientCursiveText from "@/components/GradientCursiveText";

// // Seconds the component's own intro takes. The beam has fully landed
// // a bit before the halfway point, which is when the text starts.
// const RAYS_DURATION = 2.6;
// const TEXT_START = 1200; // ms

// const fade =
//   "transition-[opacity,translate,filter] duration-1000 ease-out motion-reduce:transition-none";

// function Hero() {
//   const [ready, setReady] = useState(false);

//   // Starts the text clock on mount, together with the WebGL intro,
//   // so slow hydration can't make the text appear before the light.
//   useEffect(() => setReady(true), []);

//   const reveal = `${fade} ${
//     ready
//       ? "opacity-100 translate-y-0 blur-none"
//       : "opacity-0 translate-y-3 blur-sm motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:blur-none"
//   }`;
//   const delay = (ms) => ({ transitionDelay: `${TEXT_START + ms}ms` });

//   return (
//     <div
//       id="hero"
//       className="relative isolate min-h-screen h-screen flex justify-center items-center lg:px-[12vw] md:px-[10vw] px-4 text-center text-white overflow-hidden bg-black"
//     >
//       <div className="absolute inset-0 -z-10">
//         {/* <ParticleRays
//           color="#ff0020"
//           particleColor="#ff0020"
//           particleCount={16500}
//           introDuration={RAYS_DURATION}
//         /> */}
//         <ParticleRays
//   color="#ff0020"
//   particleColor="#ff0020"
//   spread={2}            // wider beam and particle cloud
//   length={1.25}         // reaches further down, rays show below the navbar
//   intensity={1.15}      // slightly brighter
//   particleCount={22000} // keeps the wider cloud from looking thin
//   introDuration={RAYS_DURATION}
// />
//       </div>

//       <div>
//         <h1
//           className={`${reveal} font-black lg:text-5xl md:text-3xl text-xl lg:px-20 md:px-20 px-4 lg:mb-4 md:mb-4 mb-2`}
//           style={delay(0)}
//         >
//           <GradientCursiveText>Shot</GradientCursiveText> to{" "}
//           <GradientCursiveText>Stop</GradientCursiveText> the Scroll. Built to
//           Close the <GradientCursiveText>Sale.</GradientCursiveText>
//         </h1>

//         <p
//           className={`${reveal} lg:text-sm md:text-sm text-xs lg:font-semibold md:font-semibold font-light`}
//           style={delay(250)}
//         >
//           Most companies hire one team to shoot, another to design, and a third
//           to market and lose momentum at every step. Digifloworx unites visual
//           production, web engineering, and performance marketing into one
//           continuous system.
//         </p>

//         <div
//           className={`${reveal} lg:flex md:flex hidden gap-4 justify-center mt-4`}
//           style={delay(500)}
//         >
//           <Link href="/#contact-us">
//             <CyberButton variant="primary" size="lg" className="cursor-pointer">
//               Start Your Growth System
//               <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
//             </CyberButton>
//           </Link>
//           <Link href="/#process">
//             <CyberButton variant="secondary" size="lg" className="cursor-pointer">
//               See Our Process
//               <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
//             </CyberButton>
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Hero;

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ParticleRays from "@/components/ParticleRays";
import { CyberButton } from "@/components/CyberButton";
import GradientCursiveText from "@/components/GradientCursiveText";

// Seconds the component's own intro takes. The beam has fully landed
// a bit before the halfway point, which is when the text starts.
const RAYS_DURATION = 2.6;
const TEXT_START = 1200; // ms

const fade =
  "transition-[opacity,translate,filter] duration-1000 ease-out motion-reduce:transition-none";

function Hero() {
  const [ready, setReady] = useState(false);

  // Starts the text clock on mount, together with the WebGL intro,
  // so slow hydration can't make the text appear before the light.
  useEffect(() => setReady(true), []);

  const reveal = `${fade} ${
    ready
      ? "opacity-100 translate-y-0 blur-none"
      : "opacity-0 translate-y-3 blur-sm motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:blur-none"
  }`;
  const delay = (ms) => ({ transitionDelay: `${TEXT_START + ms}ms` });

  return (
    <div
      id="hero"
      className="relative isolate min-h-screen h-screen flex flex-col justify-end px-[3vw]  text-white overflow-hidden bg-black"
    >
      <div className="absolute inset-0 -z-10">
        {/* <ParticleRays
          color="#ff0020"
          particleColor="#ff0020"
          particleCount={16500}
          introDuration={RAYS_DURATION}
        /> */}
        <ParticleRays
  color="#ff0020"
  particleColor="#ff0020"
  spread={2}            // wider beam and particle cloud
  length={1.25}         // reaches further down, rays show below the navbar
  intensity={1.15}      // slightly brighter
  particleCount={22000} // keeps the wider cloud from looking thin
  introDuration={RAYS_DURATION}
/>
      </div>

      <div className="mb-20">
        <h1
          className={`${reveal} font-black lg:text-5xl md:text-3xl text-xl `}
          style={delay(0)}
        >
          <GradientCursiveText>Shot</GradientCursiveText> to{" "}
          <GradientCursiveText>Stop</GradientCursiveText> the Scroll.<br/> Built to
          Close the <GradientCursiveText>Sale.</GradientCursiveText>
        </h1>

        <p
          className={`${reveal} lg:text-sm md:text-sm text-xs lg:font-medium md:font-medium font-light lg:w-[60vw]`}
          style={delay(250)}
        >
          Most companies hire one team to shoot, another to design, and a third
          to market and lose momentum at every step. Digifloworx unites visual
          production, web engineering, and performance marketing into one
          continuous system.
        </p>

        <div
          className={`${reveal} lg:flex md:flex hidden gap-4 justify-start mt-4`}
          style={delay(500)}
        >
          <Link href="/#contact-us">
            <CyberButton variant="primary" size="lg" className="cursor-pointer">
              Start Your Growth System
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </CyberButton>
          </Link>
          <Link href="/#process">
            <CyberButton variant="secondary" size="lg" className="cursor-pointer">
              See Our Process
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </CyberButton>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Hero;