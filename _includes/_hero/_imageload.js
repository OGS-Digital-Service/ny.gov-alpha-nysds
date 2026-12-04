// Array of image objects
const images = [
  {
        src: "https://www.ny.gov/sites/default/files/2026-12/NYGov_Winter_SacandagaRiver.jpg",
        alt: "Snow-covered trees line the East Branch Sacandaga River in winter.",
        caption: "East Branch Sacandaga River – Wells, NY",
        focalPoint: "center"
    },
    {
        src: "https://www.ny.gov/sites/default/files/2026-12/NYGov_Winter_OverlookBeach.jpg",
        alt: "Snow-covered sand dunes and a wooden fence at Overlook Beach.",
        caption: "Overlook Beach – Babylon, NY",
        focalPoint: "center"
    },
    {
        src: "https://www.ny.gov/sites/default/files/2026-12/NYGov_Winter_NiagaraFalls.jpg",
        alt: "Snow and ice cover the Cave of the Winds boardwalk and rock formations near Niagara Falls.",
        caption: "Niagara Falls State Park – Niagara Falls, NY",
        focalPoint: "right"
    },
    {
        src: "https://www.ny.gov/sites/default/files/2026-12/NYGov_Winter_GoreSkiing.jpg",
        alt: "A skier descends a snow-covered slope at Gore Mountain with snow-covered trees and mountains in the background.",
        caption: "Skiing at Gore Mountain – North Creek, NY ",
        focalPoint: "center"
    },
    {
        src: "https://www.ny.gov/sites/default/files/2026-12/NYGov_Winter_BuffaloIceSkating_0.jpg",
        alt: "People ice skating on an outdoor rink at Canalside in downtown Buffalo at night.",
        caption: "Ice Skating at Canalside – Buffalo, NY",
        focalPoint: "right"
    },
    {
        src: "https://www.ny.gov/sites/default/files/2026-12/NYGov_Winter_CapitolTree.jpg",
        alt: "A decorated Christmas tree stands in front of the New York State Capitol building at dusk",
        caption: "Christmas tree at the Empire State Plaza – Albany, NY",
        focalPoint: "center"
    },
    {
        src: "https://www.ny.gov/sites/default/files/2026-12/NYGov_Winter_MtMarcy.jpg",
        alt: "Snow-covered trees line the Hudson River with Mount Marcy in the distance.",
        caption: "Mt. Marcy and frozen Hudson River – Newcomb, NY",
        focalPoint: "center"
    },
    {
        src: "https://www.ny.gov/sites/default/files/2026-12/NYGov_Winter_RadioCity.jpg",
        alt: "Large red holiday ornaments displayed beside a fountain at Rockefeller Center, with Radio City Music Hall and illuminated trees visible at night.",
        caption: "Holiday display at Rockefeller Center – New York, NY",
        focalPoint: "center"
    }
];


function loadRandomImage() {
  const randomIndex = Math.floor(Math.random() * images.length);
  const selectedImage = images[randomIndex];

  const imageElement = document.getElementById('random-reload-image');
  const captionElement = document.getElementById('random-reload-caption');

  // Update the image and caption
  imageElement.src = selectedImage.src;
  imageElement.alt = selectedImage.alt;
  captionElement.textContent = selectedImage.caption;

  // Remove any previous focal-point classes
  imageElement.classList.remove(
    'object-left',
    'object-center',
    'object-right'
  );

  // Add the focal-point class based on the selected image
  imageElement.classList.add(`object-${selectedImage.focalPoint}`);
}

// Load a random image when the page loads
window.addEventListener('load', loadRandomImage);
