export interface BeachActivity {
  label: string;
  icon: string;
}

/** Keyed by destination slug from holidays.ts. Four activities each fill the mosaic. */
export const beachActivities: Record<string, BeachActivity[]> = {
  "yona-beach-club-phuket": [
    { label: "Beach club relaxing", icon: "🌴" },
    { label: "Sunset views", icon: "🌅" },
    { label: "Swimming", icon: "🏊" },
    { label: "Food & drinks", icon: "🍹" },
  ],
  australia: [
    { label: "Surfing", icon: "🏄" },
    { label: "Snorkelling & diving", icon: "🤿" },
    { label: "Coastal walks", icon: "🥾" },
    { label: "Boat cruises", icon: "⛵" },
  ],
  "jeju-island": [
    { label: "Coastal walks", icon: "🥾" },
    { label: "Swimming", icon: "🏊" },
    { label: "Scenic drives", icon: "🚗" },
    { label: "Hiking", icon: "⛰️" },
  ],
  seychelles: [
    { label: "Snorkelling", icon: "🤿" },
    { label: "Island hopping", icon: "⛵" },
    { label: "Beach relaxation", icon: "🏖️" },
    { label: "Nature walks", icon: "🥾" },
  ],
  maldives: [
    { label: "Snorkelling", icon: "🤿" },
    { label: "Diving", icon: "🐠" },
    { label: "Sunset cruises", icon: "🌅" },
    { label: "Beach relaxation", icon: "🏝️" },
  ],
};