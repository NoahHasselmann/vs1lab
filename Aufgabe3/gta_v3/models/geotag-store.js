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

const GeoTag = require('./geotag');

class InMemoryGeoTagStore{
    #tags;
    constructor() {
        this.#tags = [];
    }

    addGeoTag(latitude, longitude, name, hashtag) {
        const tag = new GeoTag(latitude, longitude, name, hashtag);
        this.#tags.push(tag);
        return tag;
    }
    
    removeGeoTag(name) {
        for (let i = 0; i < this.#tags.length; i++) {
            if (this.#tags[i].name === name) {
                this.#tags.splice(i, 1);
                return true;
            }
        }
        return false;
    }

    getNearbyGeoTags(latitude, longitude, radius) {
        let nearby = [];

        for (let i = 0; i < this.#tags.length; i++) {
            let distance = this.calculateDistance(this.#tags[i].latitude, this.#tags[i].longitude, latitude, longitude);

            if(distance <= radius) {
                nearby.push(this.#tags[i]);
            }
        }
     
        return nearby;
    }

    searchNearbyGeoTags(search, latitude, longitude, radius){
        let nearby = this.getNearbyGeoTags(latitude, longitude, radius);
        let keywordLower = search.toLowerCase();
        let result = [];

        for (let i = 0; i < nearby.length; i++) {
            let tag = nearby[i];
            let nameMatch = tag.name && tag.name.toLowerCase().includes(keywordLower);
            let hashtagMatch = tag.hashtag && tag.hashtag.toLowerCase().includes(keywordLower);

            if(nameMatch || hashtagMatch) {
                result.push(tag);
            }
        }

        return result;
    }


    calculateDistance(latitude1, longitude1, latitude2, longitude2) {
        const erdradius = 6371 //in Kilometern

        let dLat = this.toRad(latitude2 - latitude1);
        let dLon = this.toRad(longitude2 - longitude1);
        
        const lat1Rad = this.toRad(latitude1);
        const lat2Rad = this.toRad(latitude2);
        
        // Haversine-Formel
        const a = 
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.sin(dLon / 2) * Math.sin(dLon / 2) * 
            Math.cos(lat1Rad) * Math.cos(lat2Rad);
            
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        
        return erdradius * c; // Entfernung in km
    }

    toRad(deg) {
        return deg * (Math.PI / 180);
    }
}


module.exports = InMemoryGeoTagStore