const seatPrice = 2500;
const seatTotal = document.getElementById("seatTotal");
const continueSummaryBtn = document.getElementById("continueSummaryBtn");

function refreshTotal() {
  const selectedSeats = window.getSelectedSeatList ? window.getSelectedSeatList() : [];
  const total = selectedSeats.length * seatPrice;
  seatTotal.textContent = `LKR ${total.toLocaleString()}`;
}

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("seat")) {
    setTimeout(refreshTotal, 0);
  }
});

continueSummaryBtn.addEventListener("click", () => {
  const selectedSeats = window.getSelectedSeatList ? window.getSelectedSeatList() : [];

  if (!selectedSeats.length) {
    alert("Please select at least one seat.");
    return;
  }

  const booking = JSON.parse(localStorage.getItem("amsBooking")) || {};
  booking.selectedSeats = selectedSeats;
  booking.totalPrice = selectedSeats.length * seatPrice;

  localStorage.setItem("amsBooking", JSON.stringify(booking));
  window.location.href = "summary.html";
});

refreshTotal();