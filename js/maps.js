// Google Maps functionality for venue locations
function initMap() {
  // First container venues (casual)
  const casualVenues = {
    crownAlley: { lat: 40.742857, lng: -74.000497, name: "Crown Alley" },
    motelMorris: { lat: 40.74071, lng: -73.99743, name: "Motel Morris" },
    peterMcManus: { lat: 40.741469, lng: -73.996948, name: "Peter McManus" }
  };

  // Second container venues (upscale)
  const upscaleVenues = {
    chelseaLivingRoom: { lat: 40.7389, lng: -74.0007, name: "Chelsea Living Room" },
    graces: { lat: 40.7389, lng: -74.0005, name: "Grace's" }
  };

  // Check if map elements exist
  const mapElement1 = document.getElementById("map");
  const mapElement2 = document.getElementById("map2");

  if (!mapElement1 || !mapElement2) {
    console.error("Map elements not found");
    return;
  }

  // Create first map centered on Crown Alley
  const map1 = new google.maps.Map(mapElement1, {
    zoom: 15,
    center: casualVenues.crownAlley
  });

  // Create second map centered on Chelsea Living Room
  const map2 = new google.maps.Map(mapElement2, {
    zoom: 15,
    center: upscaleVenues.chelseaLivingRoom
  });

  // Add markers for casual venues
  Object.values(casualVenues).forEach(venue => {
    new google.maps.Marker({
      position: { lat: venue.lat, lng: venue.lng },
      map: map1,
      title: venue.name
    });
  });

  // Add markers for upscale venues
  Object.values(upscaleVenues).forEach(venue => {
    new google.maps.Marker({
      position: { lat: venue.lat, lng: venue.lng },
      map: map2,
      title: venue.name
    });
  });
}

// Initialize map when page loads
window.addEventListener("load", () => {
  // Small delay to ensure DOM is fully loaded
  setTimeout(initMap, 100);
}); 