import Photo from "@/components/Photo";
import Social from "@/components/Social";
import Stats from "@/components/Stats";
import { Button } from "@/components/ui/button";
import { FiDownload } from "react-icons/fi";

export default function Home() {
  return (
    <section className="h-full">
      <div className="container mx-auto h-full">
        <div className="flex flex-col xl:flex-row items-center justify-between lg:pt-8 lg:pb-2 ">
          <div className="text-center lg:text-left order-2 lg:order-0 ">
            <span>Software Developer</span>
            <h1 className="text-[48px] lg:text-[80px] leading-[1.1] font-semibold mb-6">
              Hello, I am
              <br />{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, oklch(0.6 0.118 184.704), oklch(0.85 0.15 250))",
                }}
              >
                Rohan Chauhan
              </span>
            </h1>
            <p className="max-w-[500px] mb-9 text-white/80">
              Turning ideas into fast, scalable, and beautiful web apps — from
              concept to deployment.
            </p>
            {/* socials */}
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <Button
                variant={"destructive"}
                className="uppercase flex items-center gap-2"
              >
                <span>Download CV</span>
                <FiDownload className="text-xl" />
              </Button>
              <div className="mb-8 lg:mb-0">
                <Social
                  containerStyles={"flex gap-6"}
                  iconStyles={
                    "w-10 h-10 border border-chart-2 rounded-full flex justify-center items-center text-chart-2 text-base hover:bg-chart-2 hover:text-primary hover:transition-all duration-500"
                  }
                />
              </div>
            </div>
          </div>
          {/* photo */}
          <div className="order-1 lg:order-0 mb-8 lg:mb-0 rounded-full overflow-hidden">
            <Photo />
          </div>
        </div>
      </div>
      <Stats />
    </section>
  );
}
