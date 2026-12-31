// File origin: VS1LAB A3

/**
 * This script defines the main router of the GeoTag server.
 * It's a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/**
 * Define module dependencies.
 */

const express = require('express');
const router = express.Router();

/**
 * The module "geotag" exports a class GeoTagStore. 
 * It represents geotags.
 * 
 * TODO: implement the module in the file "../models/geotag.js"
 */
// eslint-disable-next-line no-unused-vars
const GeoTag = require('../models/geotag');

/**
 * The module "geotag-store" exports a class GeoTagStore. 
 * It provides an in-memory store for geotag objects.
 * 
 * TODO: implement the module in the file "../models/geotag-store.js"
 */
// eslint-disable-next-line no-unused-vars
const GeoTagStore = require('../models/geotag-store');

const GeoTagExamples = require('../models/geotag-examples');
const { isValidElement } = require('react');

const store = new GeoTagStore();
const RADIUS = 50;
const PAGE_SIZE = 5;

GeoTagExamples.tagList.forEach(entry => {
    const gt = new GeoTag(entry[0], entry[1], entry[2], entry[3]);

    store.addGeoTag(gt);
});

/**
 * Route '/' for HTTP 'GET' requests.
 * (http://expressjs.com/de/4x/api.html#app.get.method)
 *
 * Requests cary no parameters
 *
 * As response, the ejs-template is rendered without geotag objects.
 */

// TODO: extend the following route example if necessary
router.get('/', (req, res) => {
  res.render('index', { taglist: [], latitude: '', longitude: '' });
});

/**
 * Route '/tagging' for HTTP 'POST' requests.
 * (http://expressjs.com/de/4x/api.html#app.post.method)
 *
 * Requests cary the fields of the tagging form in the body.
 * (http://expressjs.com/de/4x/api.html#req.body)
 *
 * Based on the form data, a new geotag is created and stored.
 *
 * As response, the ejs-template is rendered with geotag objects.
 * All result objects are located in the proximity of the new geotag.
 * To this end, "GeoTagStore" provides a method to search geotags 
 * by radius around a given location.
 */

// TODO: ... your code here ...

router.post('/tagging', (req, res) => {
  const tag = new GeoTag(req.body.name, req.body.latitude, req.body.longitude, req.body.hashtag);
  store.addGeoTag(tag);
  const nearbyTags = store.getNearbyGeoTags(tag, RADIUS);
  res.render('index', { taglist: nearbyTags, latitude: tag.latitude, longitude: tag.longitude });
});

/**
 * Route '/discovery' for HTTP 'POST' requests.
 * (http://expressjs.com/de/4x/api.html#app.post.method)
 *
 * Requests cary the fields of the discovery form in the body.
 * This includes coordinates and an optional search term.
 * (http://expressjs.com/de/4x/api.html#req.body)
 *
 * As response, the ejs-template is rendered with geotag objects.
 * All result objects are located in the proximity of the given coordinates.
 * If a search term is given, the results are further filtered to contain 
 * the term as a part of their names or hashtags. 
 * To this end, "GeoTagStore" provides methods to search geotags 
 * by radius and keyword.
 */

router.post('/discovery', (req, res) => {
  const location = {
    latitude: parseFloat(req.body.latitude),
    longitude: parseFloat(req.body.longitude)
  };

  const search = req.body.search;

  let results;
  if (search) {
    results = store.searchNearbyGeoTags(location, RADIUS, search);
  } else {
    results = store.getNearbyGeoTags(location, RADIUS);
  }

  res.render('index', { taglist: results, latitude: location.latitude, longitude: location.longitude });
});




// API routes (A4)

/**
 * Route '/api/geotags' for HTTP 'GET' requests.
 * (http://expressjs.com/de/4x/api.html#app.get.method)
 *
 * Requests contain the fields of the Discovery form as query.
 * (http://expressjs.com/de/4x/api.html#req.query)
 *
 * As a response, an array with Geo Tag objects is rendered as JSON.
 * If 'searchterm' is present, it will be filtered by search term.
 * If 'latitude' and 'longitude' are available, it will be further filtered based on radius.
 */

