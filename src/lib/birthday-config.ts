// ───────────────────────────────────────────────────────────
// 🎂 CUSTOMIZE EVERYTHING HERE — name, date, photos, content
// ───────────────────────────────────────────────────────────


import Dar1 from "../assets/dar1.jpeg";
import Dar2 from "../assets/dar2.jpeg";
import Dar3 from "../assets/dar3.jpeg";
import Dar4 from "../assets/dar4.jpeg";
import Dar5 from "../assets/dar5.jpeg";
import Dar6 from "../assets/dar6.jpeg";
import Dar7 from "../assets/dar7.jpeg";
import Dar8 from "../assets/dar8.jpeg";
import Dar9 from "../assets/dar9.jpeg";

export const birthdayConfig = {
  name: "Darshan",
  // ISO date of birth — used for the "seconds of awesomeness" counter
  birthDate: "2005-06-28T08:00:00",
  tagline: "Another year of being the most ridiculous, brilliant human I know.",
};

export const timeline = [
  {
    year: "2023",
    title: "Jab Destiny likhi gai",
    body: "yha admission nhi leti to shayad kabhi tere jesa dost nhi milta bhai..",
  },
  {
    year: "2024",
    title: "The Day We Met",
    body: "Nikhil gya isliye tujhe me mili saale kadar krle meri.",
  },
  {
    year: "2025",
    title: "Our block year",
    body: "tere bday pr tu block and after that sab kuch bighdta gya..",
  },
  {
    year: "2026",
    title: "our breakup phase",
    body: "na baat, na calls, na milna, na kuch.. still tu sath tha..",
  },
  {
    year: "Today",
    title: "Your Birthday",
    body: "And somehow, we're still here. Happy birthday, mere ajib laadle.",
  },
];

// Photo gallery — swap src with your own images (any URL works)
export const photos = [
  { src: Dar1, caption: "bhondu", span: "md:col-span-2 md:row-span-2" },
  { src: Dar2, caption: "budhu", span: "" },
  { src: Dar3, caption: "jadya", span: "" },
  { src: Dar6, caption: "shembdya", span: "md:col-span-2" },
  { src: Dar7, caption: "mand badak", span: "" },
  { src: Dar4, caption: "gawar", span: "" },
  { src: Dar8, caption: "shembdya", span: "md:col-span-2" },
];

export const letter = {
  greeting: "Meri chakuli,",
  body: `Happy birthday bhai...!! bgh me ajun pn titkach jiv lavti jevdha aadhi lavaychi.. ani trust me, tuzhyavr mazhya itka jiv koni ni lavu shkt a..

bhai me tula kiti pn vela block kru.. tri promise a, tuzhya bday la me nehmi asel tuzhya sobat.. at least tuzhya bday la tula ekt ni feel hou denar. ani salya ata tri te keychain use krayla kadh bhai kahi months ne me challi jail ha job la, ni tr sidha shadi and me chuuuuuuu.... mg tu te keychain use kel tri mala ni disnar samor te..

swta kade laksh de.. tu best a, konacha tension nko gheu.. i know tu sagl krun ghetoy, kadhi konacha vait ni kelay tr tuzh pn sagl changlch hoil.. bday enjoy kr..

Happy birthday, and I hate uh.`,
  signoff: "— Always yours, anu",
};

export const wishes = [
  { from: "Antara", text: "Happy bday!! sudhar jaa, drink krn band kr bhai", color: "peach" },
  { from: "Latika", text: "Tu perfect a jadya, never doubt it💛", color: "violet" },
  { from: "Sakshi", text: "Congrats, tu aur budha ho gya 🎉", color: "cyan" },
  { from: "Anu", text: "Tsa tu mala bilkul nahi avdt but thik a i can adjust with uh", color: "pink" },
  { from: "Shembdi", text: "tu hai isliye meri engineering ho rhi bhai, vrna kab ki bhag jati", color: "lime" },
  { from: "Annii", text: "i wish meri life ke 1-2 years tujhe mil jaye..", color: "peach" },
];
