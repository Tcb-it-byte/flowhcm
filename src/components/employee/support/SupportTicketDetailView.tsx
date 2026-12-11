"use client";

import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import { supportTicketStatusStyles } from "@/data/employee-support";
import { supportTicketDetail } from "@/data/employee-support-ticket";

type SupportTicketDetailViewProps = {
  ticketId: string;
};

export function SupportTicketDetailView({
  ticketId,
}: SupportTicketDetailViewProps) {
  const ticket =
    ticketId === supportTicketDetail.id
      ? supportTicketDetail
      : {
          ...supportTicketDetail,
          id: ticketId,
          title: `Ticket ${ticketId}`,
        };

  return (
    <>
      <TopBar page="Ticket" />
      <PageHeading
        title={ticket.title}
        actions={
          <>
            <button
              type="button"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Reopen
            </button>
            <Link
              href="/employee/support"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Back
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-[minmax(0,1.55fr)_minmax(260px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[14px] font-semibold text-[#1a1a1a]">
            {ticket.subject}
          </h2>

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-[#ececec] px-2.5 py-0.5 text-[11px] font-semibold text-[#616161]">
              {ticket.category}
            </span>
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${supportTicketStatusStyles[ticket.status]}`}
            >
              {ticket.status}
            </span>
          </div>

          <div className="mt-5 space-y-3">
            {ticket.messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.side === "you" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[92%] rounded-[4px] px-3.5 py-2.5 sm:max-w-[78%] ${
                    message.side === "you"
                      ? "bg-[#f3ecd0]"
                      : "bg-[#f0efea]"
                  }`}
                >
                  <p className="text-[11px] font-semibold text-muted">
                    {message.meta}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#1a1a1a]">
                    {message.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <form
            className="mt-5 space-y-3"
            onSubmit={(e) => e.preventDefault()}
          >
            <textarea
              rows={3}
              placeholder="Write a reply"
              className="w-full resize-y rounded-[4px] border border-card-border bg-white px-3 py-2.5 text-[13px] text-[#1a1a1a] outline-none placeholder:text-muted-light focus:border-accent"
            />
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="submit"
                className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
              >
                Send reply
              </button>
              <button
                type="button"
                className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
              >
                Attach file
              </button>
            </div>
          </form>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Details</h2>
          <ul className="mt-3">
            <li className="flex items-center justify-between gap-3 border-b border-card-border py-3 text-[12.5px]">
              <span className="text-muted">Ticket ID</span>
              <span className="font-semibold text-[#1a1a1a]">{ticket.id}</span>
            </li>
            <li className="flex items-center justify-between gap-3 border-b border-card-border py-3 text-[12.5px]">
              <span className="text-muted">Assigned HR</span>
              <span className="font-semibold text-[#1a1a1a]">
                {ticket.assignedHr}
              </span>
            </li>
            <li className="flex items-center justify-between gap-3 border-b border-card-border py-3 text-[12.5px]">
              <span className="text-muted">Last update</span>
              <span className="font-semibold text-[#1a1a1a]">
                {ticket.lastUpdate}
              </span>
            </li>
            <li className="flex items-center justify-between gap-3 py-3 text-[12.5px]">
              <span className="text-muted">Attachments</span>
              <span className="font-semibold text-[#1a1a1a]">
                {ticket.attachments}
              </span>
            </li>
          </ul>
          <p className="mt-2 text-[11.5px] leading-relaxed text-muted">
            {ticket.note}
          </p>
        </section>
      </div>
    </>
  );
}
