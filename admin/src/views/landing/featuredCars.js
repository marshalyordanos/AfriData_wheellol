/* Models shown in the "Cars ready for the road" section. Prices are
   deliberately not shown on the site. The cards are laid out for
   five models: three across, then two wider ones (see .wl-cars in
   landing.css).

   The photos are not the owners' cars. Each is a freely licensed photo
   of the model from Wikimedia Commons, cropped, with number plates and
   stickers blurred (public/landing/cars/). The page says so, and lists
   the credits that the CC BY and CC BY-SA licences require. Keep
   `credit` filled in when you swap a photo. */

const CC_BY_SA_4 = { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" };

export const FEATURED_CARS = [
  {
    make: "Toyota",
    model: "Land Cruiser 76",
    type: "4x4 wagon",
    blurb: "Five doors and room for luggage, for long trips on rough roads.",
    photo: "/landing/cars/toyota-land-cruiser-76.jpg",
    // Taken in Bale Mountains National Park, Ethiopia.
    credit: {
      author: "Nina R",
      license: { name: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0/" },
      source: "https://commons.wikimedia.org/wiki/File:Bale_Mountains_National_Park_(49849649861).jpg",
    },
  },
  {
    make: "Toyota",
    model: "Land Cruiser 79",
    type: "4x4 pickup",
    blurb: "A pickup with an open bed for gear, supplies and work trips.",
    photo: "/landing/cars/toyota-land-cruiser-79.jpg",
    credit: {
      author: "Ethan Llamas",
      license: CC_BY_SA_4,
      source: "https://commons.wikimedia.org/wiki/File:2022_Toyota_Land_Cruiser_79_pickup_truck,_06-30-2024.jpg",
    },
  },
  {
    make: "Toyota",
    model: "Land Cruiser 78",
    type: "Troop carrier",
    blurb: "A long body with seats for a group and their bags.",
    photo: "/landing/cars/toyota-land-cruiser-78.jpg",
    credit: {
      author: "Novoklimov",
      license: { name: "CC0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
      source: "https://commons.wikimedia.org/wiki/File:Toyota_Land_Cruiser_(J70,_2007%E2%80%932023)_01.jpg",
    },
  },
  {
    make: "Toyota",
    model: "Land Cruiser Prado",
    type: "4x4 SUV",
    blurb: "Comfortable on the highway and capable off it.",
    photo: "/landing/cars/toyota-land-cruiser-prado.jpg",
    credit: {
      author: "EurovisionNim",
      license: CC_BY_SA_4,
      source:
        "https://commons.wikimedia.org/wiki/File:2018_Toyota_Land_Cruiser_Prado_(GDJ150R)_VX_4WD_wagon_(2018-06-05)_01.jpg",
    },
  },
  {
    make: "Toyota",
    model: "Hilux Double Cabin",
    type: "Double-cab pickup",
    blurb: "Four doors, five seats and an open bed at the back.",
    photo: "/landing/cars/toyota-hilux-double-cabin.jpg",
    credit: {
      author: "Srđan Popović",
      license: CC_BY_SA_4,
      source: "https://commons.wikimedia.org/wiki/File:Granit_2023_-_129_-_Toyota_Hilux.jpg",
    },
  },
];
