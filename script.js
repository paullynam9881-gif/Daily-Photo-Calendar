
// The calendar changes at midnight in Ireland.
const PHOTO_START = "2026-12-09";

const image = document.getElementById("daily-photo");
const status = document.getElementById("status");

function irelandDate() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Dublin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const get = type => parts.find(part => part.type === type).value;

  return `${get("year")}-${get("month")}-${get("day")}`;
}

function daysSinceStart(date) {
  const [year, month, day] = date.split("-").map(Number);
  const [startYear, startMonth, startDay] = PHOTO_START.split("-").map(Number);

  const current = Date.UTC(year, month - 1, day);
  const start = Date.UTC(startYear, startMonth - 1, startDay);

  return Math.floor((current - start) / 86400000);
}

async function showToday() {
  const today = irelandDate();
  const dayIndex = daysSinceStart(today);

  if (dayIndex < 0) {
    status.textContent = "Your first photograph isn't available yet.";
    return;
  }

  try {
    const response = await fetch("./photos.json", {
      cache: "no-store"
    });

    if (!response.ok) throw new Error("Photo list unavailable");

    const photos = await response.json();

    if (!Array.isArray(photos) || photos.length === 0) {
      throw new Error("No photographs found");
    }

    // Modulo allows us to test with one photo.
    // With 400 photos and 372 calendar days, none will repeat.
    const photoIndex = dayIndex % photos.length;
    const src = `./photos/${photos[photoIndex]}`;

    image.onload = () => {
      image.hidden = false;
      status.hidden = true;
    };

    image.onerror = () => {
      image.hidden = true;
      status.hidden = false;
      status.textContent = "Today's photograph isn't available yet. Please check back later.";
    };

    image.src = src;

  } catch (error) {
    image.hidden = true;
    status.hidden = false;
    status.textContent = "The photographs couldn't be loaded. Please try again later.";
  }
}

showToday();

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}
