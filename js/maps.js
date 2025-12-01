// Google Maps functionality for venue locations
function initMap() {
  // Get current page to determine which venues to show
  const currentPage = window.location.pathname;
  const currentPageFull = window.location.href;
  const currentPageLower = currentPage.toLowerCase();
  const currentPageFullLower = currentPageFull.toLowerCase();
  
  console.log('=== MAP INITIALIZATION ===');
  console.log('Current page path:', currentPage);
  console.log('Current page full URL:', currentPageFull);
  console.log('Current page lower:', currentPageLower);
  console.log('Current page full lower:', currentPageFullLower);
  
  let casualVenues, upscaleVenues, mapCenter;
  
  // Flatiron venues
  if (currentPageLower.includes('flatiron') || currentPageFullLower.includes('flatiron')) {
    console.log('Loading Flatiron venues');
    casualVenues = {
      ivoryPeacock: { lat: 40.7440, lng: -73.9903, name: "The Ivory Peacock" },
      gramercyTavern: { lat: 40.7385, lng: -73.9880, name: "Gramercy Tavern" },
      storeHouse: { lat: 40.7455, lng: -73.9910, name: "Store House" }
    };
    upscaleVenues = {
      blackbarn: { lat: 40.7435, lng: -73.9885, name: "Blackbarn" },
      flatironRoom: { lat: 40.7440, lng: -73.9903, name: "The Flatiron Room" }
    };
    mapCenter = casualVenues.ivoryPeacock;
    console.log('Map center:', mapCenter);
  }
  // Gramercy venues
  else if (currentPage.includes('gramercy') || currentPage.includes('gramercy.html') || currentPage.includes('/neighborhoods/gramercy')) {
    console.log('Loading Gramercy venues');
    casualVenues = {
      sevenSins: { lat: 40.7410, lng: -73.9850, name: "Seven Sins" },
      casaMono: { lat: 40.7352, lng: -73.9877, name: "Casa Mono" },
      shadesOfGreen: { lat: 40.7345, lng: -73.9875, name: "Shades of Green" }
    };
    upscaleVenues = {
      gramercyTavern: { lat: 40.7385, lng: -73.9880, name: "Gramercy Tavern" },
      dom: { lat: 40.7400, lng: -73.9865, name: "Dom" }
    };
    mapCenter = casualVenues.sevenSins;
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
    upscaleVenues = {
      fito: { lat: 40.8670, lng: -73.9205, name: "Fito" },
      liffyIIBar: { lat: 40.8680, lng: -73.9200, name: "Liffy II Bar" }
    };
    mapCenter = casualVenues.tryonPublicHouse;
    console.log('Map center:', mapCenter);
  }
  // Lincoln Square venues
  else if (currentPage.includes('lincoln-square') || currentPage.includes('lincoln-square.html') || currentPage.includes('/neighborhoods/lincoln-square')) {
    console.log('Loading Lincoln Square venues');
    casualVenues = {
      allAndSundry: { lat: 40.7670, lng: -73.9830, name: "all & sundry" },
      cafeFiorello: { lat: 40.7736, lng: -73.9822, name: "Cafe Fiorello" },
      pjCarneysPub: { lat: 40.7680, lng: -73.9840, name: "P.J. Carney's Pub" }
    };
    upscaleVenues = {
      masseriaDeiVini: { lat: 40.7690, lng: -73.9850, name: "Masseria Dei Vini" },
      ascentLounge: { lat: 40.7685, lng: -73.9835, name: "Ascent Lounge" }
    };
    mapCenter = casualVenues.allAndSundry;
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
      lolita: { lat: 40.7550, lng: -73.9800, name: "Lolita" },
      madameGeorge: { lat: 40.7552, lng: -73.9802, name: "Madame George" },
      connollys: { lat: 40.7555, lng: -73.9805, name: "Connolly's" }
    };
    upscaleVenues = {
      theConsulate: { lat: 40.7620, lng: -73.9780, name: "The Consulate" },
      monkeyBar: { lat: 40.7610, lng: -73.9720, name: "Monkey Bar" }
    };
    mapCenter = casualVenues.lolita;
    console.log('Map center:', mapCenter);
  }
  // Murray Hill venues
  else if (currentPage.includes('murray-hill') || currentPage.includes('murray-hill.html') || currentPage.includes('/neighborhoods/murray-hill')) {
    console.log('Loading Murray Hill venues');
    casualVenues = {
      albertsBar: { lat: 40.7510, lng: -73.9780, name: "Albert's Bar" },
      taraRose: { lat: 40.7495, lng: -73.9775, name: "Tara Rose" },
      flyingCock: { lat: 40.7490, lng: -73.9770, name: "The Flying Cock" }
    };
    upscaleVenues = {
      flatironRoom: { lat: 40.7506, lng: -73.9817, name: "The Flatiron Room" },
      rainesLawRoom: { lat: 40.7515, lng: -73.9810, name: "Raines Law Room" }
    };
    mapCenter = casualVenues.albertsBar;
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
    upscaleVenues = {
      chezMessy: { lat: 40.8200, lng: -73.9400, name: "Chez Messy" },
      theTerrace: { lat: 40.7950, lng: -73.9450, name: "The Terrace" }
    };
    mapCenter = casualVenues.elKallejon;
    console.log('Map center:', mapCenter);
  }
  // Stuytown venues
  else if (currentPage.includes('stuytown') || currentPage.includes('stuytown.html') || currentPage.includes('/neighborhoods/stuytown')) {
    console.log('Loading Stuytown venues');
    casualVenues = {
      motelNoTell: { lat: 40.7280, lng: -73.9800, name: "Motel No Tell" },
      hiddenTiger: { lat: 40.7285, lng: -73.9805, name: "Hidden Tiger" },
      ottosShrunkenHead: { lat: 40.7290, lng: -73.9810, name: "Otto's Shrunken Head" }
    };
    upscaleVenues = {
      sushiW: { lat: 40.7275, lng: -73.9795, name: "Sushi W" },
      revisionLounge: { lat: 40.7282, lng: -73.9802, name: "ReVision Lounge & Gallery" }
    };
    mapCenter = casualVenues.motelNoTell;
    console.log('Map center:', mapCenter);
  }
  // Soho venues
  else if (currentPageLower.includes('soho') || currentPageFullLower.includes('soho')) {
    console.log('Loading Soho venues');
    casualVenues = {
      crosbyStHotel: { lat: 40.7220, lng: -73.9980, name: "Crosby St Hotel" },
      cleveland19: { lat: 40.7218, lng: -73.9972, name: "19 Cleveland" },
      springLounge: { lat: 40.7224, lng: -73.9981, name: "Spring Lounge" }
    };
    upscaleVenues = {
      littlePrince: { lat: 40.7243, lng: -73.9987, name: "Little Prince" },
      corkWineBar: { lat: 40.7230, lng: -73.9990, name: "Cork Wine Bar" }
    };
    mapCenter = casualVenues.crosbyStHotel;
    console.log('Map center:', mapCenter);
  }
  // Tribeca venues
  else if (currentPageLower.includes('tribeca') || currentPageFullLower.includes('tribeca')) {
    console.log('Loading Tribeca venues');
    casualVenues = {
      tinysBar: { lat: 40.7195, lng: -74.0085, name: "Tiny's & the Bar Upstairs" },
      terroir: { lat: 40.7176, lng: -74.0093, name: "Terroir" },
      nancysWhiskeyPub: { lat: 40.7190, lng: -74.0075, name: "Nancy's Whiskey Pub" }
    };
    upscaleVenues = {
      fouquets: { lat: 40.7185, lng: -74.0095, name: "Fouquet's" },
      greenwichStreetTavern: { lat: 40.7190, lng: -74.0097, name: "Greenwich Street Tavern" }
    };
    mapCenter = casualVenues.tinysBar;
    console.log('Map center:', mapCenter);
  }
  // Lower East Side venues
  else if (currentPageLower.includes('lower-east-side') || currentPageLower.includes('les') || currentPageFullLower.includes('lower-east-side') || currentPageFullLower.includes('les')) {
    console.log('Loading Lower East Side venues');
    casualVenues = {
      parcelleWineBar: { lat: 40.7200, lng: -73.9870, name: "Parcelle Wine Bar" },
      kikis: { lat: 40.7200, lng: -73.9870, name: "Kiki's" },
      bar169: { lat: 40.7209, lng: -73.9873, name: "169 Bar" }
    };
    upscaleVenues = {
      swanRoom: { lat: 40.7162, lng: -73.9925, name: "Swan Room" },
      leDive: { lat: 40.7158, lng: -73.9940, name: "Le Dive" }
    };
    mapCenter = casualVenues.parcelleWineBar;
    console.log('Map center:', mapCenter);
  }
  // Chinatown venues
  else if (currentPageLower.includes('chinatown') || currentPageFullLower.includes('chinatown')) {
    console.log('Loading Chinatown venues');
    casualVenues = {
      theRiver: { lat: 40.7165, lng: -73.9960, name: "The River" },
      elSalzaon: { lat: 40.7160, lng: -73.9965, name: "El Salzaon" },
      whiskeyTavern: { lat: 40.7160, lng: -73.9965, name: "Whiskey Tavern" }
    };
    upscaleVenues = {
      missionChinese: { lat: 40.7165, lng: -73.9960, name: "Mission Chinese" },
      asiaRoma: { lat: 40.7160, lng: -73.9965, name: "Asia Roma" }
    };
    mapCenter = casualVenues.theRiver;
    console.log('Map center:', mapCenter);
  }
  // Financial District venues
  else if (currentPageLower.includes('fidi') || currentPageFullLower.includes('fidi')) {
    console.log('Loading Financial District venues');
    casualVenues = {
      deadRabbit: { lat: 40.7072, lng: -74.0108, name: "Dead Rabbit" },
      stoneStreetTavern: { lat: 40.7048, lng: -74.0108, name: "Stone Street Tavern" },
      ulysses: { lat: 40.7049, lng: -74.0109, name: "Ulysses" }
    };
    upscaleVenues = {
      theBedford: { lat: 40.7048, lng: -74.0108, name: "The Bedford" },
      frauncesTavern: { lat: 40.7045, lng: -74.0105, name: "Fraunces Tavern" }
    };
    mapCenter = casualVenues.deadRabbit;
    console.log('Map center:', mapCenter);
  }
  // Upper East Side venues
  else if (currentPage.includes('ues') || currentPage.includes('ues.html') || currentPage.includes('/neighborhoods/ues')) {
    console.log('Loading Upper East Side venues');
    casualVenues = {
      theJeffrey: { lat: 40.7605, lng: -73.9627, name: "The Jeffrey" },
      uva: { lat: 40.7716, lng: -73.9559, name: "Uva" },
      ryansDaughter: { lat: 40.7785, lng: -73.9515, name: "Ryan's Daughter" }
    };
    upscaleVenues = {
      piccolaCucina: { lat: 40.7620, lng: -73.9680, name: "Piccola Cucina" },
      thePenrose: { lat: 40.7747, lng: -73.9529, name: "The Penrose" }
    };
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
    upscaleVenues = {
      theMillingRoom: { lat: 40.7860, lng: -73.9750, name: "The Milling Room" },
      prohibition: { lat: 40.7865, lng: -73.9755, name: "Prohibition" }
    };
    mapCenter = casualVenues.esBar;
    console.log('Map center:', mapCenter);
  }
  // West Village venues
  else if (currentPage.includes('west-village') || currentPage.includes('west-village.html') || currentPage.includes('/neighborhoods/west-village')) {
    console.log('Loading West Village venues');
    casualVenues = {
      serpentine: { lat: 40.7340, lng: -74.0005, name: "Serpentine" },
      perle: { lat: 40.7335, lng: -74.0003, name: "Perle" },
      johnnysBar: { lat: 40.7330, lng: -74.0001, name: "Johnny's Bar" }
    };
    upscaleVenues = {
      waverlyInn: { lat: 40.7325, lng: -74.0045, name: "Waverly Inn" },
      sognoToscano: { lat: 40.7320, lng: -74.0040, name: "Sogno Toscano" }
    };
    mapCenter = casualVenues.serpentine;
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
    upscaleVenues = {
      theGoodGood: { lat: 40.8080, lng: -73.9400, name: "The Good Good" },
      sugarMonk: { lat: 40.8100, lng: -73.9500, name: "Sugar Monk" }
    };
    mapCenter = casualVenues.theEdgeHarlem;
    console.log('Map center:', mapCenter);
  }
  // Hell's Kitchen venues
  else if (currentPage.includes('hells-kitchen') || currentPage.includes('hells-kitchen.html') || currentPage.includes('/neighborhoods/hells-kitchen')) {
    console.log('Loading Hell\'s Kitchen venues');
    casualVenues = {
      theDickens: { lat: 40.7600, lng: -73.9880, name: "The Dickens" },
      ardesiaWineBar: { lat: 40.7655, lng: -73.9926, name: "Ardesia Wine Bar" },
      beerCulture: { lat: 40.7595, lng: -73.9875, name: "Beer Culture" }
    };
    upscaleVenues = {
      theMarshal: { lat: 40.7610, lng: -73.9900, name: "The Marshal" },
      missNellies: { lat: 40.7585, lng: -73.9870, name: "Miss Nellie's" }
    };
    mapCenter = casualVenues.theDickens;
    console.log('Map center:', mapCenter);
  }
  // Greenwich Village venues
  else if (currentPage.includes('greenwich-village') || currentPage.includes('greenwich-village.html') || currentPage.includes('/neighborhoods/greenwich-village')) {
    console.log('Loading Greenwich Village venues');
    casualVenues = {
      eighthStWineCellar: { lat: 40.7315, lng: -73.9980, name: "8th St Wine Cellar" },
      marltonHotel: { lat: 40.7313, lng: -73.9982, name: "Marlton Hotel" },
      reservoir: { lat: 40.7335, lng: -73.9920, name: "Reservoir" }
    };
    upscaleVenues = {
      arte: { lat: 40.7305, lng: -73.9950, name: "Arte" },
      andSonSteakeasy: { lat: 40.7310, lng: -73.9985, name: "& Son Steakeasy" }
    };
    mapCenter = casualVenues.eighthStWineCellar;
    console.log('Map center:', mapCenter);
  }
  // East Village venues
  else if (currentPage.includes('east-village') || currentPage.includes('east-village.html') || currentPage.includes('/neighborhoods/east-village')) {
    console.log('Loading East Village venues');
    casualVenues = {
      tenDegrees: { lat: 40.7280, lng: -73.9855, name: "Ten Degrees" },
      yucaBar: { lat: 40.7265, lng: -73.9832, name: "Yuca Bar" },
      sophiesBar: { lat: 40.7255, lng: -73.9830, name: "Sophie's Bar" }
    };
    upscaleVenues = {
      buenosAires: { lat: 40.7250, lng: -73.9825, name: "Buenos Aires" },
      loversOfToday: { lat: 40.7245, lng: -73.9820, name: "Lovers of Today" }
    };
    mapCenter = casualVenues.tenDegrees;
    console.log('Map center:', mapCenter);
  }
  // Chelsea venues
  else if (currentPage.includes('chelsea') || currentPage.includes('chelsea.html') || currentPage.includes('/neighborhoods/chelsea') || currentPageFull.includes('chelsea')) {
    console.log('Loading Chelsea venues');
    casualVenues = {
      crownAlley: { lat: 40.742857, lng: -74.000497, name: "Crown Alley" },
      barB: { lat: 40.7410, lng: -73.9995, name: "Bar B" },
      flannerys: { lat: 40.7380, lng: -74.0000, name: "Flannery's" }
    };
    upscaleVenues = {
      chelseaLivingRoom: { lat: 40.7389, lng: -74.0007, name: "Chelsea Living Room" },
      barBonobo: { lat: 40.7400, lng: -73.9990, name: "Bar Bonobo" }
    };
    mapCenter = casualVenues.crownAlley;
    console.log('Map center:', mapCenter);
  } else {
    // Default fallback - should not happen if all neighborhoods are properly defined
    console.warn('No neighborhood match found, using default. Page path:', currentPage, 'Full URL:', currentPageFull);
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

  console.log("Map1 element:", !!mapElement1);
  console.log("Map2 element:", !!mapElement2);

  if (!mapElement1) {
    console.error("Map element not found");
    return;
  }

  // Create first map centered on the appropriate venue
  console.log("Creating map1 with center:", mapCenter);
  console.log("Casual venues to add:", Object.keys(casualVenues));
  
  const map1 = new google.maps.Map(mapElement1, {
    zoom: 12,
    center: mapCenter
  });
  console.log("Map1 created successfully");

  // Add markers for casual venues to map1
  Object.values(casualVenues).forEach(venue => {
    console.log("Adding marker to map1:", venue.name, "at", venue.lat, venue.lng);
    new google.maps.Marker({
      position: { lat: venue.lat, lng: venue.lng },
      map: map1,
      title: venue.name
    });
  });
  console.log("Map1 markers added, total:", Object.keys(casualVenues).length);

  // Create second map - show upscale venues only
  console.log("Checking for map2 - element exists:", !!mapElement2, "upscale venues count:", Object.keys(upscaleVenues).length);
  console.log("Upscale venues:", upscaleVenues);
  
  if (mapElement2 && Object.keys(upscaleVenues).length > 0) {
    console.log("Creating map2 with upscale venues:", Object.keys(upscaleVenues));
    
    // Calculate center point for upscale venues
    const upscaleVenuesArray = Object.values(upscaleVenues);
    const avgLat = upscaleVenuesArray.reduce((sum, v) => sum + v.lat, 0) / upscaleVenuesArray.length;
    const avgLng = upscaleVenuesArray.reduce((sum, v) => sum + v.lng, 0) / upscaleVenuesArray.length;
    
    console.log("Map2 center (upscale venues):", avgLat, avgLng);
    
    const map2 = new google.maps.Map(mapElement2, {
      zoom: 12,
      center: { lat: avgLat, lng: avgLng }
    });
    console.log("Map2 created:", !!map2);

    // Add markers for upscale venues only
    console.log("Adding upscale venue markers to map2:");
    Object.values(upscaleVenues).forEach(venue => {
      console.log("  - Adding marker for:", venue.name, "at", venue.lat, venue.lng);
      new google.maps.Marker({
        position: { lat: venue.lat, lng: venue.lng },
        map: map2,
        title: venue.name
      });
    });
    
    // Fit bounds to show all upscale venue markers
    if (upscaleVenuesArray.length > 1) {
      const bounds = new google.maps.LatLngBounds();
      upscaleVenuesArray.forEach(venue => {
        bounds.extend({ lat: venue.lat, lng: venue.lng });
      });
      map2.fitBounds(bounds);
    }
    
    console.log("Map2 markers added for upscale venues");
  } else if (mapElement2) {
    console.log("Map2 element exists but no upscale venues. Count:", Object.keys(upscaleVenues).length);
  } else {
    console.error("Map2 element not found in DOM");
    // Try to find it again after a delay
    setTimeout(() => {
      const mapElement2Retry = document.getElementById("map2");
      if (mapElement2Retry && Object.keys(upscaleVenues).length > 0) {
        console.log("Found map2 on retry, creating map with upscale venues...");
        const upscaleVenuesArray = Object.values(upscaleVenues);
        const avgLat = upscaleVenuesArray.reduce((sum, v) => sum + v.lat, 0) / upscaleVenuesArray.length;
        const avgLng = upscaleVenuesArray.reduce((sum, v) => sum + v.lng, 0) / upscaleVenuesArray.length;
        
        const map2 = new google.maps.Map(mapElement2Retry, {
          zoom: 12,
          center: { lat: avgLat, lng: avgLng }
        });
        
        Object.values(upscaleVenues).forEach(venue => {
          new google.maps.Marker({
            position: { lat: venue.lat, lng: venue.lng },
            map: map2,
            title: venue.name
          });
        });
        
        if (upscaleVenuesArray.length > 1) {
          const bounds = new google.maps.LatLngBounds();
          upscaleVenuesArray.forEach(venue => {
            bounds.extend({ lat: venue.lat, lng: venue.lng });
          });
          map2.fitBounds(bounds);
        }
      } else {
        console.error("Map2 element still not found after retry or no upscale venues");
      }
    }, 1000);
  }

}

// Initialize map when page loads
function initializeMaps() {
  // Wait for Google Maps API to be available
  if (typeof google !== 'undefined' && google.maps) {
    initMap();
  } else {
    // Retry if Google Maps API hasn't loaded yet
    setTimeout(initializeMaps, 100);
  }
}

// Initialize when DOM is fully ready - use window load to ensure everything is parsed
window.addEventListener("load", () => {
  setTimeout(initializeMaps, 300);
});

// Also try on DOMContentLoaded as backup
if (document.readyState === 'loading') {
  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(initializeMaps, 500);
  });
} else {
  // DOM is already ready, but wait a bit more
  setTimeout(initializeMaps, 500);
} 