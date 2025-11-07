"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Link from "next/link";
import Image from "next/image";
import WorkSlidebtns from "@/components/WorkSlidebtns";

const projects = [
  {
    num: "01",
    category: "Full Stack",
    title: "Project 1",
    description:
      "Built a responsive and modern full stack chat application using socket.io for real time bi-directional communication.",
    stack: [
      { name: "React" },
      { name: "TailwindCss" },
      { name: "Express.js" },
      { name: "MongoDB" },
      {
        name: "Node.js",
      },
    ],
    image: "/assets/work/yapchat.png",
    live: "https://yapchat-cem8.onrender.com/login",
    github: "https://github.com/Binaryenigmaa/yapChat",
  },
  {
    num: "02",
    category: "Full Stack",
    title: "Cinevoid",
    description:
      "A movie app where you can search for movies and and see trending movies. Uses appwrite for backend and tmdb database for movies",
    stack: [{ name: "React" }, { name: "TailwindCss" }, { name: "AppWrite" }],
    image: "/assets/work/cinevoid.png",
    live: "",
    github: "",
  },
  {
    num: "03",
    category: "Frontend",
    title: "Gym Website",
    description:
      "A modern, static gym website focused on clean UI and seamless UX. Built with responsiveness at its core, it delivers structured information through an intuitive layout, smooth navigation, and visually engaging design. This project highlights my ability to transform static content into an immersive digital experience with thoughtful design, usability, and front-end precision.",
    stack: [{ name: "Next.js" }, { name: "TailwindCss" }],
    image: "assets/work/gymRecording.mp4",
    live: "",
    github: "",
  },
];

const Work = () => {
  const [project, setProject] = useState(projects[0]);
  const handleSlideChange = (swiper) => {
    const currentIndex = swiper.activeIndex;
    setProject(projects[currentIndex]);
  };
  return (
    <motion.section
      className="min-h-full flex flex-col justify-center py-12 lg:px-0"
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 0.4, duration: 0.4, ease: "easeIn" },
      }}
    >
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row lg:gap-[30px]">
          <div className="w-full lg:w-[50%] lg:h-[460px] flex flex-col lg:justify-between order-2 lg:order-0">
            <div className="flex flex-col gap-[30px] h-[50%]">
              {/* outline num */}
              <div className="text-8xl leading-none font-extrabold text-transparent text-outline">
                {project.num}
              </div>
              {/* project category */}
              <h2 className="text-[42px] font-bold leading-none text-white group-hover:text-chart-2 transition-all duration-500 capitalize">
                {project.category}
              </h2>
              {/* project description */}
              <p className="text-white/60">{project.description}</p>
              {/* text-stack */}
              <ul className="gap-4 flex flex-wrap">
                {project.stack.map((item, index) => (
                  <li key={index} className="text-xl text-chart-2 ">
                    {item.name}
                    {index !== project.stack.length - 1 && ","}
                  </li>
                ))}
              </ul>
              {/* border */}
              <div className="border border-white/20"></div>
              {/* buttons */}
              <div className="flex items-center gap-4">
                {/* live project button */}
                <a
                  href={project.live}
                  target="_blank"
                  className="cursor-default"
                >
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group cursor-pointer">
                        <BsArrowUpRight className="text-white text-3xl group-hover:text-chart-2" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Live Project</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </a>
                {/* github project button */}
                <a
                  href={project.github}
                  target="_blank"
                  className="cursor-default"
                >
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group cursor-pointer">
                        <BsGithub className="text-white text-3xl group-hover:text-chart-2" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Github Repository</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </a>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-[50%]">
            <Swiper
              spaceBetween={30}
              slidesPerView={1}
              className="lg:h-[520px] mb-12"
              onSlideChange={handleSlideChange}
            >
              {projects.map((project, index) => (
                <SwiperSlide key={index} className="w-full">
                  <div className="h-[460px] relative flex justify-center items-center bg-primary">
                    {/* overlay */}
                    <div className="absolute top-0 bottom-0 w-full h-full bg-black/10 z-10"></div>
                    {/* image */}
                    <div className="relative h-full w-full">
                      {project.image.endsWith(".png") ? (
                        <Image
                          src={project.image}
                          fill
                          className="object-contain"
                          alt=""
                        />
                      ) : (
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="rounded-xl w-full my-auto h-auto object-contain"
                        >
                          <source src={project.image} type="video/mp4" />
                        </video>
                      )}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
              <WorkSlidebtns
                containerStyles="flex gap-2 absolute right-0 bottom-[calc(50%_-_22px)] lg:bottom-0 z-10 w-full justify-between lg:w-max lg:justify-none"
                btnStyles="bg-chart-2 hover:bg-chart-4 text-primary text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-all cursor-pointer"
              />
            </Swiper>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Work;
