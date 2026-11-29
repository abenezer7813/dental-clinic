export const site = {
  // TODO: set the real web address (or SITE_URL when building) before launch.
  url: process.env.SITE_URL ?? "https://example.com",
  name: "Dr. Emebet Special Dental Clinic",
  motto: "A Tradition of Value, A Promise of Excellence.",
  // Taken from the Google listing. Confirm with the clinic before launch.
  phone: "+251 11 618 1357",
  tel: "tel:+251116181357",
  address: "Menarol Building, Fikremariam Aba Techan St, Addis Ababa",
  hours: [["Monday to Friday", "7:30 AM – 6:30 PM"], ["Saturday", "8:30 AM – 5:00 PM"], ["Sunday", "Closed"]],
  directions: "https://www.google.com/maps/place/dr+emebet+dental/data=!4m2!3m1!1s0x164b85631c79a9af:0xd0e8323539313a83",
  mapEmbed: "https://www.google.com/maps?q=Dr+Emebet+Dental+Clinic+Menarol+Building+Addis+Ababa&output=embed",
};

export const nav = [
  ["Home", "/"], ["Departments", "/departments/"], ["Implant Center", "/implant-center/"],
  ["Technology", "/technology/"], ["Laser", "/laser/"], ["Clinical Cases", "/clinical-cases/"],
  ["Insurance & Community", "/insurance-community/"], ["Contact", "/contact/"],
];
