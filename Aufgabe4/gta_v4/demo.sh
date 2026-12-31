#!/bin/bash
BASE=http://localhost:3000/api/geotags

echo "--- 1. Erstellen ---
"
RESPONSE=$(curl -s -i -X POST "$BASE" \
  -H "Content-Type: application/json" \
  -d '{"name":"Mensa","latitude":49.015358,"longitude":8.394289,"hashtag":"#food"}')

echo "$RESPONSE"

ID=$(echo "$RESPONSE" | grep -i '^Location:' | grep -o '[0-9]\+')


echo "

--- 2. Auslesen ---
"
curl -i $BASE/$ID

echo "

--- 3. Ändern ---
"
curl -i -X PUT $BASE/$ID \
  -H "Content-Type: application/json" \
  -d '{"name":"Provisorische Mensa","latitude":49.015358,"longitude":8.394289,"hashtag":"#food"}'


echo "

--- 4. Suchen ---
"
echo "- Alle Tags:"
curl -i "http://localhost:3000/api/geotags"

echo "

- In der Nähe von latitude=49.01, longitude=8.40"
curl -i "http://localhost:3000/api/geotags?latitude=49.01&longitude=8.40"

echo "

- In der Nähe von latitude=49.01, longitude=8.40 und mit Suchwort 'edu'"
curl -i "http://localhost:3000/api/geotags?latitude=49.01&longitude=8.40&searchterm=edu"

echo "

- Suchwort 'Provisorische'"
curl -i "http://localhost:3000/api/geotags?searchterm=Provisorische"


echo "

--- 5. Löschen ---
"
curl -i -X DELETE $BASE/$ID

echo "

--- 6. Auslesen nach dem Löschen (erwartet: 404) ---
"
curl -i "$BASE/$ID"
echo