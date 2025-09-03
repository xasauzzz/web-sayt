import LogoIcon from "@/components/icons/LogoIcon";
import Link from "next/link";
import AvatarIcon from "../icons/AvatarIcon";

const Header = () => {
	const routes = [
		{ label: "Equipment", href: "/equipment" },
		{ label: "About us", href: "/about" },
		{ label: "Blog", href: "/blog" },
	];

	return (
		<header className="flex items-center justify-between pt-16 px-20 absolute top-0 left-1/2 translate-x-[-50%] z-10 w-full max-w-[1920px]">
			<LogoIcon />

			<nav className="flex items-center gap-10">
				{routes.map(({ label, href }) => (
					<Link key={label} href={href} className="font-bold text-lg">
						{label}
					</Link>
				))}
			</nav>

			<Link href="/account" className="flex items-center gap-4">
				<AvatarIcon />

				<span className="text-[17px] font-bold">Account</span>
			</Link>
		</header>
	);
};

export default Header;
