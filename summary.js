const summaryBox = document.getElementById("summaryBox");
const confirmOrderBtn = document.getElementById("confirmOrderBtn");
const downloadTicketBtn = document.getElementById("downloadTicketBtn");
const successModal = document.getElementById("successModal");
const closeSuccessModalBtn = document.getElementById("closeSuccessModalBtn");

const bookingSummary = JSON.parse(localStorage.getItem("amsBooking")) || {};

summaryBox.innerHTML = `
  <h3>Booking Details</h3>
  <p><strong>Name:</strong> ${bookingSummary.customerName || "-"}</p>
  <p><strong>NIC:</strong> ${bookingSummary.nic || "-"}</p>
  <p><strong>Phone:</strong> ${bookingSummary.mobileNumber || "-"}</p>
  <p><strong>Email:</strong> ${bookingSummary.email || "-"}</p>
  <p><strong>Service:</strong> ${bookingSummary.service || "-"}</p>
  <p><strong>Vehicle:</strong> ${bookingSummary.vehicle || "AC Van 01"}</p>
  <p><strong>Pickup Location:</strong> ${bookingSummary.pickupLocation || "-"}</p>
  <p><strong>Drop Location:</strong> ${bookingSummary.dropLocation || "-"}</p>
  <p><strong>Pickup Point:</strong> ${bookingSummary.pickupPoint || "-"}</p>
  <p><strong>Date & Time:</strong> ${bookingSummary.pickupDateTime || "-"}</p>
  <p><strong>Selected Seats:</strong> ${(bookingSummary.selectedSeats || []).join(", ")}</p>
  <p><strong>Total Price:</strong> LKR ${(bookingSummary.totalPrice || 0).toLocaleString()}</p>
`;

confirmOrderBtn.addEventListener("click", () => {
  successModal.classList.add("show");
});

closeSuccessModalBtn.addEventListener("click", () => {
  successModal.classList.remove("show");
});

downloadTicketBtn.addEventListener("click", () => {
  window.print();
});