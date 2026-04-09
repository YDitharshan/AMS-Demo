const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show-mobile-nav");
  });
}

const serviceTabs = document.querySelectorAll(".service-tab");
const selectedServiceInput = document.getElementById("selectedService");
const serviceTitle = document.getElementById("serviceTitle");
const serviceDesc = document.getElementById("serviceDesc");
const passengersInput = document.getElementById("passengers");

const serviceConfig = {
  "airport-home": {
    title: "Airport to Home",
    desc: "Continue to van details and seat booking flow.",
    maxPassengers: 14,
    nextPage: "details.html"
  },
  "home-airport": {
    title: "Home to Airport",
    desc: "Continue to van details and seat booking flow.",
    maxPassengers: 14,
    nextPage: "details.html"
  },
  "rent-car": {
    title: "Rent a Car",
    desc: "Continue to rental car booking page.",
    maxPassengers: 6,
    nextPage: "car-booking.html"
  },
  "wedding-car": {
    title: "Wedding Car",
    desc: "Continue to wedding car booking page.",
    maxPassengers: 4,
    nextPage: "car-booking.html"
  }
};

function updateService(serviceKey) {
  const current = serviceConfig[serviceKey];
  selectedServiceInput.value = serviceKey;
  serviceTitle.textContent = current.title;
  serviceDesc.textContent = current.desc;
  passengersInput.max = current.maxPassengers;

  if (parseInt(passengersInput.value) > current.maxPassengers) {
    passengersInput.value = current.maxPassengers;
  }

  serviceTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.service === serviceKey);
  });
}

serviceTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    updateService(tab.dataset.service);
  });
});

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const bookingData = {
      service: selectedServiceInput.value,
      pickupLocation: document.getElementById("pickupLocation").value,
      dropLocation: document.getElementById("dropLocation").value,
      pickupDateTime: document.getElementById("pickupDateTime").value,
      customerName: document.getElementById("customerName").value,
      passengers: document.getElementById("passengers").value,
      mobileNumber: document.getElementById("mobileNumber").value
    };

    localStorage.setItem("amsBooking", JSON.stringify(bookingData));
    window.location.href = serviceConfig[bookingData.service].nextPage;
  });
}

const vehicleButtons = document.querySelectorAll(".vehicle-order-btn");

vehicleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const bookingData = JSON.parse(localStorage.getItem("amsBooking")) || {};
    bookingData.service = button.dataset.service;
    bookingData.vehicle = button.dataset.vehicle;
    localStorage.setItem("amsBooking", JSON.stringify(bookingData));

    if (bookingData.service === "airport-home" || bookingData.service === "home-airport") {
      window.location.href = "details.html";
    } else {
      window.location.href = "car-booking.html";
    }
  });
});

const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, { threshold: 0.15 });

reveals.forEach((item) => revealObserver.observe(item));