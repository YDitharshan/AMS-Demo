const seatViewRoot = document.getElementById("seatViewRoot");

if (seatViewRoot) {
  seatViewRoot.innerHTML = `
    <section class="seat-card">
      <div class="legend">
        <div class="legend-item"><span class="legend-box available"></span><span>Available Seats</span></div>
        <div class="legend-item"><span class="legend-box processing"></span><span>Processing Seats</span></div>
        <div class="legend-item"><span class="legend-box counter"></span><span>Counter Seats</span></div>
        <div class="legend-item"><span class="legend-box booked"></span><span>Booked Seats</span></div>
      </div>

      <div class="seat-layout-wrap">
        <div class="driver-column">
          <div class="steering">
            <div class="ring"></div>
            <div class="spoke spoke-1"></div>
            <div class="spoke spoke-2"></div>
            <div class="spoke spoke-3"></div>
            <div class="center"></div>
          </div>
        </div>

        <div class="seat-layout">
          <div class="seat-row">
            <button class="seat counter" data-seat="05">05</button>
            <button class="seat booked" data-seat="10">10</button>
            <button class="seat counter" data-seat="15">15</button>
            <button class="seat counter" data-seat="20">20</button>
            <button class="seat booked" data-seat="25">25</button>
            <button class="seat booked" data-seat="30">30</button>
            <button class="seat booked" data-seat="35">35</button>
            <button class="seat booked" data-seat="40">40</button>
            <button class="seat booked" data-seat="45">45</button>
            <button class="seat booked" data-seat="48">48</button>
            <button class="seat booked" data-seat="54">54</button>
          </div>

          <div class="seat-row">
            <button class="seat counter" data-seat="04">04</button>
            <button class="seat booked" data-seat="09">09</button>
            <button class="seat counter" data-seat="14">14</button>
            <button class="seat counter" data-seat="19">19</button>
            <button class="seat booked" data-seat="24">24</button>
            <button class="seat booked" data-seat="29">29</button>
            <button class="seat available" data-seat="34">34</button>
            <button class="seat available" data-seat="39">39</button>
            <button class="seat available" data-seat="44">44</button>
            <button class="seat booked" data-seat="47">47</button>
            <button class="seat available" data-seat="53">53</button>
          </div>

          <div class="seat-row gap-after">
            <button class="seat counter" data-seat="03">03</button>
            <button class="seat available" data-seat="08">08</button>
            <button class="seat counter" data-seat="13">13</button>
            <button class="seat counter" data-seat="18">18</button>
            <button class="seat available" data-seat="23">23</button>
            <button class="seat booked" data-seat="28">28</button>
            <button class="seat available" data-seat="33">33</button>
            <button class="seat available" data-seat="38">38</button>
            <button class="seat available" data-seat="43">43</button>
            <button class="seat available" data-seat="46">46</button>
            <button class="seat available" data-seat="52">52</button>
          </div>

          <div class="seat-row bottom-gap">
            <button class="seat counter" data-seat="02">02</button>
            <button class="seat counter" data-seat="07">07</button>
            <button class="seat counter" data-seat="12">12</button>
            <button class="seat counter" data-seat="17">17</button>
            <button class="seat booked" data-seat="22">22</button>
            <button class="seat booked" data-seat="27">27</button>
            <button class="seat booked" data-seat="32">32</button>
            <button class="seat available" data-seat="37">37</button>
            <button class="seat available" data-seat="42">42</button>
            <span class="seat-spacer"></span>
            <button class="seat available" data-seat="51">51</button>
          </div>

          <div class="seat-row">
            <button class="seat counter" data-seat="01">01</button>
            <button class="seat counter" data-seat="06">06</button>
            <button class="seat counter" data-seat="11">11</button>
            <button class="seat counter" data-seat="16">16</button>
            <button class="seat booked" data-seat="21">21</button>
            <button class="seat booked" data-seat="26">26</button>
            <button class="seat booked" data-seat="31">31</button>
            <button class="seat booked" data-seat="36">36</button>
            <button class="seat booked" data-seat="41">41</button>
            <span class="seat-spacer"></span>
            <button class="seat available" data-seat="50">50</button>
          </div>

          <div class="seat-row">
            <span class="row-empty"></span>
            <span class="row-empty"></span>
            <span class="row-empty"></span>
            <span class="row-empty"></span>
            <span class="row-empty"></span>
            <span class="row-empty"></span>
            <span class="row-empty"></span>
            <span class="row-empty"></span>
            <span class="row-empty"></span>
            <span class="seat-spacer"></span>
            <button class="seat booked" data-seat="49">49</button>
          </div>
        </div>
      </div>

      <div class="selection-panel">
        <div><strong>Selected Seats:</strong> <span id="selectedSeats">None</span></div>
        <div><strong>Total Seats:</strong> <span id="seatCount">0</span></div>
      </div>
    </section>
  `;

  const selectedSeatsLabel = document.getElementById("selectedSeats");
  const seatCountLabel = document.getElementById("seatCount");
  const seatButtons = Array.from(document.querySelectorAll(".seat"));

  function updateSelectedSeats() {
    const selected = seatButtons
      .filter((seat) => seat.classList.contains("selected"))
      .map((seat) => seat.dataset.seat);

    selectedSeatsLabel.textContent = selected.length ? selected.join(", ") : "None";
    seatCountLabel.textContent = selected.length;
  }

  seatButtons.forEach((seat) => {
    if (seat.classList.contains("booked") || seat.classList.contains("counter")) return;

    seat.addEventListener("click", () => {
      seat.classList.toggle("selected");
      updateSelectedSeats();
    });
  });

  window.getSelectedSeatList = function () {
    return Array.from(document.querySelectorAll(".seat.selected")).map((seat) => seat.dataset.seat);
  };

  updateSelectedSeats();
}