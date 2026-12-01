export const galleryImages = Array.from({ length: 8 }, (_, index) => ({
  src: `/images/gallery/${index + 1}.jpg`,
  alt: `Custom tattoo artwork from the Void Tattoo portfolio, piece ${index + 1}`,
}));

export const services = [
  { title: "Custom tattoo design", detail: "Made personal to you" },
  { title: "Black & grey", detail: "Fine detail and contrast" },
  { title: "Colour tattoos", detail: "Bold, considered colour" },
  { title: "Consultations", detail: "Plan your next piece" },
];

export const testimonials = [
  {
    quote:
      "The entire team is extremely kind and friendly. They're fantastic. They're great at what they do, and it's unique. They'll properly consult with you.",
    author: "Jack Geoffrey",
    role: "Tattoo client",
  },
  {
    quote:
      "The entire team is extremely kind and friendly. They will properly consult with you. They're fantastic at what they do, and it's unique.",
    author: "Jack Geoffrey",
    role: "Tattoo client",
  },
  {
    quote:
      "They're great at what they do, and it's unique. The entire team is extremely kind and friendly. They will properly consult with you.",
    author: "Jack Geoffrey",
    role: "Tattoo client",
  },
];

export const articles = [
  {
    image: "/images/resource/article1.jpg",
    title: "What is the story behind tattooing?",
    date: "February 16, 2023",
  },
  {
    image: "/images/resource/article2.jpg",
    title: "Top 10 tattoo myths and misconceptions",
    date: "February 16, 2023",
  },
  {
    image: "/images/resource/article3.jpg",
    title: "The meaning and art of getting a tattoo",
    date: "February 16, 2023",
  },
];
