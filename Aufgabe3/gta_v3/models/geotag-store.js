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


    // TODO!!!!

    /*Provide a method 'getNearbyGeoTags' that returns all geotags in the proximity of a location.
    * - The location is given as a parameter.
    * - The proximity is computed by means of a radius around the location. */

    getNearbyGeoTags(longitude, latitude, radius) {
     GeoTag nearbyTagsArray = new Array();
        for (let i = 0; i < geotagsArray.length; i++) {
            if ((this.geotagsArray[i].location - 1) || (this.geotagsArray[i].location + 1) == location) {
                nearbyTagsArray.push(this.geotagsArray[i]);
            }
            return nearbyTagsArray;
        }


    }



 /* Provide a method 'searchNearbyGeoTags' that returns all geotags in the proximity of a location that match a keyword.
 * - The proximity constrained is the same as for 'getNearbyGeoTags'.
 * - Keyword matching should include partial matches from name or hashtag fields. 
 */

 GeoTag searchNearbyGeoTags(name, hashtag, location) {

    GeoTag searchNearbyTagsArray = new Array();

        searchNearbyTagsArray = getNearbyGeoTags(location);

        for (let i = 0; i < searchNearbyTagsArray.length; i++) {
            if (searchNearbyTagsArray[i].name == )

   }



        return searchNearbyTagsArray;

    }


}

module.exports = InMemoryGeoTagStore
