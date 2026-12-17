export interface ClassCapacity {
    classId: string;
    capacity: number;
}

/** Seats still open in a class, never below zero. */
export function openSeats(capacity: ClassCapacity, enrolled: number): number {
    return Math.max(0, capacity.capacity - enrolled);
}

export const MAX_CLASSES_PER_STUDENT = 6;
