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
				className="w-screen h-auto absolute z-0 top-[43vh] left-1/2 translate-x-[-50%]"
			/>

			<Image
				src="/sky.png"
				alt="sky"
				width={1920}
				height={1513}
				className="w-screen h-auto absolute z-0 top-[-37vh] left-1/2 translate-x-[-50%]"
			/>

			<AnimatedImage
				style={{ translateY: translateYMan }}
				src="/man.png"
				alt="man"
				width={1920}
				height={926}
				className="w-screen h-auto absolute z-0 top-[71vh] left-1/2 translate-x-[-50%]"
			/>
		</>
	);
};

export default Images;
