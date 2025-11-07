"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

import { motion } from "framer-motion";

const info = [
  { icon: <FaPhoneAlt />, title: "Phone", description: "7827241597" },
  {
    icon: <FaEnvelope />,
    title: "Email",
    description: "rc.bizzemail@gmail.com",
  },
  { icon: <FaMapMarkerAlt />, title: "Location", description: "India" },
];

const Contact = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="py-2 "
    >
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-[30px]">
          {/* form */}
          <div className="lg:w-[54%] order-2 lg:order-0">
            <form
              action=""
              className="flex flex-col gap-6 p-8 pb-6 bg-[#27272c] rounded-xl"
            >
              <h3 className="text-4xl text-chart-2">Let's work together</h3>
              <p className="text-white/60">
                Whether it's a project, collaboration, or a quick hello — leave
                your name, contact, and message below. I'll get back to you
                soon.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input type="text" placeholder="firstname" />
                <Input type="lastname" placeholder="lastname" />
                <Input type="email" placeholder="email" />
                <Input type="phone" placeholder="phone" />
              </div>
              <Textarea
                className="h-[200px]"
                placeholder="Type your message here."
              />
              <Button
                size="lg"
                variant="ghost"
                className="cursor-pointer max-w-40"
              >
                Send message
              </Button>
            </form>
          </div>
          {/* info */}
          <div className="flex-1 flex items-center lg:justify-end order-1 lg:order-0 mb-8 lg:mb-0 ">
            <ul className="flex flex-col gap-10">
              {info.map((item, index) => {
                return (
                  <li key={index} className="flex items-center gap-6">
                    <div className="w-[52px] h-[52px] lg:w-[72px] lg:h-[72px] bg-[#27272c] text-chart-2 rounded-md flex items-center justify-center ">
                      <div className="text-[28px]">{item.icon}</div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white/60">{item.title}</h3>
                      <p className="text-xl">{item.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
