import { cn } from "@/lib/utils";
import { HtmlHTMLAttributes } from "react";

interface LineTitleProps extends HtmlHTMLAttributes<HTMLDivElement> {}

const LineTitle: React.FC<LineTitleProps> = ({
	title,
	className,
	...props
}) => {
	return (
		<div className={cn("flex items-center gap-2", className)} {...props}>
			<div className="bg-accent h-0.5 w-18" />

			<span className="text-accent text-lg font-bold tracking-[6px]">
				{title}
			</span>
		</div>
	);
};

export default LineTitle;
