"use client";

import * as React from "react";
import { Skeleton } from "@/components/skeleton";
import {
  CalendarCheck,
  CreditCard,
  DoorOpen,
  MessageSquareText,
  Users,
} from "lucide-react";
import type {
  AdminRoomItem,
  BlockedDateItem,
  ContactInquiryItem,
} from "@/lib/db";
import { DEFAULT_HOTEL_SETTINGS, type HotelSettings } from "@/lib/hotel-settings";

export type AdminSection = "overview" | "bookings" | "rooms" | "enquiries" | "settings";

interface OverviewData {
  confirmed_bookings: number;
  cancelled_bookings: number;
  pending_upi: number;
  arrivals_today: number;
  listed_rooms: number;
  total_rooms: number;
  new_inquiries: number;
  total_inquiries: number;
}

async function responseData<T>(response: Response): Promise<T & { error?: string }> {
  const data = await response.json() as T & { error?: string };
  if (!response.ok) throw new Error(data.error || "Request failed.");
  return data;
}

function PanelMessage({ error, notice }: { error: string; notice: string }) {
  return (
    <>
      {error && <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{error}</p>}
      {notice && <p className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">{notice}</p>}
    </>
  );
}

export function AdminOverview({ overview }: { overview: OverviewData }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {[
        { label: "Confirmed bookings", value: overview.confirmed_bookings, icon: CalendarCheck },
        { label: "Arrivals today", value: overview.arrivals_today, icon: Users },
        { label: "UPI awaiting verification", value: overview.pending_upi, icon: CreditCard },
        { label: "New enquiries", value: overview.new_inquiries, icon: MessageSquareText },
        { label: "Listed room types", value: `${overview.listed_rooms} / ${overview.total_rooms}`, icon: DoorOpen },
        { label: "Cancelled bookings", value: overview.cancelled_bookings, icon: CalendarCheck },
      ].map(({ label, value, icon: Icon }) => (
        <article key={label} className="border border-neutral-200 bg-white p-5">
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm text-neutral-500">{label}</p>
            <Icon size={18} className="text-neutral-500" strokeWidth={1.7} />
          </div>
          <p className="mt-4 text-3xl font-semibold tracking-tight">{value}</p>
        </article>
      ))}
      <div className="border border-neutral-200 bg-white p-5 sm:col-span-2 xl:col-span-4">
        <h2 className="text-sm font-semibold">Daily operations</h2>
        <p className="mt-2 text-sm text-neutral-600">
          Booking confirmations, guest changes and cancellations are managed under Bookings. Verify UPI transfers in your hotel account before marking them received.
        </p>
      </div>
    </div>
  );
}

