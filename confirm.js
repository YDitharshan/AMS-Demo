const booking = JSON.parse(localStorage.getItem("amsBooking")) || {};
const travelSummary = document.getElementById("travelSummary");
const confirmForm = document.getElementById("confirmForm");

document.getElementById("name").value = booking.customerName || "";
document.getElementById("phone").value = booking.mobileNumber || "";
document.getElementById("pickupPoint").value = booking.pickupLocation || "";

travelSummary.innerHTML = `
  <h3>Selected Travel Details</h3>
  <p><strong>Service:</strong> ${booking.service || "-"}</p>
  <p><strong>Vehicle:</strong> ${booking.vehicle || "AC Van 01"}</p>
  <p><strong>Pickup:</strong> ${booking.pickupLocation || "-"}</p>
  <p><strong>Drop:</strong> ${booking.dropLocation || "-"}</p>
  <p><strong>Date & Time:</strong> ${booking.pickupDateTime || "-"}</p>
  <p><strong>Passengers:</strong> ${booking.passengers || "-"}</p>
  <p><strong>Seat Price:</strong> LKR ${(booking.seatPrice || 2500).toLocaleString()}</p>
`;

confirmForm.addEventListener("submit", (e) => {
  e.preventDefault();

  booking.customerName = document.getElementById("name").value;
  booking.nic = document.getElementById("nic").value;
  booking.mobileNumber = document.getElementById("phone").value;
  booking.email = document.getElementById("email").value;
  booking.pickupPoint = document.getElementById("pickupPoint").value;
  booking.note = document.getElementById("note").value;

  localStorage.setItem("amsBooking", JSON.stringify(booking));
  window.location.href = "seats.html";
});