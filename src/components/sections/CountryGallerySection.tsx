import { readdirSync } from "node:fs";
import path from "node:path";
import CountryGalleryTabs, { type Country } from "./CountryGalleryTabs";

// To add a country: add a translation under CountryGallery.countries.<code>
// in both messages files, add its code here (tab order) and put its photos in
// public/images/gallery/<code>/. A country with no photos has no tab.
const COUNTRY_CODES = ["uz", "az", "kz", "ky", "ae"];

const IMAGE_EXTENSIONS = /\.(avif|webp|jpe?g|png)$/i;

function getCountryImages(code: string): Country["images"] {
  const dir = path.join(process.cwd(), "public/images/gallery", code);
  try {
    return readdirSync(dir)
      .filter((file) => IMAGE_EXTENSIONS.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((file) => ({ src: `/images/gallery/${code}/${file}` }));
  } catch {
    return [];
  }
}

export default function CountryGallerySection() {
  const countries = COUNTRY_CODES.map((code) => ({
    code,
    images: getCountryImages(code),
  })).filter((country) => country.images.length > 0);

  if (countries.length === 0) return null;

  return <CountryGalleryTabs countries={countries} />;
}
