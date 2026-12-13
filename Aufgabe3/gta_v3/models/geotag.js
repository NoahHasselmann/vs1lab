// File origin: VS1LAB A3

/**
 * This script is a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/** * 
 * A class representing geotags.
 * GeoTag objects should contain at least all fields of the tagging form.
 */
class GeoTag {
    #name;
    #latitude;
    #longitude;
    #hashtag;
    // TODO: ... your code here ...
    constructor(name, latitude, longitude, hashtag) {
        this.#name = name;
        this.#longitude = longitude;
        this.#latitude = latitude;
        this.#hashtag = hashtag;

    }

    get name() {
        return this.#name;
    }
    set name(value) {
        this.#name = value;
    }

    get longitude() {
        return this.#longitude;
    }
    set longitude(value) {
        this.#longitude = value;
    }
    get latitude() {
        return this.#latitude;
    }
    set latitude(value) {
        this.#latitude = value;
    }
    
    get hashtag() {
        return this.#hashtag;
    }

    set hashtag(value) {
        this.#hashtag = value;
    }

}

module.exports = GeoTag;
