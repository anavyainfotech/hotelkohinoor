const PHYSICAL_ROOMS_BY_CATEGORY: Record<string, readonly string[]> = {
  "room-super-deluxe-ac": ["112"],
  "room-deluxe-double-ac": ["109", "110", "111"],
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
  activeHolds: number
): string[] | undefined {
  const inventory = getPhysicalRoomNumbers(roomId);
  if (!inventory.length || requestedCount < 1) return undefined;

  const available = new Set(inventory);
  for (const booking of existingBookings) {
    let assignedCount = 0;
    for (const roomNumber of booking.assignedRoomNumbers) {
      if (available.delete(roomNumber)) assignedCount += 1;
    }

    const unassignedCount = Math.max(booking.roomsCount - assignedCount, 0);
    for (let index = 0; index < unassignedCount; index += 1) {
      const nextRoom = inventory.find((roomNumber) => available.has(roomNumber));
      if (nextRoom) available.delete(nextRoom);
    }
  }

  for (let index = 0; index < activeHolds; index += 1) {
    const nextRoom = inventory.find((roomNumber) => available.has(roomNumber));
    if (nextRoom) available.delete(nextRoom);
  }

  const assigned: string[] = [];
  for (const roomNumber of inventory) {
    if (available.has(roomNumber)) {
      assigned.push(roomNumber);
      if (assigned.length === requestedCount) return assigned;
    }
  }

  return undefined;
}
