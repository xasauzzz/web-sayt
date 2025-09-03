"use client";

import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const Images = () => {
	const { scrollYProgress } = useScroll();

	const translateYMan = useTransform(scrollYProgress, [0, 1], [0, -600]);

	const translateYMountains = useTransform(scrollYProgress, [0, 1], [0, -200]);

	const AnimatedImage = motion.create(Image);

	return (
		<>
			<AnimatedImage
				style={{ translateY: translateYMountains }}
				src="/mountains.png"
				alt="mountains"
				width={1920}
				height={1422}
				className="w-screen h-auto absolute z-[3] top-[43vh] left-1/2 translate-x-[-50%]"
			/>

			<Image
				src="/sky.png"
				alt="sky"
				width={1920}
				height={1513}
				className="w-screen h-auto absolute z-[1] top-[-32vh] left-1/2 translate-x-[-50%]"
			/>

			<AnimatedImage
				style={{ translateY: translateYMan }}
				src="/man.png"
				alt="man"
				width={1920}
				height={926}
				className="w-screen h-auto absolute z-[3] top-[71vh] left-1/2 translate-x-[-50%]"
			/>

			<motion.div
				style={{ translateY: translateYMan }}
				className="w-screen h-[70vw] absolute top-[65vh] left-1/2 z-[5] translate-x-[-50%] [background:linear-gradient(-180deg,rgba(11,29,38,0%)_0%,#0B1D26_72%)]"
			/>
		</>
	);
};

export default Images;