export function AdminPanelSkeleton({ section }: { section: Exclude<AdminSection, "bookings"> }) {
  return (
    <div role="status" aria-label="Loading admin data">
      {section === "overview" ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="border border-neutral-200 bg-white p-5">
              <Skeleton className="h-4 w-32 max-w-full" />
              <Skeleton className="mt-4 h-9 w-16" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-5 border border-neutral-200 bg-white p-5">
          <Skeleton className="h-5 w-44 max-w-full" />
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="grid gap-3 border-t border-neutral-100 pt-4 sm:grid-cols-[2fr_1fr_1fr]">
              <Skeleton className="h-9" />
              <Skeleton className="h-9" />
              <Skeleton className="h-9" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function AdminControlPanel({ section }: { section: Exclude<AdminSection, "bookings"> }) {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");
  const [notice, setNotice] = React.useState("");
  const [overview, setOverview] = React.useState<OverviewData | null>(null);
  const [rooms, setRooms] = React.useState<AdminRoomItem[]>([]);
  const [blockedDates, setBlockedDates] = React.useState<BlockedDateItem[]>([]);
  const [inquiries, setInquiries] = React.useState<ContactInquiryItem[]>([]);
  const [settings, setSettings] = React.useState<HotelSettings>(DEFAULT_HOTEL_SETTINGS);
  const [savingId, setSavingId] = React.useState("");

  const reload = React.useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError("");
    try {
      if (section === "overview") {
        const data = await responseData<OverviewData>(
          await fetch("/api/admin/overview", { signal })
        );
        setOverview(data);
      } else if (section === "rooms") {
        const data = await responseData<{ rooms: AdminRoomItem[]; blockedDates: BlockedDateItem[] }>(
          await fetch("/api/admin/rooms?include=blocked-dates", { signal })
        );
        setRooms(data.rooms);
        setBlockedDates(data.blockedDates);
      } else if (section === "enquiries") {
        const data = await responseData<{ inquiries: ContactInquiryItem[] }>(
          await fetch("/api/admin/inquiries", { signal })
        );
        setInquiries(data.inquiries);
      } else {
        const data = await responseData<{ settings: HotelSettings }>(
          await fetch("/api/admin/settings", { signal })
        );
        setSettings(data.settings);
      }
    } catch (requestError) {
      if (!signal?.aborted) {
        setError(requestError instanceof Error ? requestError.message : "Could not load this section.");
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [section]);

  React.useEffect(() => {
    const controller = new AbortController();
    queueMicrotask(() => {
      if (!controller.signal.aborted) void reload(controller.signal);
    });
    return () => controller.abort();
  }, [reload]);

  const saveRoom = async (event: React.FormEvent<HTMLFormElement>, room: AdminRoomItem) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSavingId(room.id);
    setError("");
    setNotice("");
    try {
      await responseData(
        await fetch("/api/admin/rooms", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            roomId: room.id,
            price: Number(form.get("price")),
            totalRooms: Number(form.get("totalRooms")),
            isListed: form.get("isListed") === "on",
          }),
        })
      );
      setNotice(`${room.title} settings saved.`);
      await reload();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not save room settings.");
    } finally {
      setSavingId("");
    }
  };

  const addBlockedDates = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setError("");
    setNotice("");
    try {
      await responseData(
        await fetch("/api/admin/rooms/blocked-dates", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            roomId: form.get("roomId"),
            startDate: form.get("startDate"),
            endDate: form.get("endDate"),
            reason: form.get("reason"),
          }),
        })
      );
      formElement.reset();
      setNotice("Room dates blocked; new bookings will not be accepted for overlapping stays.");
      await reload();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not block these dates.");
    }
  };

  const removeBlockedDates = async (block: BlockedDateItem) => {
    if (!window.confirm("Remove this date block and reopen availability?")) return;
    setError("");
    setNotice("");
    try {
      await responseData(
        await fetch("/api/admin/rooms/blocked-dates", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: block.id }),
        })
      );
      setNotice("Availability reopened for this date range.");
      await reload();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not reopen these dates.");
    }
  };

  const updateInquiry = async (inquiry: ContactInquiryItem, status: ContactInquiryItem["status"]) => {
    setSavingId(inquiry.id);
    setError("");
    setNotice("");
    try {
      await responseData(
        await fetch("/api/admin/inquiries", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: inquiry.id, status }),
        })
      );
      setNotice(`Enquiry from ${inquiry.name} marked ${status.toLowerCase()}.`);
      await reload();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not update enquiry.");
    } finally {
      setSavingId("");
    }
  };

  const saveSettings = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const updatedSettings: HotelSettings = {
      email: String(form.get("email") ?? "").trim(),
      mobile: String(form.get("mobile") ?? "").trim(),
      landline: String(form.get("landline") ?? "").trim(),
      whatsappNumber: String(form.get("whatsappNumber") ?? "").trim(),
      address: String(form.get("address") ?? "").trim(),
      upiId: String(form.get("upiId") ?? "").trim(),
    };
    setError("");
    setNotice("");
    try {
      const data = await responseData<{ settings: HotelSettings }>(
        await fetch("/api/admin/settings", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedSettings),
        })
      );
      setSettings(data.settings);
      setNotice("Hotel settings saved. Public contact details and new UPI QR codes now use these values.");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not save hotel settings.");
    }
  };

  const changeAdminPassword = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setError("");
    setNotice("");
    setSavingId("password");
    try {
      const data = await responseData<{ message: string }>(
        await fetch("/api/admin/password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            currentPassword: form.get("currentPassword"),
            newPassword: form.get("newPassword"),
            confirmPassword: form.get("confirmPassword"),
          }),
        })
      );
      formElement.reset();
      setNotice(data.message);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not change the admin password.");
    } finally {
      setSavingId("");
    }
  };

  if (loading) return <AdminPanelSkeleton section={section} />;

  return (
    <div>
      <PanelMessage error={error} notice={notice} />

      {section === "overview" && overview && <AdminOverview overview={overview} />}

      {section === "rooms" && (
        <div className="space-y-6">
          <section className="border border-neutral-200 bg-white p-4 sm:p-6">
            <div className="mb-4">
              <h2 className="text-base font-semibold">Room rates and listing</h2>
              <p className="mt-1 text-xs text-neutral-500">Inventory cannot exceed the known physical room count. Hiding a room prevents new bookings; existing reservations are unchanged.</p>
            </div>
            <div className="divide-y divide-neutral-200">
              {rooms.map((room) => (
                <form key={room.id} onSubmit={(event) => saveRoom(event, room)} className="grid gap-3 py-4 sm:grid-cols-[minmax(0,1fr)_120px_120px_auto] sm:items-end">
                  <div className="min-w-0">
                    <p className="font-medium">{room.title}</p>
                    <p className="mt-1 text-xs text-neutral-500">{room.type} · {room.slug}</p>
                  </div>
                  <label className="text-xs text-neutral-600">
                    Rate (₹)
                    <input name="price" type="number" min="0" max="10000000" required defaultValue={room.price} className="mt-1 w-full rounded-md border border-neutral-300 px-2.5 py-2 text-sm text-neutral-900" />
                  </label>
                  <label className="text-xs text-neutral-600">
                    Units
                    <input name="totalRooms" type="number" min="0" max="1000" required defaultValue={room.totalRooms} className="mt-1 w-full rounded-md border border-neutral-300 px-2.5 py-2 text-sm text-neutral-900" />
                  </label>
                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <label className="flex items-center gap-2 text-xs text-neutral-600">
                      <input name="isListed" type="checkbox" defaultChecked={room.isListed} />
                      Listed
                    </label>
                    <button disabled={savingId === room.id} className="rounded-md border border-neutral-300 px-3 py-2 text-xs font-semibold hover:bg-neutral-50 disabled:opacity-50">
                      {savingId === room.id ? "Saving…" : "Save"}
                    </button>
                  </div>
                </form>
              ))}
            </div>
          </section>

          <section className="border border-neutral-200 bg-white p-4 sm:p-6">
            <h2 className="text-base font-semibold">Block dates for maintenance or closure</h2>
            <p className="mt-1 text-xs text-neutral-500">Date ranges use check-in inclusive and check-out exclusive. A block closes the entire room type for overlapping stays.</p>
            <form onSubmit={addBlockedDates} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <label className="text-xs text-neutral-600 sm:col-span-2 lg:col-span-1">
                Room type
                <select name="roomId" required className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-2.5 py-2 text-sm">
                  {rooms.map((room) => <option key={room.id} value={room.id}>{room.title}</option>)}
                </select>
              </label>
              <label className="text-xs text-neutral-600">
                Start date
                <input name="startDate" type="date" required className="mt-1 w-full rounded-md border border-neutral-300 px-2.5 py-2 text-sm" />
              </label>
              <label className="text-xs text-neutral-600">
                End date (exclusive)
                <input name="endDate" type="date" required className="mt-1 w-full rounded-md border border-neutral-300 px-2.5 py-2 text-sm" />
              </label>
              <label className="text-xs text-neutral-600">
                Reason (optional)
                <input name="reason" maxLength={200} className="mt-1 w-full rounded-md border border-neutral-300 px-2.5 py-2 text-sm" />
              </label>
              <button className="self-end rounded-md bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-neutral-700">Block dates</button>
            </form>
            <div className="mt-5 divide-y divide-neutral-200 border-t border-neutral-200">
              {blockedDates.length === 0 ? (
                <p className="py-4 text-sm text-neutral-500">No date blocks set.</p>
              ) : blockedDates.map((block) => (
                <div key={block.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                  <div>
                    <p className="font-medium">{rooms.find((room) => room.id === block.roomId)?.title ?? block.roomId}</p>
                    <p className="mt-0.5 text-xs text-neutral-500">{block.startDate} to {block.endDate} (exclusive){block.reason ? ` · ${block.reason}` : ""}</p>
                  </div>
                  <button type="button" onClick={() => removeBlockedDates(block)} className="text-xs font-semibold text-red-700 underline underline-offset-2">Reopen dates</button>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {section === "enquiries" && (
        <section className="divide-y divide-neutral-200 border border-neutral-200 bg-white px-4 sm:px-6">
          {inquiries.length === 0 ? (
            <p className="py-10 text-center text-sm text-neutral-500">No website enquiries recorded yet.</p>
          ) : inquiries.map((inquiry) => (
            <article key={inquiry.id} className="grid gap-3 py-5 sm:grid-cols-[minmax(0,1fr)_160px]">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold">{inquiry.name}</h2>
                  <span className="rounded-full border border-neutral-200 px-2 py-0.5 text-[10px] uppercase tracking-wide text-neutral-500">{inquiry.status}</span>
                  <span className="text-xs text-neutral-400">{new Date(inquiry.createdAt).toLocaleString("en-IN")}</span>
                </div>
                <p className="mt-1 text-sm font-medium">{inquiry.subject}</p>
                <p className="mt-2 whitespace-pre-wrap text-sm text-neutral-600">{inquiry.message}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                  <a href={`tel:${inquiry.phone}`} className="underline underline-offset-2">{inquiry.phone}</a>
                  {inquiry.email && <a href={`mailto:${inquiry.email}`} className="underline underline-offset-2">{inquiry.email}</a>}
                </div>
              </div>
              <label className="text-xs text-neutral-500">
                Follow-up status
                <select
                  value={inquiry.status}
                  disabled={savingId === inquiry.id}
                  onChange={(event) => void updateInquiry(inquiry, event.target.value as ContactInquiryItem["status"])}
                  className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-2.5 py-2 text-sm text-neutral-800 disabled:opacity-50"
                >
                  <option value="NEW">New</option>
                  <option value="CONTACTED">Contacted</option>
                  <option value="CLOSED">Closed</option>
                </select>
              </label>
            </article>
          ))}
        </section>
      )}

      {section === "settings" && (
        <div className="w-full space-y-5">
          <form onSubmit={saveSettings} className="border border-neutral-200 bg-white p-4 sm:p-6">
            <h2 className="text-base font-semibold">Public hotel contact and payment details</h2>
            <p className="mt-1 text-xs text-neutral-500">Saved values are used on public contact surfaces and newly generated UPI QR codes.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {([
                ["email", "Public email", "email"],
                ["mobile", "Mobile / support phone", "tel"],
                ["landline", "Front desk landline", "tel"],
                ["whatsappNumber", "WhatsApp number (country code, digits only)", "text"],
                ["upiId", "UPI ID", "text"],
              ] as const).map(([name, label, type]) => (
                <label key={name} className="text-xs font-medium text-neutral-600">
                  {label}
                  <input name={name} type={type} required defaultValue={settings[name]} className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2.5 text-sm text-neutral-900" />
                </label>
              ))}
              <label className="text-xs font-medium text-neutral-600 sm:col-span-2">
                Hotel address
                <textarea name="address" rows={3} required defaultValue={settings.address} className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2.5 text-sm text-neutral-900" />
              </label>
            </div>
            <button className="mt-5 rounded-md bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-neutral-700">Save settings</button>
          </form>

          <form onSubmit={changeAdminPassword} className="border border-neutral-200 bg-white p-4 sm:p-6">
            <h2 className="text-base font-semibold">Change admin password</h2>
            <p className="mt-1 text-xs text-neutral-500">Enter your current password and choose a new password of at least 16 characters.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-medium text-neutral-600 sm:col-span-2">
                Current password
                <input name="currentPassword" type="password" autoComplete="current-password" maxLength={128} required className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2.5 text-sm text-neutral-900" />
              </label>
              <label className="text-xs font-medium text-neutral-600">
                New password
                <input name="newPassword" type="password" autoComplete="new-password" minLength={16} maxLength={128} required className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2.5 text-sm text-neutral-900" />
              </label>
              <label className="text-xs font-medium text-neutral-600">
                Confirm new password
                <input name="confirmPassword" type="password" autoComplete="new-password" minLength={16} maxLength={128} required className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2.5 text-sm text-neutral-900" />
              </label>
            </div>
            <button disabled={savingId === "password"} className="mt-5 rounded-md bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-neutral-700 disabled:opacity-50">
              {savingId === "password" ? "Changing…" : "Change password"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
