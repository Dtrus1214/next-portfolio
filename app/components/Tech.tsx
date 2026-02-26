"use client";
import { technologies } from "@/app/constants";
import { textVariant } from "@/app/utils/motion";
import { motion } from "framer-motion";
import { SectionWrapper } from "./HigherOrderComponents";
import { BallCanvas } from "./canvas";

const Tech = () => {
	return (
		<>
			<motion.div className="flex flex-row justify-center items-center" variants={textVariant()}>
				<p className="sectionSubText mr-5">My main</p>
				<h2 className="sectionHeadText">Skills.</h2>
			</motion.div>
			<div className="flex flex-row flex-wrap justify-center gap-10">
			{technologies.map((technology) => (
				<div className="w-28 h-28" key={technology.name}>
					<BallCanvas icon={technology.icon} />
				</div>
			))}
		</div>
		</>
	);
};

export default SectionWrapper(Tech, "tech");
