import type { DirectoryScreenLayoutProps } from "./types";

export function DirectoryScreenLayout({
  title,
  description,
  discovery,
  list,
}: DirectoryScreenLayoutProps): React.ReactNode {
  return (
    <section className="mx-auto w-full max-w-[83rem] px-5 pt-6.5 pb-16 sm:px-6 md:pt-11 lg:px-8">
      <header className="mb-7 md:mb-9">
        <h1 className="font-display text-[1.9375rem]/[1.22] font-semibold tracking-[-0.036em] md:text-[2.875rem]/[1.15]">
          {title}
        </h1>
        <p className="mt-3 text-[0.9375rem]/[1.45] text-muted-foreground md:text-lg/[1.45]">
          {description}
        </p>
      </header>

      {discovery}
      {list}
    </section>
  );
}
