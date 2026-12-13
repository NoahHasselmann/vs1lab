// File origin: VS1LAB A2

/* eslint-disable no-unused-vars */

// This script is executed when the browser loads index.html.

// "console.log" writes to the browser's console. 
// The console window must be opened explicitly in the browser.
// Try to find this output in the browser...
console.log("The geoTagging script is going to start...");

// Here the API used for geolocations is selected
// The following declaration is a 'mockup' that always works and returns a fixed position.
var GEOLOCATION_API = {
    getCurrentPosition: function(onsuccess) {
        onsuccess({
            "coords": {
                "latitude": 49.013790,
                "longitude": 8.390071,
                "altitude": null,
                "accuracy": 39,
                "altitudeAccuracy": null,
                "heading": null,
                "speed": null
            },
            "timestamp": 1775140116396
        });
    }
};

// This is the real API.
// If there are problems with it, comment out the line.
GEOLOCATION_API = navigator.geolocation;

/**
 * TODO: 'updateLocation'
 * A function to retrieve the current location and update the page.
 * It is called once the page has been fully loaded.
 */
function updateLocation() {
    const lat = document.getElementById("latitude").value;
    const lon = document.getElementById("longitude").value;

    if (lat !== "" && lon !== "") {
        // Koordinaten vom Server schon vorhanden: keine Geolocation nötig
        showMap(lat, lon);
        return;
    }

    LocationHelper.findLocation(function (locationHelper) {
        const latitude = locationHelper.latitude;
        const longitude = locationHelper.longitude;

        document.getElementById("latitude").value = latitude;
        document.getElementById("longitude").value = longitude;
        document.getElementById("latitude-hidden").value = latitude;
        document.getElementById("longitude-hidden").value = longitude;

        showMap(latitude, longitude);
    });
}

function showMap(latitude, longitude) {
    // Platzhalter entfernen, bevor Leaflet das div benutzt
    document.querySelectorAll("#mapView, #mapView + span")
        .forEach((elem) => elem.remove());

    // GeoTags des aktuellen Suchergebnisses aus data-tags lesen
    const tags = JSON.parse(document.getElementById("map").dataset.tags || "[]");

    const mapManager = new MapManager();
    mapManager.initMap(latitude, longitude);
    mapManager.updateMarkers(latitude, longitude, tags);
}

// Wait for the page to fully load its DOM content, then call updateLocation
document.addEventListener("DOMContentLoaded", () => {
    updateLocation();
});