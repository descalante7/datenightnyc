// Google Maps functionality for venue locations
function initMap() {
  // Get current page to determine which venues to show
  const currentPage = window.location.pathname;
  console.log('Current page path:', currentPage);
  
  let casualVenues, upscaleVenues, mapCenter;
  
  // Midtown East venues
  if (currentPage.includes('midtown-east') || currentPage.includes('midtown-east.html') || currentPage.includes('/neighborhoods/midtown-east')) {
    console.log('Loading Midtown East venues');
    casualVenues = {
      hornyRam: { lat: 40.7574, lng: -73.9709, name: "The Horny Ram" },
      madamMikettes: { lat: 40.7578, lng: -73.9705, name: "Madam Mikettes" },
      murphysIrishPub: { lat: 40.7576, lng: -73.9707, name: "Murphy's Irish Pub" }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.hornyRam;
    console.log('Map center:', mapCenter);
  } else {
    // Default Chelsea venues
    casualVenues = {
      crownAlley: { lat: 40.742857, lng: -74.000497, name: "Crown Alley" },
      motelMorris: { lat: 40.74071, lng: -73.99743, name: "Motel Morris" },
      peterMcManus: { lat: 40.741469, lng: -73.996948, name: "Peter McManus" }
    };
    upscaleVenues = {
      chelseaLivingRoom: { lat: 40.7389, lng: -74.0007, name: "Chelsea Living Room" },
      graces: { lat: 40.7389, lng: -74.0005, name: "Grace's" }
    };
    mapCenter = casualVenues.crownAlley;
  }

  // Check if map elements exist
  const mapElement1 = document.getElementById("map");
  const mapElement2 = document.getElementById("map2");

  if (!mapElement1) {
    console.error("Map element not found");
    return;
  }

  // Create first map centered on the appropriate venue
  const map1 = new google.maps.Map(mapElement1, {
    zoom: 15,
    center: mapCenter
  });

  // Create second map (only if upscale venues exist and map element exists)
  let map2 = null;
  if (mapElement2 && Object.keys(upscaleVenues).length > 0) {
    map2 = new google.maps.Map(mapElement2, {
      zoom: 15,
      center: Object.values(upscaleVenues)[0]
    });
  }

  // Add markers for casual venues
  console.log('Adding casual venues:', casualVenues);
  Object.values(casualVenues).forEach(venue => {
    console.log('Adding marker for:', venue.name, 'at', venue.lat, venue.lng);
    new google.maps.Marker({
      position: { lat: venue.lat, lng: venue.lng },
      map: map1,
      title: venue.name
    });
  });

  // Add markers for upscale venues (only if map2 exists)
  if (map2) {
    Object.values(upscaleVenues).forEach(venue => {
      new google.maps.Marker({
        position: { lat: venue.lat, lng: venue.lng },
        map: map2,
        title: venue.name
      });
    });
  }
}

// Initialize map when page loads
window.addEventListener("load", () => {
  // Small delay to ensure DOM is fully loaded
  setTimeout(initMap, 100);
});

// Also initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(initMap, 100);
}); 