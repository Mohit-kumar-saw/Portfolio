import dentalClinic from "../image/dental-clinic.jpg";
import gigSeva from "../image/gig-seva.jpg";
import courtKutchery from "../image/court-kutchery.png";
import apnaVyapar from "../image/apna-vyapar-pariwar.png";
import hashType from "../image/hashtype.png";

export const data = [
  {
    id: "1",
    name: "GIG Seva",
    description:
      "Client platform (web + mobile) to discover skilled workers, create worker profiles, and hire for jobs — connecting workers, contractors, and customers with search, listings, and growth-focused onboarding.",
    link: "https://www.gigseva.com/",
    playStoreLink:
      "https://play.google.com/store/search?q=gigseva&c=apps&hl=en_IN",
    image: gigSeva,
    category: "Client · Web & Mobile",
  },
  {
    id: "2",
    name: "Court Kutchery",
    description:
      "Legal-tech product with two Android apps — customers discover lawyers and book paid consultations; lawyers register, manage profiles, and handle consult requests. Ranchi-based platform by Ass Revolution, shipped with TripleDots.",
    link: "",
    storeLinks: [
      {
        label: "Lawyer app",
        url: "https://play.google.com/store/apps/details?id=com.montykumar.courtkutcherylawyer&hl=en_IN",
      },
      {
        label: "Customer app",
        url: "https://play.google.com/store/apps/details?id=com.mohitkumarsaw.courtkutcherycustomer&hl=en_IN",
      },
    ],
    image: courtKutchery,
    category: "Client · Mobile",
  },
  {
    id: "3",
    name: "Apna Vyapar Pariwar",
    description:
      "Client e-commerce Android app — browse grocery, fashion, and more by category, search products, featured collections, cart and wishlist flows with location-based shopping.",
    link: "",
    playStoreLink:
      "https://play.google.com/store/search?q=apna+vyapar+pariwar&c=apps&hl=en_IN",
    image: apnaVyapar,
    category: "Client · E-commerce",
  },
  {
    id: "0",
    name: "Dental Care Clinic",
    description:
      "Client website for a multispeciality dental clinic — hero with appointment booking, services, trust metrics, and a mobile-first layout built for conversions.",
    link: "https://dental-care-sand.vercel.app/",
    image: dentalClinic,
    category: "Client · Web",
  },
  {
    id: "4",
    name: "HashType",
    description:
      "Typing practice web app — timed tests, multiple modes, live WPM and accuracy stats, streak tracking, and a leaderboard to compete on keyboard speed.",
    link: "https://hash-type-ogcq.vercel.app/typing",
    image: hashType,
    category: "Personal · Web",
  },
];