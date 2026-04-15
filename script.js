const menuToggle = document.querySelector(".menu-toggle");
const navList = document.querySelector(".nav-list");
const navLinks = document.querySelectorAll(".nav-list a");
const revealSections = document.querySelectorAll(".reveal");
const yearEl = document.getElementById("year");

if (menuToggle && navList) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navList.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealSections.forEach((section) => observer.observe(section));

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

function initGoogleMap() {
  const mapElement = document.getElementById("google-map");
  if (!mapElement || !window.google || !window.google.maps) {
    return;
  }

  const mapCenter = { lat: 44.0582, lng: -121.3153 };
  const points = [
    { title: "Portland (Placeholder)", position: { lat: 45.5152, lng: -122.6784 } },
    { title: "Eugene (Placeholder)", position: { lat: 44.0521, lng: -123.0868 } },
    { title: "Bend (Placeholder)", position: { lat: 44.0582, lng: -121.3153 } }
  ];

  const map = new google.maps.Map(mapElement, {
    center: mapCenter,
    zoom: 6.5,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: true,
    styles: [
      { featureType: "all", elementType: "geometry", stylers: [{ saturation: -20 }, { lightness: 8 }] },
      { featureType: "water", elementType: "geometry", stylers: [{ color: "#b6c9bd" }] },
      { featureType: "landscape", elementType: "geometry", stylers: [{ color: "#ebe7dc" }] }
    ]
  });

  const infoWindow = new google.maps.InfoWindow();

  points.forEach((point) => {
    const marker = new google.maps.Marker({
      position: point.position,
      map,
      title: point.title
    });

    marker.addListener("click", () => {
      infoWindow.setContent(`<strong>${point.title}</strong>`);
      infoWindow.open(map, marker);
    });
  });
}

window.initGoogleMap = initGoogleMap;
