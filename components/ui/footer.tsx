import Link from "next/link";
import LogoIcon from "../icons/LogoIcon";

const Footer = () => {
	const blogLinks = [
		{ label: "About MNTN", href: "/" },
		{ label: "Contributors & Writers", href: "/" },
		{ label: "Write For Us", href: "/" },
		{ label: "Contact Us", href: "/" },
		{ label: "Privacy Policy", href: "/" },
	];

	const mntnLinks = [
		{ label: "The Team", href: "/" },
		{ label: "Jobs", href: "/" },
		{ label: "Press", href: "/" },
	];

	return (
		<footer className="w-full pb-[120px]">
			<div className="flex items-center justify-between w-full max-w-[1920px] px-[229px] mx-auto">
				<div className="flex flex-col justify-between items-start h-[280px]">
					<div className="flex flex-col gap-6 h-full flex-1">
						<LogoIcon />

						<p className="text-lg font-bold leading-8 max-w-[303px]">
							Get out there & discover your next slope, mountain & destination!
						</p>
					</div>

					<span className="text-lg font-medium leading-8 opacity-50 mt-auto">
						Copyright 2023 MNTN, Inc. Terms & Privacy
					</span>
				</div>

				<div className="flex items-start gap-[212px] whitespace-nowrap">
					<div className="flex flex-col gap-6">
						<p className="text-accent font-bold text-2xl leading-8">
							More on The Blog
						</p>

						<ul className="flex flex-col gap-4">
							{blogLinks.map(({ label, href }) => (
								<Link
									key={label}
									href={href}
									className="text-lg leading-8 font-medium"
								>
									{label}
								</Link>
							))}
						</ul>
					</div>

					<div className="flex flex-col gap-6">
						<p className="text-accent font-bold text-2xl leading-8">
							More on MNTN
						</p>

						<ul className="flex flex-col gap-4">
							{mntnLinks.map(({ label, href }) => (
								<Link
									key={label}
									href={href}
									className="text-lg leading-8 font-medium"
								>
									{label}
								</Link>
							))}
						</ul>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
