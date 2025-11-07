// components/Logo.jsx
import { Great_Vibes } from "next/font/google";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
});

export default function Logo() {
  return (
    <div className="select-none">
      <h1
        className={`${greatVibes.className} text-4xl md:text-5xl bg-clip-text text-transparent leading-[1.1]`}
        style={{
          backgroundImage:
            "linear-gradient(to right, oklch(0.6 0.118 184.704), oklch(0.75 0.12 184.704))",
        }}
      >
        Rohan
      </h1>
    </div>
  );
}
