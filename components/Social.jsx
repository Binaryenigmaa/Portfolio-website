import { FaGithub, FaLinkedin } from "react-icons/fa";
import { TbBrandFiverr } from "react-icons/tb";

const socials = [
  {
    icon: <FaGithub className="h-6 w-6" />,
    path: "https://github.com/Binaryenigmaa",
  },
  {
    icon: <FaLinkedin className="h-6 w-6" />,
    path: "https://www.linkedin.com/in/rohan-chauhan-72a01b38a",
  },
  {
    icon: <TbBrandFiverr className="h-6 w-6" />,
    path: "https://www.fiverr.com/rohan_chauhan04?public_mode=true",
  },
];

const Social = ({ containerStyles, iconStyles }) => {
  return (
    <div className={containerStyles}>
      {socials.map((social, index) => {
        return (
          <a
            key={index}
            target="_blank"
            href={social.path}
            className={iconStyles}
          >
            {social.icon}
          </a>
        );
      })}
    </div>
  );
};

export default Social;
