const PHYSICAL_ROOMS_BY_CATEGORY: Record<string, readonly string[]> = {
  "room-super-deluxe-ac": ["109", "112"],
  "room-deluxe-double-ac": ["110", "111"],
  "room-standard-double-ac": ["101", "113", "114", "204", "208"],
  "room-standard-single-ac": ["103", "115", "207"],
  "room-double-bed-non-ac": ["102", "104", "108", "205", "210"],
  "room-single-bed-non-ac": ["105", "106", "107", "203", "209"],
};

interface ExistingRoomBooking {
  roomsCount: number;
  assignedRoomNumbers: string[];
}

export function getPhysicalRoomNumbers(roomId: string): readonly string[] {
  return PHYSICAL_ROOMS_BY_CATEGORY[roomId] ?? [];
}

export function assignPhysicalRooms(
  roomId: string,
  requestedCount: number,
  existingBookings: ExistingRoomBooking[],
  activeHolds: number,
  outOfService: readonly string[] = []
): string[] | undefined {
  const inventory = getPhysicalRoomNumbers(roomId);
  if (!inventory.length || requestedCount < 1) return undefined;

  const taken = new Set(outOfService);
  let unassigned = activeHolds;
  for (const booking of existingBookings) {
    const assigned = new Set(booking.assignedRoomNumbers.filter((number) => inventory.includes(number)));
    for (const number of assigned) taken.add(number);
    unassigned += Math.max(booking.roomsCount - assigned.size, 0);
  }

  const available = inventory.filter((number) => !taken.has(number));
  if (available.length < unassigned + requestedCount) return undefined;
  return available.slice(unassigned, unassigned + requestedCount);
}
