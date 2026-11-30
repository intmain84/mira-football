import { all } from "country-codes-list";

export type CountryDialOption = {
  code: string;
  name: string;
  dialCode: string;
};

export const COUNTRY_DIAL_OPTIONS: CountryDialOption[] = all()
  .map((country) => ({
    code: country.countryCode,
    name: country.countryNameEn,
    dialCode: `+${country.countryCallingCode}`,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

export const DEFAULT_COUNTRY_DIAL_OPTION: CountryDialOption =
  COUNTRY_DIAL_OPTIONS.find((option) => option.code === "UZ") ??
  COUNTRY_DIAL_OPTIONS[0];
