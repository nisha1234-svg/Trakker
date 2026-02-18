let map;

// Fetch IP Details
async function getIPDetails() {
  let ip = document.getElementById("ipInput").value || "8.8.8.8"; // Default Google DNS

  let url = `https://ipapi.co/${ip}/json/`;

  try {
    let res = await fetch(url);
    let data = await res.json();

    document.getElementById("ip").textContent = data.ip;
    document.getElementById("location").textContent = `${data.city}, ${data.region}, ${data.country_name}`;
    document.getElementById("timezone").textContent = data.timezone;
    document.getElementById("isp").textContent = data.org;

    showOnMap(data.latitude, data.longitude, data.city, data.country_name);

  } catch (err) {
    alert("Error fetching IP details");
  }
}

// Show map with marker
function showOnMap(lat, lon, city, country) {
  if (!map) {
    map = L.map('map').setView([lat, lon], 10);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(map);
  } else {
    map.setView([lat, lon], 10);
  }

  L.marker([lat, lon]).addTo(map)
    .bindPopup(`<b>${city}, ${country}</b>`)
    .openPopup();
}

// Load default IP on start
window.onload = () => {
  getIPDetails();
};
