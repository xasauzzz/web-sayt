import ArrowIcon from "@/components/icons/ArrowIcon";
import LineTitle from "@/components/ui/line-title";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

interface InfoSectionProps {
	title: string;
	smallTitle: string;
	text: string;
	photo: string;
	href: string;
	photoLeft?: boolean;
	number: number;
}

const InfoSection: React.FC<InfoSectionProps> = ({
	title,
	smallTitle,
	text,
	photo,
	href,
	photoLeft,
	number,
}) => {
	return (
		<section className="flex flex-col w-full max-w-[1920px] mx-auto relative z-10 px-[229px]">
			<div
				className={cn(
					"flex items-center justify-center gap-[114px]",
					photoLeft ? "flex-row-reverse justify-between" : "pl-[150px]",
				)}
			>
				<div className="flex flex-col gap-[27px] max-w-[632px] w-full relative">
					<span className="absolute top-[-103px] left-[-150px] text-[240px] opacity-10 font-bold leading-60">
						{`0${number}`}
					</span>

					<LineTitle title={smallTitle} />

					<h2 className="text-[64px] font-chronicle leading-[77px]">{title}</h2>

					<p className="text-lg leading-8 font-bold">{text}</p>

					<Link
						href={href}
						className="flex items-center gap-4 text-accent fill-accent"
					>
						<span className="font-bold text-lg leading-[22px]">read more</span>

						<ArrowIcon className="rotate-270" />
					</Link>
				</div>

				<div className="relative w-[566px] h-[720px]">
					<Image src={photo} alt="infoPhoto" fill className="absolute" />
				</div>
			</div>
		</section>
	);
};

export default InfoSection;
