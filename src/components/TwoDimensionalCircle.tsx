import { motion } from "framer-motion";
import { useState } from "react";

const items = [
  "FAITH",
  "CAREER",
  "NETWORK",
  "SHOP",
  "EVENTS",
  "DATING",
  "GOSPEL",
  "TRIPS",
  "CALENDAR",
  "VOTES",
];

export default function InsideOutCircleNav() {
  const [active, setActive] = useState(Math.floor(items.length / 2));

  return (
    <div className="overflow-x-auto py-6 px-4">
      <div className="flex gap-5 items-center">
        {items.map((label, i) => {
          const distance = Math.abs(i - active);

          // INSIDE-OUT DEPTH RULES
          const scale =
            distance === 0
              ? 1.15
              : distance === 1
              ? 1.05
              : distance === 2
              ? 0.95
              : 0.85;

          const opacity = distance === 0 ? 1 : distance <= 2 ? 0.85 : 0.6;

          const shadow =
            distance === 0
              ? "0px 18px 36px rgba(0,0,0,0.28)"
              : "0px 6px 14px rgba(0,0,0,0.18)";

          return (
            <motion.div
              key={i}
              onClick={() => setActive(i)}
              animate={{ scale, opacity, boxShadow: shadow }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="w-[92px] h-[92px] rounded-full
                         bg-[#F5A623]
                         text-white
                         flex flex-col items-center justify-center
                         shrink-0 cursor-pointer"
            >
              <div className="text-3xl">⬤</div>
              <div className="text-[11px] font-semibold mt-1 text-center">
                {label}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
