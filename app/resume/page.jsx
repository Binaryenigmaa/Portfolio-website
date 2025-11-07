"use client";

import {
  FaHtml5,
  FaCss3,
  FaJs,
  FaReact,
  FaFigma,
  FaNodeJs,
} from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs } from "react-icons/si";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";

import { ScrollArea } from "@/components/ui/scroll-area";
import { motion } from "framer-motion";

const about = {
  title: "About me",
  description:
    "I build full-stack web applications that look good, load fast, and make sense. I've spent enough time with the MERN stack to know how to turn complex logic into smooth, intuitive experiences. I like keeping things simple — clear code, real communication, and results that speak for themselves.",
  info: [
    { fieldName: "Name", fieldValue: "Rohan Chauhan" },
    { fieldName: "Phone", fieldValue: "7827241597" },
    { fieldName: "Experience", fieldValue: "2+ years" },
    { fieldName: "Email", fieldValue: "rc.bizzemail@gmail.com" },
    { fieldName: "Languages", fieldValue: "English, Hindi" },
    { fieldName: "Nationality", fieldValue: "Indian" },
  ],
};

const experience = {
  title: "my experience",
  description:
    "I have hands-on experience with the MERN stack while learning how full-stack web applications are structured and built. I have Worked on building and connecting REST APIs, managing MongoDB databases, and developing interactive React components.",
  items: [
    {
      company: "GeeksforGeeks",
      position: "MERN stack intern",
      duration: "May-Jul 2024",
    },
    {
      company: "Fiverr",
      position: "FreeLance Web Developer",
      duration: "2025-Present",
    },
  ],
};

const education = {
  icon: "",
  title: "My education",
  description:
    "I'm currently pursuing BSc computer science from the University of Delhi.",
  items: [
    {
      institution: "University of Delhi",
      degree: "BSc Computer Science",
      duration: "2022-2026",
    },
    {
      institution: "IIT-M",
      degree: "Machine learning",
      duration: "2022-2024",
    },
    {
      institution: "GeeksforGeeks",
      degree: "Full Stack Web development",
      duration: "2024",
    },
    {
      institution: "Udemy",
      degree: "Advanced Javascript",
      duration: "2025",
    },
    {
      institution: "Udemy",
      degree: "Python for AI & ML",
      duration: "2023-2024",
    },
  ],
};

const skills = {
  title: "My skills",
  description:
    "I work primarily with the MERN stack — building responsive, performant web apps using React, Node, and MongoDB.I enjoy crafting clean UI with Tailwind CSS and writing efficient backend logic with Express. I'm also comfortable with Git, Postman, and modern deployment platforms like Vercel and Render.",
  skillset: [
    {
      icon: <FaHtml5 />,
      name: "html5",
    },
    {
      icon: <FaCss3 />,
      name: "Css",
    },
    {
      icon: <FaJs />,
      name: "Javascript",
    },
    {
      icon: <FaReact />,
      name: "React",
    },
    {
      icon: <SiTailwindcss />,
      name: "TailwindCss",
    },
    {
      icon: <SiNextdotjs />,
      name: "Next.js",
    },
    {
      icon: <FaNodeJs />,
      name: "Node.js",
    },
    {
      icon: <FaFigma />,
      name: "Figma",
    },
  ],
};

const Resume = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.4, duration: 0.4, ease: "easeIn" }}
      className="min-h-[80vh] flex items-center justify-center py-12 lg:py-0 "
    >
      <div className="container mx-auto">
        <Tabs
          defaultValue="experience"
          className="flex flex-col lg:flex-row gap-[60px]"
        >
          <TabsList className="flex flex-col w-full max-w-[380px] mx-auto lg:mx-0 gap-6">
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="about">About me</TabsTrigger>
          </TabsList>
          {/* content */}
          <div className=" min-h-[70vh] w-full">
            <TabsContent className="w-full" value="experience">
              <div className="flex flex-col gap-[30px] text-center lg:text-left">
                <h3 className="text-4xl font-bold">{experience.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto lg:mx-0">
                  {experience.description}
                </p>
                <ScrollArea className="h-[400px]">
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px] ">
                    {experience.items.map((item, index) => (
                      <li
                        key={index}
                        className="bg-[#343443] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1 "
                      >
                        <span className="text-chart-2">{item.duration}</span>
                        <h3 className="text-xl max-w-[260px] min-h-[60px] text-center lg:text-left">
                          {item.position}
                        </h3>
                        <div className="flex items-center gap-3 ">
                          <span className="w-1.5 h-1.5 rounded-full bg-chart-2"></span>
                          <p className="text-white/60">{item.company}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>
            <TabsContent className="w-full" value="education">
              <div className="flex flex-col gap-[30px] text-center lg:text-left">
                <h3 className="text-4xl font-bold">{education.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto lg:mx-0">
                  {education.description}
                </p>
                <ScrollArea className="h-[400px]">
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px] ">
                    {education.items.map((item, index) => (
                      <li
                        key={index}
                        className="bg-[#343443] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1 "
                      >
                        <span className="text-chart-2">{item.duration}</span>
                        <h3 className="text-xl max-w-[260px] min-h-[60px] text-center lg:text-left">
                          {item.degree}
                        </h3>
                        <div className="flex items-center gap-3 ">
                          <span className="w-1.5 h-1.5 rounded-full bg-chart-2"></span>
                          <p className="text-white/60">{item.institution}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>
            <TabsContent className="w-full h-full" value="skills">
              <div className="flex flex-col gap-[30px]">
                <div className=" flex flex-col gap-[30px] text-center lg:text-left ">
                  <h3 className="text-4xl font-bold">{skills.title}</h3>
                  <p className="max-w-[600px] text-white/60 mx-auto lg:mx-0">
                    {skills.description}
                  </p>
                </div>
                <ul className="grid gap-[30px] mx-2 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:gap-[30px] ">
                  {skills.skillset.map((skill, index) => (
                    <li key={index} className="">
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger className="w-full h-[150px] bg-[#232329] rounded-xl flex justify-center items-center group ">
                            <div className="text-6xl group-hover:text-chart-2 transition-all duration-300 cursor-pointer ">
                              {skill.icon}
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="capitalize">{skill.name}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>
            <TabsContent
              className="w-full text-center lg:text-left "
              value="about"
            >
              <div className="flex flex-col gap-[30px]">
                <h3 className="text-4xl font-bold">{about.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto lg:mx-0">
                  {about.description}
                </p>
                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-y-6 max-w-[620px] mx-auto lg:mx-0">
                  {about.info.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center justify-center lg:justify-start gap-4"
                    >
                      <span className="text-white/60">{item.fieldName}</span>
                      <span className="text-xl">{item.fieldValue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </motion.div>
  );
};

export default Resume;
