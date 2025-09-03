import Footer from "@/components/ui/footer";
import Header from "@/components/ui/header";
import LineTitle from "@/components/ui/line-title";
import ArrowIcon from "@/components/icons/ArrowIcon";

import Images from "./components/Images";
import InfoSection from "./components/InfoSection";

export default function Home() {
	const info = [
		{
			title: "What level of  hiker are you?",
			smallTitle: "GET STARTED",
			text: "Determining what level of hiker you are can be an important tool when planning future hikes. This hiking level guide will help you plan hikes according to different hike ratings set by various websites like All Trails and Modern Hiker. What type of hiker are you – novice, moderate, advanced moderate, expert, or expert backpacker? ",
			photo: "/level.png",
			href: "/",
		},
		{
			title: "Picking the right Hiking Gear!",
			smallTitle: "GET STARTED",
			text: "The nice thing about beginning hiking is that you don’t really need any special gear, you can probably get away with things you already have. Let’s start with clothing. A typical mistake hiking beginners make is wearing jeans and regular clothes, which will get heavy and chafe wif they get sweaty or wet.",
			photo: "/gear.png",
			href: "/",
			photoLeft: true,
		},
		{
			title: "Understand Your Map & Timing",
			smallTitle: "GET STARTED",
			text: "To start, print out the hiking guide and map. If it’s raining, throw them in a Zip-Lock bag. Read over the guide, study the map, and have a good idea of what to expect. I like to know what my next landmark is as I hike. For example, I’ll read the guide and know that say, in a mile, I make a right turn at the junction..",
			photo: "/map.png",
			href: "/",
		},
	];

	return (
		<main className="relative min-h-screen overflow-x-hidden">
			<Header />

			<Images />

			<div className="w-screen h-screen absolute top-0 left-0 [background:linear-gradient(-33.26deg,rgba(11,29,38,0%)_0%,#0B1D26_100%)]" />

			<section className="flex flex-col w-full max-w-[1920px] mx-auto relative z-10">
				<div className="flex items-center justify-center h-screen">
					<div className="flex flex-col gap-2 max-w-[950px]">
						<LineTitle title="A HIKING GUIDE" />

						<h1 className="font-chronicle text-[88px] leading-[100px]">
							Be Prepared For The Mountains And Beyond!
						</h1>

						<div className="flex items-center gap-4">
							<span className="font-bold text-lg">scroll down</span>

							<ArrowIcon />
						</div>
					</div>
				</div>
			</section>

			<div className="flex flex-col gap-[200px] w-full max-w-[1920px] mx-auto relative pt-[360px] pb-50">
				<div className="w-screen h-[50vw] absolute top-0 left-1/2 translate-x-[-50%] [background:linear-gradient(-180deg,rgba(11,29,38,0%)_0%,#0B1D26_72%)]" />
				{info.map((item, index) => (
					<InfoSection key={index} number={index + 1} {...item} />
				))}
			</div>

			<Footer />
		</main>
	);
}
