#!/bin/bash
BASE=http://localhost:3000/api/geotags

echo "

--- Pagination ---

Page 1:"
curl -i "$BASE?page=1"
echo
echo "

Page 3:"
curl -i "$BASE?page=3"
echo
echo "

Page 2 with searchterm:"
curl -i "$BASE?searchterm=campus&page=2"
echo