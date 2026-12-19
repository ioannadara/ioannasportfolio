
// Automatically adjust image map coordinates when images resize

const imageMaps = document.querySelectorAll("img[usemap]");

imageMaps.forEach(image => {
  const mapName = image.getAttribute("usemap").replace("#", "");
  const map = document.querySelector(`map[name="${mapName}"]`);

  if (!map) return;

  const areas = map.querySelectorAll("area");

  function updateCoordinates() {
    if (!image.naturalWidth || !image.naturalHeight) return;

    const scaleX = image.clientWidth / image.naturalWidth;
    const scaleY = image.clientHeight / image.naturalHeight;

    areas.forEach(area => {
      if (!area.dataset.originalCoords) {
        area.dataset.originalCoords = area.coords;
      }

      const originalCoords = area.dataset.originalCoords
        .split(",")
        .map(Number);

      const scaledCoords = originalCoords.map((coord, index) => {
        return coord * (index % 2 === 0 ? scaleX : scaleY);
      });

      area.coords = scaledCoords.join(",");
    });
  }

  image.addEventListener("load", updateCoordinates);

  if (image.complete) {
    updateCoordinates();
  }

  window.addEventListener("resize", updateCoordinates);
});

// Automatically display the current year in the footer

const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
