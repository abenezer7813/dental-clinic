import type { Metadata } from "next";
import { am } from "@/lib/am";
import { site } from "@/lib/site";

// Page path -> [English title, English description, Amharic title, Amharic description]
export const pages = {
  "/": [site.name, "Multidisciplinary dental and oral care in Addis Ababa: implants, prosthodontics, orthodontics, laser oral medicine and more.",
    am[site.name], "በአዲስ አበባ ሁለገብ የጥርስ እና የአፍ ሕክምና፦ ኢምፕላንት፣ ሰው ሠራሽ ጥርስ፣ የጥርስ ማስተካከል፣ የሌዘር ሕክምና እና ሌሎችም።"],
  "/departments/": ["Departments & Clinical Services", "Our dental and oral health departments, from general and pediatric dentistry to prosthodontics, orthodontics and oral medicine.",
    "የሕክምና ክፍሎች", "ከአጠቃላይ እና የሕፃናት የጥርስ ሕክምና እስከ ሰው ሠራሽ ጥርስ፣ የጥርስ ማስተካከል እና የአፍ ሕክምና ያሉ ክፍሎቻችን።"],
  "/implant-center/": ["Dental Implant Center", "Dental implants, bone reconstruction and full mouth rehabilitation in Addis Ababa.",
    "የኢምፕላንት ማዕከል", "በአዲስ አበባ የጥርስ ኢምፕላንት፣ የአጥንት መልሶ ግንባታ እና ሙሉ አፍ መልሶ ማቋቋም።"],
  "/technology/": ["Clinical Technology", "CBCT imaging, intraoral scanning, CAD CAM milling and 3D printing at our clinic.",
    "ቴክኖሎጂ", "በክሊኒካችን የCBCT ምስል፣ የአፍ ውስጥ ስካን፣ CAD CAM ማምረቻ እና 3D ህትመት።"],
  "/laser/": ["Laser Oral Medicine", "Laser oral surgery, laser root canal treatment, photobiomodulation and care for orofacial pain.",
    "የሌዘር የአፍ ሕክምና", "የሌዘር የአፍ ቀዶ ሕክምና፣ የጥርስ ሥር ሕክምና፣ ፎቶባዮሞጁሌሽን እና የፊትና የአፍ ሕመም ሕክምና።"],
  "/clinical-cases/": ["Clinical Cases", "Dental X-rays of implant and root canal treatment.",
    "የሕክምና ምሳሌዎች", "የኢምፕላንት እና የጥርስ ሥር ሕክምና የራጅ ምስሎች።"],
  "/insurance-community/": ["Insurance & Community", "Insurance and corporate dental care, and our Community Reach Out Program.",
    "ኢንሹራንስ እና ማኅበረሰብ", "የኢንሹራንስ እና የድርጅቶች የጥርስ ሕክምና እንዲሁም የማኅበረሰብ አገልግሎት ፕሮግራማችን።"],
  "/contact/": ["Contact & Location", "Phone, address, opening hours and map for our clinic in Addis Ababa.",
    "አድራሻ", "የክሊኒካችን ስልክ፣ አድራሻ፣ የሥራ ሰዓት እና ካርታ።"],
};

export function pageMeta(path: keyof typeof pages, lang: "en" | "am" = "en"): Metadata {
  const [enTitle, enText, amTitle, amText] = pages[path];
  const amharic = lang === "am";
  const name = amharic ? am[site.name] : site.name;
  const title = path === "/" ? name : `${amharic ? amTitle : enTitle} | ${name}`;
  const description = amharic ? amText : enText;
  const url = amharic ? `/am${path}` : path;
  const image = "/images/building.jpg";
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: { en: path, am: `/am${path}`, "x-default": path } },
    openGraph: { type: "website", url, siteName: name, title, description, locale: amharic ? "am_ET" : "en_US", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
