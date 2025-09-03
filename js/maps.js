// Google Maps functionality for venue locations
function initMap() {
  // Get current page to determine which venues to show
  const currentPage = window.location.pathname;
  console.log('Current page path:', currentPage);
  
  let casualVenues, upscaleVenues, mapCenter;
  
  // Flatiron venues
  if (currentPage.includes('flatiron') || currentPage.includes('flatiron.html') || currentPage.includes('/neighborhoods/flatiron')) {
    console.log('Loading Flatiron venues');
    casualVenues = {
      bounceSportingClub: { lat: 40.7417, lng: -73.9931, name: "Bounce Sporting Club" },
      cosme: { lat: 40.7407, lng: -73.9896, name: "Cosme" },
      flatironHall: { lat: 40.7446, lng: -73.9898, name: "Flatiron Hall" }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.bounceSportingClub;
    console.log('Map center:', mapCenter);
  }
  // Gramercy venues
  else if (currentPage.includes('gramercy') || currentPage.includes('gramercy.html') || currentPage.includes('/neighborhoods/gramercy')) {
    console.log('Loading Gramercy venues');
    casualVenues = {
      petesTavern: { lat: 40.7369, lng: -73.9867, name: "Pete's Tavern" },
      barbounia: { lat: 40.7393, lng: -73.9877, name: "Barbounia" },
      mollysPub: { lat: 40.7399, lng: -73.9847, name: "Molly's Pub" }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.petesTavern;
    console.log('Map center:', mapCenter);
  }
  // Inwood venues
  else if (currentPage.includes('inwood') || currentPage.includes('inwood.html') || currentPage.includes('/neighborhoods/inwood')) {
    console.log('Loading Inwood venues');
    casualVenues = {
      tryonPublicHouse: { lat: 40.8673, lng: -73.9210, name: "Tryon Public House" },
      indianRoadCafe: { lat: 40.8747, lng: -73.9184, name: "Indian Road Café" },
      tubbyHookTavern: { lat: 40.8692, lng: -73.9213, name: "Tubby Hook Tavern" }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.tryonPublicHouse;
    console.log('Map center:', mapCenter);
  }
  // Lincoln Square venues
  else if (currentPage.includes('lincoln-square') || currentPage.includes('lincoln-square.html') || currentPage.includes('/neighborhoods/lincoln-square')) {
    console.log('Loading Lincoln Square venues');
    casualVenues = {
      barBoulud: { lat: 40.7695, lng: -73.9814, name: "Bar Boulud" },
      atlanticGrill: { lat: 40.7712, lng: -73.9816, name: "Atlantic Grill" },
      lincolnSquareSteak: { lat: 40.7770, lng: -73.9830, name: "Lincoln Square Steak" }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.barBoulud;
    console.log('Map center:', mapCenter);
  }
  // Lower East Side venues
  else if (currentPage.includes('lower-east-side') || currentPage.includes('lower-east-side.html') || currentPage.includes('/neighborhoods/lower-east-side')) {
    console.log('Loading Lower East Side venues');
    casualVenues = {
      theMagician: { lat: 40.7209, lng: -73.9878, name: "The Magician" },
      beautyAndEssex: { lat: 40.7214, lng: -73.9889, name: "Beauty & Essex" },
      loreleyBeerGarden: { lat: 40.7211, lng: -73.9925, name: "Loreley Beer Garden" }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.theMagician;
    console.log('Map center:', mapCenter);
  }
  // Midtown East venues
  else if (currentPage.includes('midtown-east') || currentPage.includes('midtown-east.html') || currentPage.includes('/neighborhoods/midtown-east')) {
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