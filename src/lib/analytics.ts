type AnalyticsEvent =
  | "phone_click"
  | "whatsapp_click"
  | "get_directions"
  | "view_room"
  | "check_availability"
  | "begin_checkout"
  | "generate_lead"
  | "banquet_enquiry"
  | "booking_confirmed";

export function trackEvent(event: AnalyticsEvent, roomId?: string) {
  const analytics = window as Window & { dataLayer?: unknown[] };
  (analytics.dataLayer ??= []).push(roomId ? { event, room_id: roomId } : { event });
}
