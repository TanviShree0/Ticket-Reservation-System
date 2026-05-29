function showTravelDetails(mode, event) {
  // Set selected mode globally
  currentMode = mode;

  // Show the travel details section
  document.getElementById('travelDetailsSection').classList.remove('hidden');

  // Highlight the selected button
  const buttons = document.querySelectorAll('.transport-options button');
  buttons.forEach(btn => btn.classList.remove('active'));
  if (event?.target) event.target.classList.add('active');

  // Reset form fields and UI elements
  pickupSelect.value = '';
  dropSelect.value = '';
  seatMap.innerHTML = '';
  seatSection.classList.add('hidden');
  travellersSection.classList.add('hidden');
  reserveBtn.classList.add('hidden');
  confirmationMessage.textContent = '';
  selectedSeat = '';

  // Re-populate pickup/drop options and pricing
  populateLocations();
  updateTravellerInputs();
}


// Transport options data with more locations & varied classes
const transportOptions = {
  train: {
    locations:[
    'Secunderabad', 'Warangal', 'Vijayawada', 'Tirupati', 'Hyderabad', 'Guntur', 'Visakhapatnam', 'Nagpur',
    'Delhi', 'Mumbai', 'Chennai', 'Kolkata', 'Bangalore', 'Ahmedabad', 'Jaipur', 'Pune',
    'Bhopal', 'Lucknow', 'Patna', 'Chandigarh', 'Coimbatore', 'Kochi', 'Bhubaneswar', 'Ranchi',
    'Raipur', 'Madurai', 'Trivandrum', 'Amritsar', 'Jodhpur', 'Indore', 'Guwahati', 'Dehradun'
],

seats:['S1-1', 'S1-2', 'S1-3', 'S1-4', 'S1-5','S2-1', 'S2-2', 'S2-3', 'S2-4', 'S2-5',
    'S3-1', 'S3-2', 'S3-3', 'S3-4', 'S3-5','S4-1', 'S4-2', 'S4-3', 'S4-4', 'S4-5',
    'S5-1', 'S5-2', 'S5-3', 'S5-4', 'S5-5'],

    prices: {
      adult: 500,
      child: 300,
      infant: 100,
      classes: {
        'Sleeper': 0,
        'AC 3 Tier': 300,
        'AC 2 Tier': 600,
        'First Class': 1200
      }
    }
  },
  bus: {
    locations:[
    'Hyderabad', 'Bangalore', 'Chennai', 'Mumbai', 'Pune', 'Goa', 'Kochi', 'Coimbatore',
    'Delhi', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Bhopal', 'Nagpur', 'Visakhapatnam',
    'Tirupati', 'Vijayawada', 'Mysore', 'Trivandrum', 'Madurai', 'Indore', 'Patna',
    'Ranchi', 'Raipur', 'Jodhpur', 'Surat', 'Vadodara', 'Amritsar', 'Dehradun', 'Guwahati',
    'Nashik', 'Aurangabad', 'Hubli', 'Mangalore', 'Thanjavur', 'Shillong', 'Agra', 'Varanasi'
],

seats:[
    '1A', '1B', '1C', '1D',
    '2A', '2B', '2C', '2D',
    '3A', '3B', '3C', '3D',
    '4A', '4B', '4C', '4D',
    '5A', '5B', '5C', '5D',
    '6A', '6B', '6C', '6D',
    '7A', '7B', '7C', '7D',
    '8A', '8B', '8C', '8D',
    '9A', '9B', '9C', '9D',
    '10A', '10B', '10C', '10D'
],

    prices: {
      adult: 600,
      child: 400,
      infant: 200,
      classes: {
        'Economy': 0,
        'Semi-Sleeper': 200,
        'Sleeper': 500,
        'Volvo AC': 900
      }
    }
  },
  flight: {
   locations:[
    'RGI Airport (Hyderabad)', 'Kempegowda Intl (Bangalore)', 'Chennai Intl', 'Mumbai Intl', 'Delhi Intl',
    'Bengaluru Intl', 'Goa Airport', 'Kolkata Airport',
    'Cochin Intl', 'Pune Airport', 'Ahmedabad Airport', 'Lucknow Airport', 'Jaipur Airport',
    'Visakhapatnam Airport', 'Tirupati Airport', 'Trivandrum Intl', 'Indore Airport', 'Bhopal Airport',
    'Raipur Airport', 'Ranchi Airport', 'Patna Airport', 'Nagpur Airport', 'Coimbatore Airport',
    'Guwahati Airport', 'Amritsar Airport', 'Dehradun Airport', 'Bagdogra Airport', 'Vadodara Airport',
    'Surat Airport', 'Madurai Airport', 'Jodhpur Airport', 'Varanasi Airport', 'Aurangabad Airport',
    'Imphal Airport', 'Agartala Airport', 'Port Blair Airport', 'Leh Airport', 'Srinagar Airport'
],

  seats:[
    'A1', 'A2', 'A3', 'A4', 'A5', 'A6',
    'B1', 'B2', 'B3', 'B4', 'B5', 'B6',
    'C1', 'C2', 'C3', 'C4', 'C5', 'C6',
    'D1', 'D2', 'D3', 'D4', 'D5', 'D6',
    'E1', 'E2', 'E3', 'E4', 'E5', 'E6',
    'F1', 'F2', 'F3', 'F4', 'F5', 'F6',
    'G1', 'G2', 'G3', 'G4', 'G5', 'G6',
    'H1', 'H2', 'H3', 'H4', 'H5', 'H6'
],

    prices: {
      adult: 1500,
      child: 1000,
      infant: 500,
      classes: {
        "Economy": 500,
        "Premium Economy": 1000,
        "Business": 2000,
        "First Class": 4000
      }
    }
  },
  cab: {
    locations: ['Hitech City, Hyderabad', 'Madhapur, Hyderabad', 'Gachibowli, Hyderabad', 'Secunderabad, Hyderabad',
    'Begumpet, Hyderabad', 'Banjara Hills, Hyderabad', 'Mehdipatnam, Hyderabad',
    'Whitefield, Bangalore', 'Koramangala, Bangalore', 'Indiranagar, Bangalore', 'MG Road, Bangalore',
    'Electronic City, Bangalore', 'Jayanagar, Bangalore', 'Marathahalli, Bangalore',
    'T Nagar, Chennai', 'Velachery, Chennai', 'Adyar, Chennai', 'Tambaram, Chennai',
    'Anna Nagar, Chennai', 'Kodambakkam, Chennai', 'Guindy, Chennai',
    'Andheri East, Mumbai', 'Bandra West, Mumbai', 'Powai, Mumbai', 'Colaba, Mumbai',
    'Dadar, Mumbai', 'Goregaon, Mumbai', 'Malad, Mumbai',
    'Hinjewadi, Pune', 'Kothrud, Pune', 'Viman Nagar, Pune', 'Koregaon Park, Pune',
    'Shivaji Nagar, Pune', 'Baner, Pune', 'Hadapsar, Pune',
    'Navrangpura, Ahmedabad', 'Satellite, Ahmedabad', 'Vastrapur, Ahmedabad', 'Maninagar, Ahmedabad',
    'SG Highway, Ahmedabad', 'Thaltej, Ahmedabad', 'Bopal, Ahmedabad'],
    seats: ['Front Seat', 'Back Left', 'Back Middle', 'Back Right'],
    prices: {
      adult: 800,
      child: 500,
      infant: 300,
      classes: {
        'Economy': 0,
        'Premium': 500,
        'Luxury': 1500
      }
    }
  }
};

