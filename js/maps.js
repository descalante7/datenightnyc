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
  }
  // Midtown venues
  else if (currentPage.includes('midtown') || currentPage.includes('midtown.html') || currentPage.includes('/neighborhoods/midtown')) {
    console.log('Loading Midtown venues');
    casualVenues = {
      tannerSmiths: { lat: 40.7644, lng: -73.9816, name: "Tanner Smith's" },
      valerie: { lat: 40.7556, lng: -73.9814, name: "Valerie" },
      rudysBarGrill: { lat: 40.7606, lng: -73.9935, name: "Rudy's Bar & Grill" }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.tannerSmiths;
    console.log('Map center:', mapCenter);
  }
  // Murray Hill venues
  else if (currentPage.includes('murray-hill') || currentPage.includes('murray-hill.html') || currentPage.includes('/neighborhoods/murray-hill')) {
    console.log('Loading Murray Hill venues');
    casualVenues = {
      rainesLawRoom: { lat: 40.7526, lng: -73.9800, name: "The Raines Law Room at The William" },
      parkAvenueTavern: { lat: 40.7508, lng: -73.9791, name: "Park Avenue Tavern" },
      patricksBarGrill: { lat: 40.7501, lng: -73.9715, name: "Patrick's Bar & Grill" }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.rainesLawRoom;
    console.log('Map center:', mapCenter);
  }
  // Spanish Harlem venues
  else if (currentPage.includes('spanish-harlem') || currentPage.includes('spanish-harlem.html') || currentPage.includes('/neighborhoods/spanish-harlem')) {
    console.log('Loading Spanish Harlem venues');
    casualVenues = {
      elKallejon: { lat: 40.7798, lng: -73.9478, name: "El Kallejon" },
      amorCubano: { lat: 40.7962, lng: -73.9402, name: "Amor Cubano" },
      eastHarlemBottlingCo: { lat: 40.7930, lng: -73.9441, name: "East Harlem Bottling Co." }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.elKallejon;
    console.log('Map center:', mapCenter);
  }
  // Stuytown venues
  else if (currentPage.includes('stuytown') || currentPage.includes('stuytown.html') || currentPage.includes('/neighborhoods/stuytown')) {
    console.log('Loading Stuytown venues');
    casualVenues = {
      pennyFarthing: { lat: 40.7299, lng: -73.9843, name: "The Penny Farthing" },
      theWayland: { lat: 40.7266, lng: -73.9783, name: "The Wayland" },
      dba: { lat: 40.7267, lng: -73.9890, name: "d.b.a." }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.pennyFarthing;
    console.log('Map center:', mapCenter);
  }
  // Tribeca venues
  else if (currentPage.includes('tribeca') || currentPage.includes('tribeca.html') || currentPage.includes('/neighborhoods/tribeca')) {
    console.log('Loading Tribeca venues');
    casualVenues = {
      anejoTribeca: { lat: 40.7196, lng: -74.0042, name: "Añejo Tribeca" },
      terroirTribeca: { lat: 40.7176, lng: -74.0093, name: "Terroir Tribeca" },
      mudville9: { lat: 40.7156, lng: -74.0082, name: "Mudville 9" }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.anejoTribeca;
    console.log('Map center:', mapCenter);
  }
  // Upper East Side venues
  else if (currentPage.includes('ues') || currentPage.includes('ues.html') || currentPage.includes('/neighborhoods/ues')) {
    console.log('Loading Upper East Side venues');
    casualVenues = {
      theJeffrey: { lat: 40.7605, lng: -73.9627, name: "The Jeffrey" },
      uva: { lat: 40.7716, lng: -73.9559, name: "Uva" },
      thePenrose: { lat: 40.7747, lng: -73.9529, name: "The Penrose" }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.theJeffrey;
    console.log('Map center:', mapCenter);
  }
  // Upper West Side venues
  else if (currentPage.includes('uws') || currentPage.includes('uws.html') || currentPage.includes('/neighborhoods/uws')) {
    console.log('Loading Upper West Side venues');
    casualVenues = {
      esBar: { lat: 40.7873, lng: -73.9767, name: "e's BAR" },
      vinSurVingtUWS: { lat: 40.7854, lng: -73.9723, name: "Vin Sur Vingt – UWS" },
      amsterdamAleHouse: { lat: 40.7816, lng: -73.9798, name: "Amsterdam Ale House" }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.esBar;
    console.log('Map center:', mapCenter);
  }
  // West Village venues
  else if (currentPage.includes('west-village') || currentPage.includes('west-village.html') || currentPage.includes('/neighborhoods/west-village')) {
    console.log('Loading West Village venues');
    casualVenues = {
      danteWestVillage: { lat: 40.7347, lng: -74.0063, name: "Dante West Village" },
      barPisellino: { lat: 40.7321, lng: -74.0032, name: "Bar Pisellino" },
      blindTigerAleHouse: { lat: 40.7315, lng: -74.0037, name: "Blind Tiger Ale House" }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.danteWestVillage;
    console.log('Map center:', mapCenter);
  }
  // Harlem venues
  else if (currentPage.includes('harlem') || currentPage.includes('harlem.html') || currentPage.includes('/neighborhoods/harlem')) {
    console.log('Loading Harlem venues');
    casualVenues = {
      theEdgeHarlem: { lat: 40.8165, lng: -73.9473, name: "The Edge Harlem" },
      lido: { lat: 40.8036, lng: -73.9547, name: "Lido" },
      harlemHops: { lat: 40.8160, lng: -73.9445, name: "Harlem Hops" }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.theEdgeHarlem;
    console.log('Map center:', mapCenter);
  }
  // Hell's Kitchen venues
  else if (currentPage.includes('hells-kitchen') || currentPage.includes('hells-kitchen.html') || currentPage.includes('/neighborhoods/hells-kitchen')) {
    console.log('Loading Hell\'s Kitchen venues');
    casualVenues = {
      riseBar: { lat: 40.7649, lng: -73.9895, name: "Rise Bar" },
      ardesiaWineBar: { lat: 40.7655, lng: -73.9926, name: "Ardesia Wine Bar" },
      beerCulture: { lat: 40.7598, lng: -73.9875, name: "Beer Culture" }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.riseBar;
    console.log('Map center:', mapCenter);
  }
  // Greenwich Village venues
  else if (currentPage.includes('greenwich-village') || currentPage.includes('greenwich-village.html') || currentPage.includes('/neighborhoods/greenwich-village')) {
    console.log('Loading Greenwich Village venues');
    casualVenues = {
      amelieWestVillage: { lat: 40.7326, lng: -73.9984, name: "Amelie West Village" },
      barPisellino: { lat: 40.7321, lng: -74.0032, name: "Bar Pisellino" },
      blindTigerAleHouse: { lat: 40.7315, lng: -74.0037, name: "Blind Tiger Ale House" }
    };
    upscaleVenues = {};
    mapCenter = casualVenues.amelieWestVillage;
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
    zoom: 12,
    center: mapCenter
  });

  // Create second map (only if upscale venues exist and map element exists)
  let map2 = null;
  if (mapElement2 && Object.keys(upscaleVenues).length > 0) {
    map2 = new google.maps.Map(mapElement2, {
      zoom: 12,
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