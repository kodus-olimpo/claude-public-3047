export function isWeekend(date: Date): boolean {
    const day = date.getDay();
    return day === 0 || day === 6;
}

/**
 * Number of school days (Monday to Friday) between two dates, inclusive.
 */
export function schoolDaysBetween(start: Date, end: Date): number {
    let count = 0;
    const current = new Date(start);
    while (current <= end) {
        if (!isWeekend(current)) count += 1;
        current.setDate(current.getDate() + 1);
    }
    return count;
}
