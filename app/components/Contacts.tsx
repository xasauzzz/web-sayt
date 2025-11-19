import InstIcon from "@/components/icons/InstIcon";
import TwitterIcon from "@/components/icons/TwitterIcon";

const Contacts = () => {
	return (
		<div className="absolute z-20 top-[36vh] left-[82px] flex flex-col gap-4">
			<div className="w-[22px] h-[77px] relative">
				<span className="whitespace-nowrap absolute top-[22px] left-[-25px] rotate-90 font-bold text-lg">
					Follow us
				</span>
			</div>

			<a href="https://www.instagram.com/xasanuzzz?igsh=NDkzMzUwaWNrYXR4">
				<InstIcon />
			</a>

			<a href="https://www.instagram.com/xasanuzzz?igsh=NDkzMzUwaWNrYXR4">
				<TwitterIcon />
			</a>
		</div>
	);
};

export default Contacts;
