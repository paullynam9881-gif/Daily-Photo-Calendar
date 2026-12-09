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

  const extensions = ["jpg", "jpeg", "png"];
  const tryExtension = index => {
    if (index >= extensions.length) {
      image.hidden = true;
      status.hidden = false;
      status.textContent = "Today's photograph isn't available yet. Please check back later.";
      return;
    }
    const src = `./photos/${year}/${month}-${day}.${extensions[index]}`;
    const testImage = new Image();
    testImage.onload = () => {
      image.src = src;
      image.hidden = false;
      status.hidden = true;
    };
    testImage.onerror = () => tryExtension(index + 1);
    testImage.src = src;
  }; 
  tryExtension(0);
}

showToday();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}
