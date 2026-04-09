const bookingData = JSON.parse(localStorage.getItem("amsBooking")) || {};

const routeBadge = document.getElementById("routeBadge");
const vanTypeBadge = document.getElementById("vanTypeBadge");
const continueBtn = document.getElementById("continueBtn");

const selectedVehicle = bookingData.vehicle || "AC Van 01";
vanTypeBadge.textContent = selectedVehicle;

if (bookingData.service === "home-airport") {
  routeBadge.textContent = `${bookingData.pickupLocation || "Home"} to Airport`;
} else {
  routeBadge.textContent = `Airport to ${bookingData.dropLocation || "Home"}`;
}

continueBtn.addEventListener("click", () => {
  bookingData.vehicle = selectedVehicle;
  bookingData.seatPrice = 2500;
  localStorage.setItem("amsBooking", JSON.stringify(bookingData));
  window.location.href = "confirm.html";
});