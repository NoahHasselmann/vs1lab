// File origin: VS1LAB A3

/* global LocationHelper, MapManager */
/* eslint-disable no-unused-vars */

// This script is executed when the browser loads the page.
console.log("The geoTagging script is going to start...");

/**
 * Retrieve the current location (if not already provided by the server)
 * and update the form fields and Leaflet map including GeoTag markers.
 */
function updateLocation() {
    const latInput = document.getElementById("latitude");
    const lonInput = document.getElementById("longitude");
    const latHiddenInput = document.getElementById("latitude-hidden");
    const lonHiddenInput = document.getElementById("longitude-hidden");
    const mapElement = document.getElementById("map");

    const taglistJson = mapElement.dataset.tags;
    const taglist = taglistJson ? JSON.parse(taglistJson) : [];

    const renderMap = function(latitude, longitude) {
        latInput.value = latitude;
        lonInput.value = longitude;
        latHiddenInput.value = latitude;
        lonHiddenInput.value = longitude;

        const mapManager = new MapManager();
        mapManager.initMap(latitude, longitude);
        mapManager.updateMarkers(latitude, longitude, taglist);

        const mapElements = document.querySelectorAll("#mapView, #mapView + span");
        for (const elem of mapElements) {
            elem.remove();
        }
    };

    const existingLat = latInput.value.trim();
    const existingLon = lonInput.value.trim();

    if (existingLat && existingLon) {
        renderMap(existingLat, existingLon);
    } else {
        LocationHelper.findLocation(function(locationHelper) {
            renderMap(locationHelper.latitude, locationHelper.longitude);
        });
    }
}

// Wait for the page to fully load its DOM content, then call updateLocation
document.addEventListener("DOMContentLoaded", () => {
    updateLocation();
});
