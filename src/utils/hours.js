export function getKolkataTimeStatus(now = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayPart = parts.find((part) => part.type === 'weekday');
  const hourPart = parts.find((part) => part.type === 'hour');
  const minutePart = parts.find((part) => part.type === 'minute');

  const todayName = weekdayPart ? weekdayPart.value : '';
  let hour = hourPart ? parseInt(hourPart.value, 10) : 0;
  if (hour === 24) {
    hour = 0;
  }
  const minute = minutePart ? parseInt(minutePart.value, 10) : 0;
  const totalMinutes = hour * 60 + minute;

  const openMinutes = 11 * 60;
  const closeMinutes = 23 * 60;
  const isOpen = totalMinutes >= openMinutes && totalMinutes < closeMinutes;

  return {
    isOpen,
    label: isOpen ? 'Open now · closes 11:00 PM' : 'Opens at 11:00 AM',
    todayName,
  };
}
