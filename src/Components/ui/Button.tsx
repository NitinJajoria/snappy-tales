"use client";

import Link from "next/link";
import { MouseEventHandler, ReactNode } from "react";
import { Moul } from "next/font/google";

interface CtaButtonProps {
	children: ReactNode;
	className?: string;
	href?: string;
	onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
	target?: string;
	rel?: string;
	variant?: "light" | "dark";
}

const ptMoul = Moul({
	weight: ["400"],
	subsets: ["latin"],
	display: "swap",
});

export default function CtaButton({
	children,
	className = "",
	href,
	onClick,
	target,
	rel,
	variant = "light",
}: CtaButtonProps) {
	const baseClass = variant === "dark" ? "btn-cls-dark" : "btn-cls";
	const sharedClasses = `${baseClass} ${className} ${ptMoul.className}`;

	if (href) {
		return (
			<Link
				href={href}
				onClick={onClick}
				target={target}
				rel={rel}
				className={sharedClasses}
			>
				{children}
			</Link>
		);
	}

	return (
		<button onClick={onClick} className={sharedClasses}>
			{children}
		</button>
	);
}
