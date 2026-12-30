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
class InMemoryGeoTagStore{

    #geotags = [];

    #distance(lat1, lon1, lat2, lon2) {
        const R = 6371;
        const toRad = deg => deg * Math.PI / 180;
        const dLat = toRad(lat2 - lat1);
        const dLon = toRad(lon2 - lon1);
        const a = Math.sin(dLat / 2) ** 2
                + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
        return 2 * R * Math.asin(Math.sqrt(a));
    }

    #nextId = 0

    #getNextId() {
        const nextId = this.#nextId
        this.#nextId++
        return nextId
    }

    getGeoTag(id) {
        id = Number(id)
        return this.#geotags.find(tag => id === tag.id);
    }

    changeGeoTag(id, geotag) {
        id = Number(id)
        const position = this.#geotags.findIndex(tag => id === tag.id)
        if(position === -1) {
            return undefined
        }
        geotag.id = id
        this.#geotags[position] = geotag
        return geotag
    }

    deleteGeoTag(id) {
        id = Number(id)
        const old = this.#geotags.find(tag => tag.id === id);
        this.#geotags = this.#geotags.filter(tag => tag.id !== id);
        return old
    }

    addGeoTag(geotag) {
        geotag.id = this.#getNextId();
        this.#geotags.push(geotag);
    }

    removeGeoTag(name) {
        this.#geotags = this.#geotags.filter(tag => tag.name !== name);
    }

    getAllGeoTags(){
        const allTags = [...this.#geotags];
        return allTags;
    }

    getNearbyGeoTags(location, radius) {
        const nearbyTags = this.#geotags.filter(tag => this.#distance(tag.latitude, tag.longitude, location.latitude, location.longitude) <= radius);

        return nearbyTags;
    }

    searchNearbyGeoTags(location, radius, keyword) {
        const filterRadius = this.getNearbyGeoTags(location, radius);
        const filterKeyword = filterRadius.filter(tag => tag.name.toLowerCase().includes(keyword.toLowerCase()) || tag.hashtag.toLowerCase().includes(keyword.toLowerCase()));

        return filterKeyword;
    }

    searchGeoTags(keyword) {
        const filterKeyword = this.#geotags.filter(tag => tag.name.toLowerCase().includes(keyword.toLowerCase()) || tag.hashtag.toLowerCase().includes(keyword.toLowerCase()));

        return filterKeyword;
    }
}

module.exports = InMemoryGeoTagStore;