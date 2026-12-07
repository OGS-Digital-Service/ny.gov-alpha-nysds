// Array of image objects
const images = [
  {
        src: "/sites/default/files/2026-09/GKH_ChildCareConstructionFund.jpg",
        alt: "hildren gather around Governor Hochul in a classroom as she smiles.",
        caption: "<a href='https://www.governor.ny.gov' class='text-link hover:decoration-2 focus:decoration-2'>Governor Hochul</a> greets students at an event marking progress towards universal child care – Brooklyn, NY",
        focalPoint: "center"
    },
    {
        src: "/sites/default/files/2026-09/GKH_DataCenterMoratorium.jpg",
        alt: "Governor Hochul holds a signed document while three people applaud behind her. Governor Hochul is in an olive-green blazer, holding an official document as three standing adults applaud behind her. The U.S. and New York State flags are visible in the background.",
        caption: "<a href='https://www.governor.ny.gov' class='text-link hover:decoration-2 focus:decoration-2'>Governor Hochul</a> signs Executive Order to create the nation’s first moratorium on new hyperscale data centers – Brooklyn, NY",
        focalPoint: "center"
    },
    {
        src: "/sites/default/files/2026-09/GKH_LowerAutoInsurance.jpg",
        alt: "Governor Hochul at a bill signing in an auto repair shop. Governor Hochul sits at a table inside of an auto repair garage, pointing towards a signed document. Workers in mechanic uniforms stand around them.",
        caption: "<a href='https://www.governor.ny.gov' class='text-link hover:decoration-2 focus:decoration-2'>Governor Hochul</a> secures reforms to lower auto insurance premiums – New York, NY",
        focalPoint: "center"
    },
    {
        src: "/sites/default/files/2026-09/GKH_SummerFoodAssistance.jpg",
        alt: "Governor Hochul talks with a student in a classroom. Governor Hochul leans over a table in a bright yellow classroom to speak with seated student wearing matching purple t-shirts.",
        caption: "<a href='https://www.governor.ny.gov' class='text-link hover:decoration-2 focus:decoration-2'>Governor Hochul</a> has signed nation-leading legislation to protect kids online – New York, NY",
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
        caption: "Ice skating at Canalside – Buffalo, NY",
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
        caption: "Mount Marcy – Newcomb, NY",
        focalPoint: "center"
    },
    {
        src: "https://www.ny.gov/sites/default/files/2026-12/NYGov_Winter_RadioCity.jpg",
        alt: "Large red holiday ornaments displayed beside a fountain at Rockefeller Center, with Radio City Music Hall and illuminated trees visible at night.",
        caption: "Holiday display at Rockefeller Center – New York, NY",
        focalPoint: "center"
    },
    {
        src: "/sites/default/files/styles/hero_wide_tall/public/2026-09/GKH_KeepingNewYorkersSafe.jpg?h=b5f6a62e&itok=MIRLdLjn&focal_point_preview_value=50x50",
        alt: "Governor Hochul stands at a podium with several law enforcement officers and staff",
        caption: "<a href='https://www.governor.ny.gov' class='text-link hover:decoration-2 focus:decoration-2'>Governor Hochul</a> announces implementation of her new law to stand against ICE overreach – Albany, NY",
        focalPoint: "right"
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


   if (selectedImage.caption.includes("<")) {
    captionElement.innerHTML = selectedImage.caption; // Use innerHTML to render HTML content
   }
    else {
    captionElement.textContent = selectedImage.caption; // Use textContent for plain text
   }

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