// DOM Elements
const pickupSelect = document.getElementById('pickup');
const dropSelect = document.getElementById('drop');
const seatMap = document.getElementById('seatMap');
const seatSection = document.getElementById('seatSection');
const travellersSection = document.getElementById('travellersSection');
const reserveBtn = document.getElementById('reserveBtn');
const confirmationMessage = document.getElementById('confirmationMessage');
let selectedSeat = '';
let currentMode = 'flight'; // default

// Populate locations
function populateLocations() {
  const data = transportOptions[currentMode];
  pickupSelect.innerHTML = '<option value="">Select Pickup</option>';
  dropSelect.innerHTML = '<option value="">Select Drop</option>';
  data.locations.forEach(loc => {
    pickupSelect.innerHTML += `<option value="${loc.toLowerCase()}">${loc}</option>`;
    dropSelect.innerHTML += `<option value="${loc.toLowerCase()}">${loc}</option>`;
  });
}
function checkAllStepsAndShowReserve() {
  const adults = parseInt(document.getElementById('adultSelect').value) || 0;
  const children = parseInt(document.getElementById('childSelect').value) || 0;
  const infants = parseInt(document.getElementById('infantSelect').value) || 0;
  const totalSeatsNeeded = adults + children;

  const selectedSeats = document.querySelectorAll('.seat.selected').length;

  if (pickupSelect.value && dropSelect.value && pickupSelect.value !== dropSelect.value &&
      totalSeatsNeeded > 0 && selectedSeats === totalSeatsNeeded) {
    reserveBtn.style.display = 'block';
    confirmationMessage.textContent = '';
  } else {
    reserveBtn.style.display = 'none';
    if (selectedSeats !== totalSeatsNeeded) {
      confirmationMessage.textContent = `Please select exactly ${totalSeatsNeeded} seats.`;
      confirmationMessage.style.color = 'orange';
    }
  }
}

