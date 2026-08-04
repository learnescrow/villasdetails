// Shared villa data — single source for the cards section and the gallery.
// Swap images, prices and links here for the real listings.

export const villas = [
  {
    name: "villa serena",
    location: "Ubud, Bali",
    price: "€320",
    rating: 5,
    reviewCount: 128,
    summary: "3 bedrooms · sleeps 6 · private pool",
    theme: "bg-[#FF5C00] text-black",
    link: "#",
    bedrooms: 3,
    parking: 3,
    pool: "Yes",
    amenities: "Bar, Sharing pool, Air conditioning, Wifi, Cinema room, BBQ, Garden",
    contact: "stay@truus.co",
    images: [
      "/images/villa-1-01.jpg",
      "/images/villa-1-02.jpg",
      "/images/villa-1-03.jpg",
      "/images/villa-1-04.jpg",
      "/images/villa-1-05.jpg",
      "/images/villa-1-06.jpg",
      "/images/villa-1-07.jpg"
    ]
  },
  {
    name: "villa azzurra",
    location: "Amalfi Coast, Italy",
    price: "€450",
    rating: 5,
    reviewCount: 94,
    summary: "4 bedrooms · sleeps 8 · sea view terrace",
    theme: "bg-[#7B96FF] text-black",
    link: "#",
    bedrooms: 4,
    parking: 2,
    pool: "Yes",
    amenities: "Sea view terrace, Infinity pool, Air conditioning, Wifi, Outdoor dining, BBQ",
    contact: "stay@truus.co",
    images: [
      "/images/villa-2-01.jpg",
      "/images/villa-2-02.jpg",
      "/images/villa-2-03.jpg",
      "/images/villa-2-04.jpg",
      "/images/villa-2-05.jpg",
      "/images/villa-2-06.jpg"
    ]
  },
  {
    name: "villa mirador",
    location: "Marbella, Spain",
    price: "€275",
    rating: 5,
    reviewCount: 76,
    summary: "2 bedrooms · sleeps 4 · rooftop & bbq",
    theme: "bg-[#F0BEFA] text-black",
    link: "#",
    bedrooms: 2,
    parking: 1,
    pool: "Rooftop plunge pool",
    amenities: "Rooftop terrace, BBQ, Air conditioning, Wifi, Smart TV, Free parking",
    contact: "stay@truus.co",
    images: [
      "/images/villa-3-01.jpg",
      "/images/villa-3-02.jpg",
      "/images/villa-3-03.jpg",
      "/images/villa-3-04.jpg",
      "/images/villa-3-05.jpg",
      "/images/villa-3-06.jpg",
      "/images/villa-3-07.jpg"
    ]
  }
];

// Every villa photo flattened into one list, used by the gallery section.
export const galleryImages = villas.flatMap((villa, villaIndex) =>
  villa.images.map((image, idx) => ({
    image,
    villa: villa.name,
    location: villa.location,
    theme: villa.theme,
    link: villa.link,
    villaIndex,
    slide: idx,
    photoIndex: idx + 1,
    photoCount: villa.images.length
  }))
);

export default villas;
