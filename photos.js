---
---
// You do not need to edit this file when you add photos.
// GitHub fills in this list from the "photos" folder every time you upload.
const FILES = [
{% for f in site.static_files %}{% if f.path contains '/photos/' %}{{ f.path | jsonify }},
{% endif %}{% endfor %}];

// Extra photos from other places. Empty for now, but the website needs this line.
const FIRST_PHOTOS = [];