// Render seat map
function renderSeatMap() {
  seatMap.innerHTML = '';
  const seats = transportOptions[currentMode].seats;
  seats.forEach(seat => {
    const div = document.createElement('div');
    div.classList.add('seat');
    div.textContent = seat;
    div.onclick = () => {
  div.classList.toggle('selected');
  checkAllStepsAndShowReserve();
};
    seatMap.appendChild(div);
  });
}

// Validate pickup and drop
function validateLocations() {
  if (pickupSelect.value && dropSelect.value) {
    if (pickupSelect.value === dropSelect.value) {
      confirmationMessage.textContent = 'Pickup and Drop cannot be the same.';
      confirmationMessage.style.color = 'orange';
      seatSection.classList.add('hidden');
      travellersSection.classList.add('hidden');
      reserveBtn.classList.add('hidden');
      selectedSeat = '';
      seatMap.innerHTML = '';
    } else {
      confirmationMessage.textContent = '';
      seatSection.classList.remove('hidden');
      renderSeatMap();
      travellersSection.classList.add('hidden');
      reserveBtn.classList.add('hidden');
      selectedSeat = '';
    }
  } else {
    seatSection.classList.add('hidden');
    travellersSection.classList.add('hidden');
    reserveBtn.classList.add('hidden');
    selectedSeat = '';
    seatMap.innerHTML = '';
    confirmationMessage.textContent = '';
  }
  if (pickupSelect.value && dropSelect.value && pickupSelect.value !== dropSelect.value) {
  confirmationMessage.textContent = '';
  seatSection.classList.remove('hidden');
  renderSeatMap();
  travellersSection.classList.remove('hidden');
  checkAllStepsAndShowReserve();
}

}

// Update travellers and class pricing
function updateTravellerInputs() {
  const prices = transportOptions[currentMode].prices;
  document.querySelector('label[for="adultSelect"]').textContent = `Adults (12 yrs or above) – ₹${prices.adult}`;
  document.querySelector('label[for="childSelect"]').textContent = `Children (2 - 12 yrs) – ₹${prices.child}`;
  document.querySelector('label[for="infantSelect"]').textContent = `Infants (0 - 2 yrs) – ₹${prices.infant}`;

  const classSelect = document.getElementById('classSelect');
  classSelect.innerHTML = '';
  Object.entries(prices.classes).forEach(([cls, cost]) => {
    const opt = document.createElement('option');
    opt.value = cls;
    opt.textContent = `${cls} – ₹${cost}`;
    classSelect.appendChild(opt);
  });
  document.getElementById('adultSelect').addEventListener('change', () => {
  travellersSection.classList.remove('hidden');
  checkAllStepsAndShowReserve();
});
document.getElementById('childSelect').addEventListener('change', checkAllStepsAndShowReserve);
document.getElementById('infantSelect').addEventListener('change', checkAllStepsAndShowReserve);

}

reserveBtn.addEventListener('click', () => {
  const adults = parseInt(document.getElementById('adultSelect').value) || 0;
  const children = parseInt(document.getElementById('childSelect').value) || 0;
  const infants = parseInt(document.getElementById('infantSelect').value) || 0;
  const totalPax = adults + children + infants;
  const totalSeatsNeeded = adults + children;

  const selectedSeats = document.querySelectorAll('.seat.selected');
  const selectedSeatTexts = Array.from(selectedSeats).map(seat => seat.textContent).join(', ');

  if (!pickupSelect.value || !dropSelect.value || selectedSeats.length !== totalSeatsNeeded) {
    confirmationMessage.textContent = `Please fill all fields and select exactly ${totalSeatsNeeded} seat(s).`;
    confirmationMessage.style.color = 'orange';
    return;
  }

  if (adults < 1) {
    confirmationMessage.textContent = 'At least one adult must travel.';
    confirmationMessage.style.color = 'orange';
    return;
  }

  if (totalPax > 10) {
    confirmationMessage.textContent = 'Maximum 10 passengers allowed.';
    confirmationMessage.style.color = 'orange';
    return;
  }

  const selectedClass = document.getElementById('classSelect').value || 'Economy';
  const basePrices = transportOptions[currentMode].prices;
  const classPrice = basePrices.classes[selectedClass] || 0;
  const total = (adults * basePrices.adult) +
                (children * basePrices.child) +
                (infants * basePrices.infant) +
                classPrice;

  confirmationMessage.innerHTML = `
    <strong>${currentMode.toUpperCase()}</strong> reservation complete<br>
    Route: ${pickupSelect.options[pickupSelect.selectedIndex].text} ➜ ${dropSelect.options[dropSelect.selectedIndex].text}<br>
    Class: ${selectedClass}, Passengers: ${totalPax}<br>
    Seats: ${selectedSeatTexts}<br>
    <strong>Total: ₹${total}</strong>
  `;
  confirmationMessage.style.color = 'lightgreen';
});


