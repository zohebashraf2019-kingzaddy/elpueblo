/**
 * Opening hours, 24-hour clock, Reno time.
 * TO CONFIRM: Instagram and Facebook profiles say 6:00 AM–10:00 PM; captions on two
 * of the bakery's own posts say 5:30 AM–10:30 PM.
 */
type Day = { open: string; close: string } | null; // null = closed
const daily: Day = { open: "06:00", close: "22:00" };

export const timeZone = "America/Los_Angeles";
/** Sunday first */
export const weekly: Day[] = [daily, daily, daily, daily, daily, daily, daily];

/** Special days override the week. Example: "2027-01-01": null  or  { open: "08:00", close: "14:00" } */
export const holidays: Record<string, Day> = {};
