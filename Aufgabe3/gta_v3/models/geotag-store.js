// File origin: VS1LAB A3

/**
 * This script is a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/**
 * A class for in-memory-storage of geotags 
 */

class InMemoryGeoTagStore {

    // TODO: ... your code here ...

    //Use an array to store a multiset of geotags.- The array must not be accessible from outside the store.
    #geotagsArray = new Array();

    //   Provide a method 'addGeoTag' to add a geotag to the store.

    addGeoTag(geotag) {
        this.#geotagsArray.push(geotag);
    }

    //Provide a method 'removeGeoTag' to delete geo-tags from the store by name.

    removeGeoTag(nameGeoTag) {

        for (let i = geotagsArray.length - 1; i >= 0; i--) {
            if (this.#geotagsArray[i].name === nameGeoTag) {
                this.#geotagsArray.splice(i, 1);
            }
        }
    }

    /*Provide a method 'getNearbyGeoTags' that returns all geotags in the proximity of a location.
    * - The location is given as a parameter.
    * - The proximity is computed by means of a radius around the location. */

    static getNearbyGeoTags(longitude, latitude, radius = 1000) {
        let latInMeters = parseFloat(latitude);
        latInMeters = latInMeters * 111320;
        let longInMeters = parseFloat(longitude);
        longInMeters = longInMeters * 111320 * Math.cos((parseFloat(latitude) * Math.PI) / 180);

        var nearbyTagsArray = [];
        for (let i = 0; i < geotagsArray.length; i++) {
            let latitudeArrayInMeter = parseFloat(geotagsArray[i].latitude);
            latitudeArrayInMeter = latitudeArrayInMeter * 111320;
            let longitudeArrayInMeters = parseFloat(geotagsArray[i].longitude);
            longitudeArrayInMeters = longitudeArrayInMeters * 111320 * Math.cos((parseFloat(geotagsArray[i].latitude) * Math.PI) / 180);
            if ((longitudeArrayInMeters - radius) < longInMeters && longInMeters < (longitudeArrayInMeters + radius) && (latitudeArrayInMeter - radius) < latInMeters && latInMeters < (latitudeArrayInMeter + radius)) {
                nearbyTagsArray.push(geotagsArray[i]);
            }

        }
        return nearbyTagsArray;
    }



    /* Provide a method 'searchNearbyGeoTags' that returns all geotags in the proximity of a location that match a keyword.
    * - The proximity constrained is the same as for 'getNearbyGeoTags'.
    * - Keyword matching should include partial matches from name or hashtag fields. 
    */


    static searchNearbyGeoTags(keyword, longitude, latitude, radius = 1000) {

        var nearbyTagsArray = this.getNearbyGeoTags(longitude, latitude, radius);
        var searchNearbyTagsArray = [];

        const keywordChecked= (keyword || "").trim().toLowerCase(); 
        if(keywordChecked === ""){
            return nearbyTagsArray; 
        }

        for (let i = 0; i < nearbyTagsArray.length; i++) {
            if ((nearbyTagsArray[i].name || "").trim().toLowerCase().includes(keywordChecked) || (nearbyTagsArray[i].hashtag || "").trim().toLowerCase.includes(keywordChecked)) {
                searchNearbyTagsArray.push(nearbyTagsArray[i]);
            }
        }

        return searchNearbyTagsArray;
    }
}

module.exports = InMemoryGeoTagStore
