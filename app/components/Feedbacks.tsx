"use client";

import classNames from 'classnames';
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { testimonials } from "../constants";
import { fadeIn, textVariant } from "@/app/utils/motion";
import { SectionWrapper } from "./HigherOrderComponents";

type FeedbackCardProps = {
	index: number;
	testimonial: string;
	name: string;
	link?: string;
	image?: string;
};

const FeedbackCard = ({
	index,
	testimonial,
	name,
	link,
	image,
}: FeedbackCardProps) => {
	
	return (
		<li
			className="relative w-[90vw] max-w-full flex-shrink-0 rounded-2xl border border-b-0 border-slate-800 p-5 md:w-[40vw] md:p-8"
		>
			<p className="text-white font-black text-[48px]">&quot;</p>
			<div className="mt-1 ">
				<p className="text-white text-[18px]">&quot;{testimonial}&quot;</p>
				<div className="mt-7 flex justify-between items-center gap-1">
					<div className="flex-1 flex flex-col">
						<p className="text-white font-medium text-[16px]">
							<span className="text-purple">@</span>
							{name}
						</p>
					</div>
				</div>
			</div>
		</li>
	)
};	

const InfiniteMovingCards = ({
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: {
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);
  const addAnimation = () => {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  };

  const getDirection = () => {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "forwards"
        );
      } else {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "reverse"
        );
      }
    }
  };

  const getSpeed = () => {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "20s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "40s");
      } else {
        containerRef.current.style.setProperty("--animation-duration", "80s");
      }
    }
  };

  useEffect(() => {
    addAnimation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={containerRef}
      className={classNames("scroller relative z-20 w-screen overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]", className)}
    >
      <ul
        ref={scrollerRef}
        className={classNames("flex w-max min-w-full shrink-0 flex-nowrap gap-16 py-4", start && "animate-scroll", pauseOnHover && "hover:[animation-play-state:paused]")}
      >
        {testimonials.map((testimonial, index) => (
					<FeedbackCard key={testimonial.id} index={index} {...testimonial} />
				))}
      </ul>
    </div>
  );
};

const Feedbacks = () => {
	return (
    <div className="mt-12 bg-black-100 rounded-[20px]">
      <div className="padding bg-tertiary rounded-2xl min-h-[200px]">
        <motion.div variants={textVariant()}>
          <h2 className="sectionHeadText">Client Testimonials</h2>
        </motion.div>
      </div>
			<div className="flex flex-col items-center max-lg:my-10  overflow-hidden">
				<div className="relative flex h-[50vh] flex-col items-center justify-center rounded-md antialiased md:h-[30rem]">
					<InfiniteMovingCards direction="right" speed="slow"/>
				</div>
			</div>
    </div>
  );
};

export default SectionWrapper(Feedbacks, "");
