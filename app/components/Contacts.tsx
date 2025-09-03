import InstIcon from "@/components/icons/InstIcon";
import TwitterIcon from "@/components/icons/TwitterIcon";

const Contacts = () => {
	return (
		<div className="absolute z-20 top-1/2 translate-y-[-50%] left-[82px] flex flex-col gap-4">
			<div className="w-[22px] h-[77px] relative">
				<span className="whitespace-nowrap absolute top-[22px] left-[-25px] rotate-90 font-bold text-lg">
					Follow us
				</span>
			</div>

			<a href="https://t.me/MONEYONCODE">
				<InstIcon />
			</a>

			<a href="https://t.me/MONEYONCODE">
				<TwitterIcon />
			</a>
		</div>
	);
};

export default Contacts;
