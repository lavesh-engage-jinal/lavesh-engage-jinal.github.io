export const event = {
  couple: ["Lavesh", "Jinal"] as const,
  dayName: "Monday",
  dateLong: "18 January 2027",
  time: "11 AM – 3 PM",
  // 11:00 India Standard Time (UTC+5:30)
  startUtc: Date.UTC(2027, 0, 18, 5, 30),
  calendarDates: "20270118T053000Z/20270118T093000Z",
  venue: "Tirupati Banquet Hall",
  address: [
    "Tirupati Heights, Shri Maheshwari Bhawan Rd,",
    "near Fire Brigade, Bhayandar West,",
    "Mira Bhayandar, Maharashtra 401101",
  ],
  mapsQuery: "Tirupati Banquet Hall, Bhayandar West",
  hashtag: "#JINGOTHISLAV",
};

export const fullAddress = `${event.venue}, ${event.address.join(" ")}`;

export const calendarUrl =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  `&text=${encodeURIComponent("Lavesh & Jinal Engagement")}` +
  `&dates=${event.calendarDates}` +
  `&location=${encodeURIComponent(fullAddress)}` +
  `&details=${encodeURIComponent(`Engagement celebration of Lavesh and Jinal. ${event.hashtag}`)}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.mapsQuery)}`;
