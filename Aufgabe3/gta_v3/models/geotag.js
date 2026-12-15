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

    /**
     * Create a new GeoTag.
     * @param {string} name The name of the geotag
     * @param {number|string} latitude The latitude coordinate
     * @param {number|string} longitude The longitude coordinate
     * @param {string} [hashtag=''] An optional hashtag
     */
    constructor(name, latitude, longitude, hashtag = '') {
        this.name = name;
        this.latitude = parseFloat(latitude);
        this.longitude = parseFloat(longitude);
        this.hashtag = hashtag;
    }

}

module.exports = GeoTag;
