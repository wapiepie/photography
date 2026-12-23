---
---
// You do not need to edit this file when you add photos.
// GitHub fills in this list from the "photos" folder every time you upload.
const FILES = [
{% for f in site.static_files %}{% if f.path contains '/photos/' %}{{ f.path | jsonify }},
{% endif %}{% endfor %}];

// The first photos, stored on wapiepie.github.io. Delete a line to remove one.
const FIRST_PHOTOS = [
  { folder: "Wildlife", file: "/photo-3.webp" },
  { folder: "Portrait", file: "/photo-2.webp" },
  { folder: "Event", file: "/photo-1.webp" },
  { folder: "Lifestyle", file: "/photo-4.webp" },
  { folder: "Architecture", file: "/photo-5.webp" },
];
