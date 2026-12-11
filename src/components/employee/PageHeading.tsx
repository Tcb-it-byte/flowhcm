import { ReactNode } from "react";

type PageHeadingProps = {
  title: string;
  actions?: ReactNode;
  badge?: ReactNode;
};

export function PageHeading({ title, actions, badge }: PageHeadingProps) {
  return (
    <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
      <div className="flex min-w-0 flex-wrap items-center gap-2.5">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          {title}
        </h1>
        {badge}
      </div>
      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
      ) : null}
    </header>
  );
}
