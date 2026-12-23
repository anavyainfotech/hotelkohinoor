export interface RoomPriceSummary {
  roomPrice: number;
  roomTotal: number;
  additionalGuestTotal: number;
  taxes: number;
  grandTotal: number;
}

const ROOM_CONFIGURATION: Record<
  string,
  { price: number; title?: string; guests?: string; description?: string; taxable: boolean; includesDriverRoom?: boolean; totalRooms?: number }
> = {
  "room-super-deluxe-ac": { price: 2499, guests: "2-3 Guests", description: "Premium air-conditioned room with a king bed, sofa seating, Wi-Fi, power backup, and an attached bathroom with a geyser.", taxable: true, includesDriverRoom: true, totalRooms: 2 },
  "room-deluxe-double-ac": { price: 1799, guests: "2-3 Guests", description: "Popular double AC room with an attached bathroom, geyser, Wi-Fi, tea and coffee, and a free bath kit.", taxable: true, includesDriverRoom: true, totalRooms: 2 },
  "room-standard-double-ac": { price: 1499, guests: "2-3 Guests", description: "Comfortable double AC room with an attached bathroom, geyser, Wi-Fi, and power backup.", taxable: true, includesDriverRoom: true, totalRooms: 5 },
  "room-standard-single-ac": { price: 1199, guests: "1-2 Guests", description: "Affordable single-bed AC room with an attached bathroom, geyser, Wi-Fi, and room service.", taxable: true, includesDriverRoom: true, totalRooms: 3 },
  "room-double-bed-non-ac": { price: 999, guests: "2-3 Guests", description: "Budget double-bed room with an air cooler, attached bathroom, Wi-Fi, and food service.", taxable: false, totalRooms: 5 },
  "room-single-bed-non-ac": { price: 599, guests: "1 Guest", description: "Economy single-bed room with an air cooler, attached bathroom, Wi-Fi, and food service.", taxable: false, totalRooms: 5 },
  "room-group-hall-room": { price: 3499, title: "Meeting Hall (20 Person)", guests: "15-20 Guests", description: "A private meeting space for business meetings and group gatherings. Contact the hotel to discuss availability and arrangements.", taxable: false },
  "room-driver-staff": { price: 400, taxable: false },
};

const UNIVERSAL_AMENITIES = ["Free Parking", "In-Room Food Service"];

export function normalizeRoom<T extends {
  id: string;
  price: number;
  title: string;
  guests: string;
  description: string;
  amenities: string[];
  totalRooms: number;
}>(
  room: T
): T & { price: number; title: string; guests: string; amenities: string[]; totalRooms: number } {
  const config = ROOM_CONFIGURATION[room.id];
  const amenities = config
    ? [...room.amenities, ...UNIVERSAL_AMENITIES]
    : room.amenities;
  if (config?.includesDriverRoom) amenities.push("Complimentary Driver / Staff Room");
  const publicAmenities = [...new Set(amenities)].filter(
    (amenity) => !/\brooms?\s*:\s*[\d#]|(?:rooms?|halls?|units?)\s*#?\s*\d{2,}/i.test(amenity)
  );
  const description = config?.description ?? (
    /(?:rooms?|hall|units?)\s*#?\s*\d{2,}/i.test(room.description)
      ? "Room details and allocation are provided after booking based on availability."
      : room.description
  );

  return {
    ...room,
    price: config?.price ?? room.price,
    title: config?.title ?? room.title,
    guests: config?.guests ?? room.guests,
    description,
    totalRooms: config?.totalRooms ?? room.totalRooms,
    amenities: publicAmenities,
  };
}

export function getRoomBasePrice(roomId: string, fallbackPrice: number): number {
  return ROOM_CONFIGURATION[roomId]?.price ?? fallbackPrice;
}

export function getRoomCapacity(roomId: string, fallbackCapacity: number): number {
  return ROOM_CONFIGURATION[roomId]?.totalRooms ?? fallbackCapacity;
}

export function calculateRoomPrice(
  roomId: string,
  roomPrice: number,
  nights: number,
  roomsCount: number,
  guestCount: number
): RoomPriceSummary {
  const roomTotal = roomPrice * nights * roomsCount;
  const twoGuestRooms = ["room-super-deluxe-ac", "room-deluxe-double-ac", "room-standard-double-ac",
    "room-double-bed-non-ac", "room-standard-single-ac"];
  const includedGuestsPerRoom = twoGuestRooms.includes(roomId) ? 2 : 1;
  const additionalGuestTotal = Math.max(guestCount - roomsCount * includedGuestsPerRoom, 0) * 250 * nights;
  const taxable = ROOM_CONFIGURATION[roomId]?.taxable ?? roomPrice > 1000;
  const taxes = taxable ? Math.round((roomTotal + additionalGuestTotal) * 0.05) : 0;

  return {
    roomPrice,
    roomTotal,
    additionalGuestTotal,
    taxes,
    grandTotal: roomTotal + additionalGuestTotal + taxes,
  };
}

export function isContactOnlyRoom(roomId: string): boolean {
  return [
    "room-group-hall-room",
    "group-hall-family-dormitory",
    "room-banquet-marriage-hall",
    "rooftop-banquet-marriage-hall",
  ].includes(roomId);
}
