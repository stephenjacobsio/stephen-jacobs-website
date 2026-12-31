import React from "react";

interface TerminalWindowProps {
  children: React.ReactNode;
  title?: string;
  path?: string;
  className?: string;
}

const TerminalWindow: React.FC<TerminalWindowProps> = ({
  children,
  title = "Stephen Jacobs",
  path = "~/stephen",
  className = "",
}) => {
  return (
    <div
      className={`rounded-xl border shadow-xl overflow-hidden transition-all duration-300 
        bg-white border-gray-200 dark:bg-gray-800 dark:border-gray-700 ${className}`}
    >
      {/* Terminal header */}
      <div
        className={`flex min-w-0 items-center justify-between gap-2 px-3 sm:px-4 py-3 border-b
          bg-gray-100 border-gray-200 dark:bg-gray-900 dark:border-gray-700`}
      >
        {/* Traffic light buttons and path */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          {/* Traffic light buttons */}
          <div className="flex shrink-0 gap-1.5 sm:gap-2" aria-hidden="true">
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors duration-200"></div>
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors duration-200"></div>
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors duration-200"></div>
          </div>
          {/* Current path */}
          <div
            className="font-mono text-xs sm:text-sm min-w-0 break-words pl-2 sm:pl-3 border-l text-gray-600 border-gray-300 dark:text-gray-400 dark:border-gray-700"
            aria-label="Terminal path"
          >
            {path}
          </div>
        </div>

        {/* Terminal title */}
        {title && (
          <div
            className="hidden sm:block shrink-0 font-mono text-sm text-gray-600 dark:text-gray-400"
            aria-label="Terminal title"
          >
            {title}
          </div>
        )}
      </div>

      {/* Terminal content */}
      <div className="min-w-0 p-3 sm:p-5 md:p-6 font-mono text-gray-800 dark:text-gray-200">
        {children}
      </div>
    </div>
  );
};

export default TerminalWindow;