document.addEventListener("DOMContentLoaded", () => {

  console.log("✅ script.js loaded");

  let timer;
  const sosBtn = document.getElementById("sosBtn");
  const status = document.getElementById("status");
  const video = document.getElementById("video");

  if (!sosBtn || !status || !video) {
    console.error("❌ Required elements not found");
    return;
  }

  function startHold() {
    console.log("⏳ Button pressed");
    timer = setTimeout(triggerSOS, 3000);
  }

  function endHold() {
    clearTimeout(timer);
  }

  // 📱 Mobile touch support
  sosBtn.addEventListener("touchstart", e => {
    e.preventDefault();
    startHold();
  });

  sosBtn.addEventListener("touchend", e => {
    e.preventDefault();
    endHold();
  });

  // 🖱 Desktop support
  sosBtn.addEventListener("mousedown", startHold);
  sosBtn.addEventListener("mouseup", endHold);

  function triggerSOS() {
    console.log("🚨 SOS TRIGGERED");

    status.innerText = "SOS ACTIVE";
    status.style.background = "red";
    video.style.display = "block";

    // 🎥 Camera
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then(stream => video.srcObject = stream)
      .catch(() => console.log("Camera denied"));

    // 📍 GPS
    navigator.geolocation.getCurrentPosition(
      pos => sendSOS(pos.coords.latitude, pos.coords.longitude),
      () => sendSOS(null, null)
    );
  }

  function sendSOS(lat, lon) {
    console.log("📡 Sending SOS");

    const contacts = [];
    document.querySelectorAll(".contact-option input:checked")
      .forEach(cb => contacts.push(cb.value));

    fetch("http://localhost:3000/sos", {

      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        location: "Live Location",
        latitude: lat,
        longitude: lon,
        contacts: contacts,
        time: new Date().toLocaleString()
      })
    })
    .then(() => alert("🚨 SOS Alert Sent"))
    .catch(err => console.error("Fetch failed", err));
  }

});
