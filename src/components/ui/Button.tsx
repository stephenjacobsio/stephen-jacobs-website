"use client";

import React from "react";
import Link from "next/link";
import { Github, ExternalLink } from "lucide-react";

const icons = { Github, ExternalLink };
type IconName = keyof typeof icons;
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary: "bg-cyan-600 text-white hover:bg-cyan-700 focus:ring-cyan-500",
        secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-500 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600",
        outline: "bg-transparent border border-gray-300 hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-800 dark:text-gray-200",
        ghost: "bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-gray-200",
        link: "bg-transparent underline-offset-4 hover:underline text-cyan-600 dark:text-cyan-400 hover:bg-transparent",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10",
      },
      fullWidth: {
        true: "w-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
  leftIconName?: IconName;
  rightIconName?: IconName;
  isLoading?: boolean;
  isExternal?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      href,
      leftIconName,
      rightIconName,
      isLoading,
      isExternal,
      children,
      ...props
    },
    ref
  ) => {
    const LeftIcon = leftIconName ? icons[leftIconName] : null;
    const RightIcon = rightIconName ? icons[rightIconName] : null;
    const classes = buttonVariants({ variant, size, fullWidth, className });
    const content = (
      <>
        {isLoading ? (
          <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-white" />
        ) : LeftIcon ? (
          <LeftIcon className="mr-2 h-4 w-4" aria-hidden="true" />
        ) : null}
        {children}
        {RightIcon && !isLoading && (
          <RightIcon className="ml-2 h-4 w-4" aria-hidden="true" />
        )}
      </>
    );

    if (href) {
      return (
        <Link href={href} className={classes}
          {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {content}
        </Link>
      );
    }

    return <button ref={ref} className={classes} {...props}>{content}</button>;
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
