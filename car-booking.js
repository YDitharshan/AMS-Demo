const bookingCar = JSON.parse(localStorage.getItem("amsBooking")) || {};
const carGrid = document.getElementById("carGrid");
const carPageTitle = document.getElementById("carPageTitle");
const carPageSubtitle = document.getElementById("carPageSubtitle");

const isWedding = bookingCar.service === "wedding-car";

carPageTitle.textContent = isWedding ? "Choose your wedding car" : "Choose your rental car";
carPageSubtitle.textContent = isWedding
  ? "Select your wedding vehicle and confirm your order."
  : "Select your rent a car vehicle and calculate payment by days.";

const vehicleList = isWedding
  ? [
      { name: "Wedding Car 01", price: 35000, image: "assets/wedding-car.png", note: "Luxury decoration package" },
      { name: "Wedding Car 02", price: 42000, image: "assets/wedding-car.png", note: "Premium chauffeur package" }
    ]
  : [
      { name: "Mini Car", price: 12000, image: "assets/car-rent.png", note: "3 passengers" },
      { name: "Sedan Car", price: 15000, image: "assets/car-rent.png", note: "4 passengers" },
      { name: "Van", price: 23000, image: "assets/realvan.png", note: "10 passengers" }
    ];

carGrid.innerHTML = vehicleList.map((item, index) => `
  <div class="car-card">
    <div class="car-image">
      <img src="${item.image}" alt="${item.name}">
    </div>
    <div class="car-body">
      <h3>${item.name}</h3>
      <p>${item.note}</p>
      <div class="price-line">LKR ${item.price.toLocaleString()} / day</div>

      <div class="days-wrap">
        <label for="days_${index}">Days</label>
        <input type="number" id="days_${index}" min="1" value="1">
      </div>

      <div class="total-line" id="total_${index}">
        Total: LKR ${item.price.toLocaleString()}
      </div>

      <button class="primary-btn" data-index="${index}">Confirm</button>
    </div>
  </div>
`).join("");

vehicleList.forEach((item, index) => {
  const daysInput = document.getElementById(`days_${index}`);
  const totalLine = document.getElementById(`total_${index}`);

  daysInput.addEventListener("input", () => {
    const days = Math.max(1, Number(daysInput.value || 1));
    totalLine.textContent = `Total: LKR ${(days * item.price).toLocaleString()}`;
  });
});

document.querySelectorAll(".primary-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const index = Number(btn.dataset.index);
    const selected = vehicleList[index];
    const days = Math.max(1, Number(document.getElementById(`days_${index}`).value || 1));

    bookingCar.vehicle = selected.name;
    bookingCar.dailyPrice = selected.price;
    bookingCar.days = days;
    bookingCar.totalPrice = selected.price * days;

    localStorage.setItem("amsBooking", JSON.stringify(bookingCar));
    window.location.href = "car-summary.html";
  });
});