"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { PageHeader } from "@/components/super-admin/PageHeader";
import {
  alertSettingCategories,
  getNotificationDetail,
  notificationSettingsNote,
  notifications as initialNotifications,
  type AlertSettingCategory,
  type NotificationDetail,
  type NotificationItem,
} from "@/data/notifications";

const tabs = ["All", "Unread", "Settings"] as const;
type Tab = (typeof tabs)[number];

type AlertChannelSettings = Record<
  AlertSettingCategory,
  { email: boolean; inApp: boolean }
>;

const unreadOverrides = new Map<string, boolean>();

function readNotifications() {
  return initialNotifications.map((item) =>
    unreadOverrides.has(item.id)
      ? { ...item, unread: unreadOverrides.get(item.id) === true }
      : item,
  );
}

function markNotificationUnread(id: string) {
  unreadOverrides.set(id, true);
}

function createDefaultAlertSettings(): AlertChannelSettings {
  return Object.fromEntries(
    alertSettingCategories.map((category) => [
      category,
      { email: true, inApp: true },
    ]),
  ) as AlertChannelSettings;
}

function CategoryBadge({
  category,
  unread,
}: {
  category: NotificationItem["category"];
  unread: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-[4px] px-2 py-0.5 text-[11px] font-semibold ${
        unread
          ? "bg-[#e8dfb8] text-[#6b5f1a]"
          : "bg-[#f5f0d8] text-[#7a6b1a]"
      }`}
    >
      {category}
    </span>
  );
}

function AlertSettingsCard({
  title,
  note,
  settings,
  onChange,
}: {
  title: string;
  note?: string;
  settings: AlertChannelSettings;
  onChange: (
    category: AlertSettingCategory,
    channel: "email" | "inApp",
    checked: boolean,
  ) => void;
}) {
  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
        {title}
      </h2>
      <ul className="mt-1">
        {alertSettingCategories.map((category, index) => {
          const last = index === alertSettingCategories.length - 1;
          const row = settings[category];
          return (
            <li
              key={category}
              className={`flex items-center justify-between gap-3 py-3 ${
                last ? "" : "border-b border-card-border"
              }`}
            >
              <span className="whitespace-nowrap text-[13px] font-semibold text-[#1a1a1a]">
                {category}
              </span>
              <div className="flex shrink-0 items-center gap-4">
                <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap text-[12.5px] text-[#1a1a1a]">
                  <input
                    type="checkbox"
                    checked={row.email}
                    onChange={(e) =>
                      onChange(category, "email", e.target.checked)
                    }
                    className="h-4 w-4 accent-[var(--accent)]"
                  />
                  Email
                </label>
                <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap text-[12.5px] text-[#1a1a1a]">
                  <input
                    type="checkbox"
                    checked={row.inApp}
                    onChange={(e) =>
                      onChange(category, "inApp", e.target.checked)
                    }
                    className="h-4 w-4 accent-[var(--accent)]"
                  />
                  In-app
                </label>
              </div>
            </li>
          );
        })}
      </ul>
      {note ? (
        <p className="mt-1 border-t border-card-border pt-3 text-[12px] text-muted-light">
          {note}
        </p>
      ) : null}
    </section>
  );
}

function NotificationsList({ items }: { items: NotificationItem[] }) {
  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
        All Notifications
      </h2>
      <ul className="mt-1">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          const detail = getNotificationDetail(item.id);
          const rowClass = `flex items-start gap-3 py-3.5 ${
            last ? "" : "border-b border-card-border"
          }`;
          const body = (
            <>
              <span
                className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                  item.unread ? "bg-accent" : "bg-[#c8c8c0]"
                }`}
                aria-hidden
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <CategoryBadge category={item.category} unread={item.unread} />
                  <p
                    className={`text-[13px] ${
                      item.unread
                        ? "font-semibold text-[#1a1a1a]"
                        : "font-medium text-[#4a4a4a]"
                    }`}
                  >
                    {item.message}
                  </p>
                </div>
              </div>
              <span className="shrink-0 pt-0.5 text-[12px] text-muted">
                {item.time}
              </span>
            </>
          );

          return (
            <li key={item.id}>
              {detail ? (
                <Link
                  href={`/super-admin/notifications/${item.id}`}
                  className={`${rowClass} transition-colors hover:bg-[#fafaf7]`}
                >
                  {body}
                </Link>
              ) : (
                <div className={rowClass}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function DetailRow({
  label,
  value,
  last = false,
}: {
  label: string;
  value: ReactNode;
  last?: boolean;
}) {
  return (
    <div
      className={`flex items-start justify-between gap-4 py-[11px] ${
        last ? "" : "border-b border-card-border"
      }`}
    >
      <dt className="shrink-0 text-[12.5px] text-muted">{label}</dt>
      <dd className="min-w-0 max-w-[520px] text-right text-[13px] font-semibold text-[#1a1a1a]">
        {value}
      </dd>
    </div>
  );
}

export function NotificationDetailView({
  detail,
}: {
  detail: NotificationDetail;
}) {
  return (
    <>
      <PageHeader
        title="Notification Detail"
        subtitle={
          <span>
            <Link
              href="/super-admin/notifications"
              className="hover:text-[#1a1a1a]"
            >
              Notifications
            </Link>
            {` / ${detail.category}`}
          </span>
        }
        actions={
          <button
            type="button"
            onClick={() => markNotificationUnread(detail.id)}
            className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
          >
            Mark as unread
          </button>
        }
      />

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          {detail.title}
        </h2>
        <dl className="mt-1">
          <DetailRow label="Category" value={detail.category} />
          <DetailRow label="Received" value={detail.received} />
          <DetailRow label="Message" value={detail.message} />
          <DetailRow
            label="Related record"
            last
            value={
              <Link
                href={detail.relatedHref}
                className="text-accent hover:text-accent-hover"
              >
                {detail.relatedLabel}
              </Link>
            }
          />
        </dl>
      </section>
    </>
  );
}

export function NotificationsView() {
  const [activeTab, setActiveTab] = useState<Tab>("All");
  const [items, setItems] = useState(readNotifications);
  const [settings, setSettings] = useState(createDefaultAlertSettings);

  const visibleItems = useMemo(() => {
    if (activeTab === "Unread") {
      return items.filter((item) => item.unread);
    }
    return items;
  }, [activeTab, items]);

  function markAllAsRead() {
    setItems((prev) =>
      prev.map((item) => {
        unreadOverrides.set(item.id, false);
        return { ...item, unread: false };
      }),
    );
  }

  function updateSetting(
    category: AlertSettingCategory,
    channel: "email" | "inApp",
    checked: boolean,
  ) {
    setSettings((prev) => ({
      ...prev,
      [category]: { ...prev[category], [channel]: checked },
    }));
  }

  const settingsTab = activeTab === "Settings";

  return (
    <>
      <PageHeader
        title={settingsTab ? "Notification Settings" : "Notifications"}
        subtitle={
          settingsTab
            ? "Email and in-app alerts per category"
            : "Useful alerts only; no routine check-in noise"
        }
        actions={
          settingsTab ? (
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              Save
            </button>
          ) : (
            <button
              type="button"
              onClick={markAllAsRead}
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              Mark all as read
            </button>
          )
        }
      />

      <div className="border-b border-card-border">
        <nav className="flex flex-wrap gap-x-5 gap-y-0">
          {tabs.map((tab) => {
            const active = tab === activeTab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative pb-2.5 pt-0.5 text-[13px] transition-colors ${
                  active
                    ? "font-semibold text-[#1a1a1a]"
                    : "font-medium text-muted hover:text-[#1a1a1a]"
                }`}
              >
                {tab}
                {active ? (
                  <span className="absolute inset-x-0 -bottom-px h-[2px] bg-accent" />
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-3 pb-2">
        {settingsTab ? (
          <AlertSettingsCard
            title="Alerts"
            note={notificationSettingsNote}
            settings={settings}
            onChange={updateSetting}
          />
        ) : (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(360px,400px)]">
            <NotificationsList items={visibleItems} />
            <AlertSettingsCard
              title="Alert Settings"
              settings={settings}
              onChange={updateSetting}
            />
          </div>
        )}
      </div>
    </>
  );
}