router.get('/api/geotags', (req, res) => {
  const location = {
    latitude: parseFloat(req.query.latitude),
    longitude: parseFloat(req.query.longitude)
  };

  const search = req.query.searchterm;
  var page = parseInt(req.query.page);

  if(Number.isNaN(page) || page < 1) {
    page = 1;
  }

  let results;
  if (!Number.isNaN(location.latitude) && !Number.isNaN(location.longitude)) {
    if (search) {
      results = store.searchNearbyGeoTags(location, RADIUS, search);
    } else {
      results = store.getNearbyGeoTags(location, RADIUS);
    }
  } else {
    if (search) {
      results = store.searchGeoTags(search);
    } else {
      results = store.getAllGeoTags();
    }
  }

  const totalCount = results.length;
  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  const resultPage = results.slice((PAGE_SIZE * page) - PAGE_SIZE, (PAGE_SIZE * page));
  
  res.json({
      tags: resultPage,
      page: page,
      totalPages: totalPages,
      totalCount: totalCount
  });
});


/**
 * Route '/api/geotags' for HTTP 'POST' requests.
 * (http://expressjs.com/de/4x/api.html#app.post.method)
 *
 * Requests contain a GeoTag as JSON in the body.
 * (http://expressjs.com/de/4x/api.html#req.body)
 *
 * The URL of the new resource is returned in the header as a response.
 * The new resource is rendered as JSON in the response.
 */

router.post('/api/geotags', (req, res) => {
  const tag = new GeoTag(req.body.name, req.body.latitude, req.body.longitude, req.body.hashtag);
  store.addGeoTag(tag);

  res.location(`/api/geotags/${tag.id}`);
  res.status(201).json(tag);
});

/**
 * Route '/api/geotags/:id' for HTTP 'GET' requests.
 * (http://expressjs.com/de/4x/api.html#app.get.method)
 *
 * Requests contain the ID of a tag in the path.
 * (http://expressjs.com/de/4x/api.html#req.params)
 *
 * The requested tag is rendered as JSON in the response.
 */

router.get('/api/geotags/:id', (req, res) => {
  const tag = store.getGeoTag(req.params.id);
  if (!tag) {
    return res.sendStatus(404);
  }
  res.json(tag);
});

/**
 * Route '/api/geotags/:id' for HTTP 'PUT' requests.
 * (http://expressjs.com/de/4x/api.html#app.put.method)
 *
 * Requests contain the ID of a tag in the path.
 * (http://expressjs.com/de/4x/api.html#req.params)
 * 
 * Requests contain a GeoTag as JSON in the body.
 * (http://expressjs.com/de/4x/api.html#req.query)
 *
 * Changes the tag with the corresponding ID to the sent value.
 * The updated resource is rendered as JSON in the response. 
 */

router.put('/api/geotags/:id', (req, res) => {
  const tag = store.getGeoTag(req.params.id);
  if (!tag) {
    return res.sendStatus(404);
  }
  const changed = new GeoTag(req.body.name, req.body.latitude, req.body.longitude, req.body.hashtag);
  store.changeGeoTag(req.params.id, changed);
  
  res.json(changed);
});


/**
 * Route '/api/geotags/:id' for HTTP 'DELETE' requests.
 * (http://expressjs.com/de/4x/api.html#app.delete.method)
 *
 * Requests contain the ID of a tag in the path.
 * (http://expressjs.com/de/4x/api.html#req.params)
 *
 * Deletes the tag with the corresponding ID.
 * The deleted resource is rendered as JSON in the response.
 */

router.delete('/api/geotags/:id', (req, res) => {
  const tag = store.getGeoTag(req.params.id);
  if (!tag) {
    return res.sendStatus(404);
  }
  store.deleteGeoTag(req.params.id);
  res.json(tag);
});

module.exports = router;
