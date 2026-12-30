// File origin: VS1LAB A2

/* eslint-disable no-unused-vars */

// This script is executed when the browser loads index.html.

// "console.log" writes to the browser's console. 
// The console window must be opened explicitly in the browser.
// Try to find this output in the browser...
console.log("The geoTagging script is going to start...");

// This is the real API.
// If there are problems with it, comment out the line.
GEOLOCATION_API = navigator.geolocation;

let mapManager = new MapManager();

function updateMap(latitude, longitude) {

    mapManager.initMap(latitude, longitude);

    const tagsJson = document.getElementById("map").dataset.tags;
    mapManager.updateMarkers(latitude, longitude, JSON.parse(tagsJson));

    const mapElements = document.querySelectorAll("#mapView, #mapView + span");
    for (const elem of mapElements) {
        elem.remove();
    }
}

/**
 * TODO: 'updateLocation'
 * A function to retrieve the current location and update the page.
 * It is called once the page has been fully loaded.
 */
function updateLocation() {
    const latitude = document.getElementById("latitude").value;
    const longitude = document.getElementById("longitude").value;

    if (!(latitude && longitude)) {
        LocationHelper.findLocation(function(locationHelper) {
            var latitude = locationHelper.latitude;
            var longitude = locationHelper.longitude;

            document.getElementById("latitude").value = latitude;
            document.getElementById("longitude").value = longitude;
            document.getElementById("latitude-hidden").value = latitude;
            document.getElementById("longitude-hidden").value = longitude;

            updateMap(latitude, longitude);
        });
    } else {
        updateMap(latitude, longitude);
    }

    
}


function updateDisplay(tags) {
    const list = document.getElementById("discoveryResults");
    list.innerHTML = "";
    tags.forEach(tag => {
        const li = document.createElement("li");
        li.textContent = tag.name + " (" + tag.latitude + ", " + tag.longitude + ") " + tag.hashtag;
        list.appendChild(li);
    });

    const latitude = document.getElementById("latitude").value;
    const longitude = document.getElementById("longitude").value;
    mapManager.updateMarkers(latitude, longitude, tags);
}

// Wait for the page to fully load its DOM content, then call updateLocation
document.addEventListener("DOMContentLoaded", () => {
    updateLocation();



    document.getElementById("tag-form").addEventListener("submit", async (event) => {
        event.preventDefault();

        const tag = {
            name: document.getElementById("name").value,
            latitude: document.getElementById("latitude").value,
            longitude: document.getElementById("longitude").value,
            hashtag: document.getElementById("hashtag").value
        };

        const response = await fetch("/api/geotags", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(tag)
        });

        const created = await response.json();


        const params = new URLSearchParams({
            latitude: document.getElementById("latitude").value,
            longitude: document.getElementById("longitude").value
        });

        var nearby = await fetch(`/api/geotags?${params}`);
        nearby = await nearby.json()

        updateDisplay(nearby);
    })



    document.getElementById("discoveryFilterForm").addEventListener("submit", async (event) => {
        event.preventDefault();

        const params = new URLSearchParams({
            searchterm: document.getElementById("search").value,
            latitude: document.getElementById("latitude-hidden").value,
            longitude: document.getElementById("longitude-hidden").value
        });

        const response = await fetch(`/api/geotags?${params}`);

        const searched = await response.json();

        updateDisplay(searched);
    })
});