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
    getCurrentPosition: function (onsuccess) {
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
 * updateLocation:
 * A function to retrieve the current location and update the page.
 * It is called once the page has been fully loaded.
 */
function updateLocation() {

    const mapElements = document.querySelectorAll("#mapView, #mapView + span");
    for (const elem of mapElements) {
        elem.remove();
    }

    const taglist_json = document.getElementById("map").getAttribute("data-tags");
    const taglistArray = JSON.parse(taglist_json);
    /* TODO: erweitern 
    auslesen der geeigneten Formularfelder im DOM, testen, ob schon Koordinaten eingetragen sind
    aufrufen der Methode LocationHelder.fhindLocation() nur noch, wenn es Situation erfordert */
    if (
        document.getElementById('latitude').value.trim() === '' ||
        document.getElementById('longitude').value.trim() === '' ||
        document.getElementById('latitude-hidden').value.trim() === '' ||
        document.getElementById('longitude-hidden').value.trim() === '') {


        LocationHelper.findLocation(function (locationHelper) {

            var latitude = locationHelper.latitude;
            var longitude = locationHelper.longitude;

            document.getElementById("latitude").value = latitude;
            document.getElementById("longitude").value = longitude;
            document.getElementById("latitude-hidden").value = latitude;
            document.getElementById("longitude-hidden").value = longitude;


            var mapManager = new MapManager();

            mapManager.initMap(latitude, longitude);



            mapManager.updateMarkers(latitude, longitude, taglistArray);

        });
    }

    else {
        var mapManager = new MapManager();

        const latitude = document.getElementById("latitude").value.trim();
        const longitude = document.getElementById("longitude").value.trim();

        mapManager.initMap(latitude, longitude);
        mapManager.updateMarkers(latitude, longitude,taglistArray);

    }
}


// Wait for the page to fully load its DOM content, then call updateLocation
document.addEventListener("DOMContentLoaded", () => {
    updateLocation();
});