// Listeners for pickup/drop
pickupSelect.addEventListener('change', validateLocations);
dropSelect.addEventListener('change', validateLocations);

// Initial call for default mode
populateLocations();
updateTravellerInputs();





document.addEventListener('DOMContentLoaded', () => {
  const stayList = document.getElementById('stayList');
  const locationSelect = document.getElementById('locationSelect');
  const roomTypeSelect = document.getElementById('roomTypeSelect');
  const reserveStayBtn = document.getElementById('reserveStayBtn');
  const reservationMessage = document.getElementById('reservationMessage');
  const stepContainer = document.getElementById('stepContainer');

  let selectedStay = null;

  const roomOptions = {
    Hotel: ["Single Room", "Twin Room", "Duplex Room", "Penthouse Room", "Suite", "Executive Room", "Deluxe Room", "Presidential Suite"],
    House: ["Entire House", "Private Room", "Shared Room", "Guest House", "Bungalow", "Cottage"],
    Villa: ["Garden Villa", "Sea-view Villa", "Luxury Villa", "Pool Villa", "Mountain Villa", "Beachfront Villa"],
    Homestay: ["Family Room", "Studio Room", "Eco Room", "Traditional Room", "Budget Room", "Deluxe Room"]
  };

  stayList.addEventListener('click', (e) => {
    if (e.target.tagName.toLowerCase() === 'li') {
      Array.from(stayList.children).forEach(li => li.classList.remove('selected'));
      e.target.classList.add('selected');
      selectedStay = e.target;

      stepContainer.classList.remove('hidden');
      roomTypeSelect.classList.add('hidden');
      roomTypeSelect.innerHTML = '<option value="">Select Room Type</option>';
      reserveStayBtn.disabled = true;
      reservationMessage.textContent = '';
      locationSelect.value = '';
    }
  });

  locationSelect.addEventListener('change', () => {
    if (selectedStay && locationSelect.value !== '') {
      const type = selectedStay.getAttribute('data-name');
      const options = roomOptions[type] || [];

      roomTypeSelect.innerHTML = '<option value="">Select Room Type</option>';
      options.forEach(option => {
        const opt = document.createElement('option');
        opt.value = option;
        opt.textContent = option;
        roomTypeSelect.appendChild(opt);
      });

      roomTypeSelect.classList.remove('hidden');
    } else {
      roomTypeSelect.classList.add('hidden');
      reserveStayBtn.disabled = true;
    }
  });

  roomTypeSelect.addEventListener('change', () => {
    reserveStayBtn.disabled = roomTypeSelect.value === "";
  });

  reserveStayBtn.addEventListener('click', () => {
    if (!selectedStay || !locationSelect.value || !roomTypeSelect.value) return;

    const stayName = selectedStay.getAttribute('data-name');
    const price = selectedStay.getAttribute('data-price');
    const location = locationSelect.value;
    const roomType = roomTypeSelect.value;

    reservationMessage.textContent = `Success! Your reservation for a ${roomType} in ${location} (${stayName}) at ₹${price} is confirmed.`;
    reserveStayBtn.disabled = true;

    setTimeout(() => {
      stepContainer.classList.add('hidden');
      selectedStay.classList.remove('selected');
      selectedStay = null;
      reservationMessage.textContent = '';
      reserveStayBtn.disabled = false;
      roomTypeSelect.classList.add('hidden');
    }, 4000);
  });
});






document.getElementById('submitFeedback').addEventListener('click', () => {
    const feedbackText = document.getElementById('feedbackText').value.trim();
    const message = document.getElementById('feedbackMessage');

    if (feedbackText) {
      message.style.display = 'block';
      document.getElementById('feedbackText').value = '';

      setTimeout(() => {
        message.style.display = 'none';
      }, 3000);
    } else {
      message.textContent = 'Please enter feedback before submitting.';
      message.style.color = 'salmon';
      message.style.display = 'block';

      setTimeout(() => {
        message.style.display = 'none';
        message.style.color = 'lightgreen';
        message.textContent = 'Feedback submitted successfully!';
      }, 3000);
    }
  });