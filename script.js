// The calendar changes at midnight in Ireland (Europe/Dublin).
// Add photos as photos/YYYY/MM-DD.jpg, e.g. photos/2027/01-01.jpg.
const PHOTO_START = "2026-12-09";
const image = document.getElementById("daily-photo");
const status = document.getElementById("status");

function irelandDateParts() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Dublin", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const get = type => parts.find(part => part.type === type).value;
  return { year: get("year"), month: get("month"), day: get("day") };
}

function showToday() {
  const { year, month, day } = irelandDateParts();
  const today = `${year}-${month}-${day}`;
  if (today < PHOTO_START) {
    status.textContent = "Your first photograph will appear on Christmas Day.";
    return;
  }

const src = `./photos/${year}/${month}-${day}.jpg`;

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


}

showToday();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}
