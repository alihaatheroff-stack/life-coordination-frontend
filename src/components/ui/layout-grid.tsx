"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { Button } from "./button";

type Card = {
  id: number;
  content: JSX.Element | React.ReactNode | string;
  className: string;
  thumbnail: string;
  title?: string;
  redirectTo?: string;
};

export const LayoutGrid = ({ cards }: { cards: Card[] }) => {
  const [selected, setSelected] = useState<Card | null>(null);
  const [lastSelected, setLastSelected] = useState<Card | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768); // md breakpoint
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleClick = (card: Card) => {
    // Don't handle click on mobile
    if (isMobile) return;
    
    if (selected?.id === card.id) {
      setLastSelected(selected);
      setSelected(null);
    } else {
      setLastSelected(selected);
      setSelected(card);
    }
  };

  const handleClose = () => {
    setLastSelected(selected);
    setSelected(null);
  };

  return (
    <div className="w-full h-full grid grid-cols-1 md:grid-cols-5 md:max-w-7xl mx-auto gap-4 md:gap-4 px-4 md:px-0 relative">
      {cards.map((card, i) => (
        <div key={i} className={cn(card.className, "h-60")}>
          <motion.div
            onClick={() => handleClick(card)}
            className={cn(
              card.className,
              "relative overflow-hidden",
              selected?.id === card.id && !isMobile
                ? "rounded-lg cursor-pointer absolute inset-0 h-1/2 w-full md:w-1/2 m-auto z-40 flex justify-center items-center flex-wrap flex-col"
                : lastSelected?.id === card.id && !isMobile
                  ? "z-30 bg-white rounded-xl h-full w-full"
                  : "bg-white rounded-xl h-full w-full",
              isMobile && "cursor-default"
            )}
            layoutId={!isMobile ? `card-${card.id}` : undefined}
          >
            {selected?.id === card.id && !isMobile && <SelectedCard selected={selected} onClose={handleClose} />}
            {isMobile && <MobileCardContent card={card} />}
            <ImageComponent card={card} selected={selected} isMobile={isMobile} />
          </motion.div>
        </div>
      ))}
    </div>
  );
};

const ImageComponent = ({ card, selected, isMobile }: { card: Card; selected: Card | null; isMobile: boolean }) => {
  const isSelected = selected?.id === card.id;

  return (
    <>
      <motion.img
        layoutId={!isMobile ? `image-${card.id}-image` : undefined}
        src={card.thumbnail}
        height="500"
        width="500"
        className={cn(
          "object-cover object-top absolute inset-0 h-full w-full transition duration-200"
        )}
        alt="thumbnail"
      />
      {(!isSelected || isMobile) && card.title && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10 flex items-end">
          <div className="w-full p-4 z-20">
            <h3 className="text-white font-bold text-lg md:text-xl drop-shadow-lg">
              {card.title}
            </h3>
          </div>
        </div>
      )}
    </>
  );
};

const MobileCardContent = ({ card }: { card: Card }) => {
  return (
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-20 flex flex-col justify-end rounded-xl">
      <div className="relative px-4 pb-4 z-30">
        <div className="text-white text-sm leading-relaxed mb-4">
          {card.content}
        </div>
        {card.redirectTo && (
          <div className="flex items-center">
            <Link to={card.redirectTo} className="bg-primary text-white p-2 rounded-md flex items-center gap-2 px-5 hover:bg-primary/80 transition-colors">
              Learn More <ArrowUpRight className="w-4 h-4 text-white" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

const SelectedCard = ({ selected, onClose }: { selected: Card | null; onClose: () => void }) => {
  return (
    <div className="bg-transparent h-full w-full flex flex-col justify-end rounded-lg shadow-2xl relative z-40">
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 0.6,
        }}
        className="absolute inset-0 h-full w-full bg-black opacity-60 z-10"
      />
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute top-4 right-4 z-50 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
        aria-label="Close"
      >
        <X className="w-5 h-5 text-white" />
      </button>
      <motion.div
        layoutId={`content-${selected?.id}`}
        initial={{
          opacity: 0,
          y: 100,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          y: 100,
        }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
        }}
        className="relative px-8 pb-4 z-30"
      >
        {selected?.content}
        {selected?.redirectTo && (
          <div className="flex items-center">
            <Link to={selected.redirectTo} className="inset-0 bg-primary text-white p-2 rounded-md flex items-center gap-2 px-5 hover:bg-primary/80">
              Learn More <ArrowUpRight className="w-5 h-5 text-white" />
            </Link>
          </div>
        )}
      </motion.div>
    </div>
  );
};
