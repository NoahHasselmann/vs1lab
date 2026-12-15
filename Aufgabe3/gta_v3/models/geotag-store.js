// File origin: VS1LAB A3

/**
 * This script is a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/**
 * A class for in-memory-storage of geotags
 * 
 * Use an array to store a multiset of geotags.
 * - The array must not be accessible from outside the store.
 * 
 * Provide a method 'addGeoTag' to add a geotag to the store.
 * 
 * Provide a method 'removeGeoTag' to delete geo-tags from the store by name.
 * 
 * Provide a method 'getNearbyGeoTags' that returns all geotags in the proximity of a location.
 * - The location is given as a parameter.
 * - The proximity is computed by means of a radius around the location.
 * 
 * Provide a method 'searchNearbyGeoTags' that returns all geotags in the proximity of a location that match a keyword.
 * - The proximity constrained is the same as for 'getNearbyGeoTags'.
 * - Keyword matching should include partial matches from name or hashtag fields. 
 */
const GeoTagExamples = require('./geotag-examples');

class InMemoryGeoTagStore {

    #geoTags = [];

    /**
     * Create a new InMemoryGeoTagStore.
     * @param {boolean} [populate=true] Whether to populate the store with example geotags
     */
    constructor(populate = true) {
        if (populate) {
            GeoTagExamples.populateStore(this);
        }
    }

    /**
     * Add a geotag to the store.
     * @param {object} geoTag The GeoTag instance to add
     */
    addGeoTag(geoTag) {
        this.#geoTags.push(geoTag);
    }

    /**
     * Remove all geotags with the given name from the store.
     * @param {string} name The name of the geotag(s) to remove
     */
    removeGeoTag(name) {
        this.#geoTags = this.#geoTags.filter(tag => tag.name !== name);
    }

    /**
     * Compute the Haversine distance in kilometers between two coordinates.
     * @param {number} lat1
     * @param {number} lon1
     * @param {number} lat2
     * @param {number} lon2
     * @returns {number} Distance in km
     */
    #distanceKm(lat1, lon1, lat2, lon2) {
        const toRad = deg => (deg * Math.PI) / 180;
        const earthRadiusKm = 6371;
        const dLat = toRad(lat2 - lat1);
        const dLon = toRad(lon2 - lon1);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return earthRadiusKm * c;
    }

    /**
     * Return all geotags in the proximity of a location.
     * @param {number|string} latitude Center latitude
     * @param {number|string} longitude Center longitude
     * @param {number} [radius=10] Search radius in kilometers
     * @returns {object[]} Nearby GeoTag objects
     */
    getNearbyGeoTags(latitude, longitude, radius = 10) {
        const lat = parseFloat(latitude);
        const lon = parseFloat(longitude);
        if (Number.isNaN(lat) || Number.isNaN(lon)) {
            return [];
        }
        return this.#geoTags.filter(
            tag => this.#distanceKm(lat, lon, tag.latitude, tag.longitude) <= radius
        );
    }

    /**
     * Return all geotags in the proximity of a location that match a keyword
     * (partial case-insensitive match in name or hashtag).
     * @param {number|string} latitude Center latitude
     * @param {number|string} longitude Center longitude
     * @param {string} keyword Search keyword
     * @param {number} [radius=10] Search radius in kilometers
     * @returns {object[]} Matching nearby GeoTag objects
     */
    searchNearbyGeoTags(latitude, longitude, keyword, radius = 10) {
        const nearby = this.getNearbyGeoTags(latitude, longitude, radius);
        if (!keyword || !keyword.trim()) {
            return nearby;
        }
        const term = keyword.trim().toLowerCase();
        return nearby.filter(tag =>
            (tag.name && tag.name.toLowerCase().includes(term)) ||
            (tag.hashtag && tag.hashtag.toLowerCase().includes(term))
        );
    }

}

module.exports = InMemoryGeoTagStore
