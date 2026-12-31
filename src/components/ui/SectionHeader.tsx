import React from "react";
import Link from "next/link";
import { LucideIcon, ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  icon?: LucideIcon;
  action?: {
    label: string;
    href: string;
  };
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, icon: Icon, action }) => {
  return (
    <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between mb-5 sm:mb-6 pb-3 border-b border-gray-200 dark:border-gray-700">
      {/* Title with Icon */}
      <div className="flex min-w-0 items-center gap-2">
        {Icon && (
          <div className="shrink-0 p-1.5 rounded-md bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400">
            <Icon size={18} aria-hidden="true" />
          </div>
        )}
        <h2 className="font-mono text-lg sm:text-base leading-snug font-semibold text-gray-800 dark:text-gray-200">
          {title}
        </h2>
      </div>

      {/* Action Link */}
      {action && (
        <Link
          href={action.href}
          className="inline-flex min-h-10 sm:min-h-0 items-center gap-1 text-sm transition-all duration-300 font-sans
            text-gray-600 hover:text-cyan-600 focus:text-cyan-600 
            dark:text-gray-400 dark:hover:text-cyan-400 dark:focus:text-cyan-400
            group"
          aria-label={`Navigate to ${action.label}`}
        >
          <span>{action.label}</span>
          <ArrowRight size={14} className="shrink-0 transform group-hover:translate-x-1 transition-transform duration-300" />
        </Link>
      )}
    </div>
  );
};

export default SectionHeader;