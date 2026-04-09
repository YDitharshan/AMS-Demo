const vehicleBooking = JSON.parse(localStorage.getItem("amsBooking")) || {};

const summaryTitle = document.getElementById("summaryTitle");
const carSummaryBox = document.getElementById("carSummaryBox");
const confirmVehicleOrderBtn = document.getElementById("confirmVehicleOrderBtn");
const vehicleSuccessModal = document.getElementById("vehicleSuccessModal");
const closeVehicleModalBtn = document.getElementById("closeVehicleModalBtn");
const vehicleConfirmText = document.getElementById("vehicleConfirmText");

const isWeddingSummary = vehicleBooking.service === "wedding-car";

summaryTitle.textContent = isWeddingSummary ? "Review your wedding car order" : "Review your rent a car order";
vehicleConfirmText.textContent = isWeddingSummary
  ? "Your wedding car booking has been confirmed successfully."
  : "Your rent a car booking has been confirmed successfully.";

carSummaryBox.innerHTML = `
  <h3>Order Details</h3>
  <p><strong>Name:</strong> ${vehicleBooking.customerName || "-"}</p>
  <p><strong>Phone:</strong> ${vehicleBooking.mobileNumber || "-"}</p>
  <p><strong>Service:</strong> ${vehicleBooking.service || "-"}</p>
  <p><strong>Vehicle:</strong> ${vehicleBooking.vehicle || "-"}</p>
  <p><strong>Pickup Location:</strong> ${vehicleBooking.pickupLocation || "-"}</p>
  <p><strong>Drop Location:</strong> ${vehicleBooking.dropLocation || "-"}</p>
  <p><strong>Date & Time:</strong> ${vehicleBooking.pickupDateTime || "-"}</p>
  <p><strong>Days:</strong> ${vehicleBooking.days || 1}</p>
  <p><strong>Price Per Day:</strong> LKR ${(vehicleBooking.dailyPrice || 0).toLocaleString()}</p>
  <p><strong>Total Price:</strong> LKR ${(vehicleBooking.totalPrice || 0).toLocaleString()}</p>
`;

confirmVehicleOrderBtn.addEventListener("click", () => {
  vehicleSuccessModal.classList.add("show");
});

closeVehicleModalBtn.addEventListener("click", () => {
  vehicleSuccessModal.classList.remove("show");
});