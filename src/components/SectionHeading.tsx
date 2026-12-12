export function SectionTitle({
  id,
  navTitle,
  focusable,
  children,
  className = "",
}: {
  id: string;
  navTitle?: string;
  /** Allow programmatic focus (e.g. the "Skip GRID Chain" link). */
  focusable?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2 id={id} data-nav-title={navTitle} tabIndex={focusable ? -1 : undefined} className={`text-lg md:text-xl lg:text-2xl font-black tracking-tight mb-4 text-white ${className}`}>
      {children}
    </h2>
  );
}

export const sectionPadding = "px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16";
