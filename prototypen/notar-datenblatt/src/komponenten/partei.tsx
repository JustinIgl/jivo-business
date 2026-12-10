"use client";
import type { Partei } from "@/lib/typen";
import { Auswahl, Datum, Text } from "./felder";

const FAMILIENSTAND: [string, string][] = [
  ["", "– bitte wählen –"],
  ["ledig", "ledig"],
  ["verheiratet", "verheiratet"],
  ["geschieden", "geschieden"],
  ["verwitwet", "verwitwet"],
  ["eingetragene Lebenspartnerschaft", "eingetragene Lebenspartnerschaft"],
];
const GUETERSTAND: [string, string][] = [
  ["", "– unbekannt –"],
  ["gesetzlich", "gesetzlich (Zugewinngemeinschaft)"],
  ["Gütertrennung", "Gütertrennung"],
  ["Gütergemeinschaft", "Gütergemeinschaft"],
  ["ausländisches Recht", "ausländisches Recht"],
];

export function ParteiFelder({ p, pfad }: { p: Partei; pfad: string }) {
  if (p.art === "unternehmen") {
    return (
      <div className="raster">
        <Text pfad={`${pfad}.firma`} label="Firma" breit />
        <Text pfad={`${pfad}.registergericht`} label="Registergericht" />
        <Text pfad={`${pfad}.registernummer`} label="HRB-Nummer" />
        <Text pfad={`${pfad}.vertreter`} label="Vertreten durch" breit />
        <Text pfad={`${pfad}.anschrift.strasse`} label="Straße, Nr." breit />
        <Text pfad={`${pfad}.anschrift.plz`} label="PLZ" />
        <Text pfad={`${pfad}.anschrift.ort`} label="Ort" />
      </div>
    );
  }
  const verheiratet = p.familienstand === "verheiratet" || p.familienstand === "eingetragene Lebenspartnerschaft";
  return (
    <div className="raster">
      <Text pfad={`${pfad}.vorname`} label="Vorname(n)" />
      <Text pfad={`${pfad}.nachname`} label="Nachname" />
      <Text pfad={`${pfad}.geburtsname`} label="Geburtsname (falls abweichend)" />
      <Datum pfad={`${pfad}.geburtsdatum`} label="Geburtsdatum" />
      <Text pfad={`${pfad}.anschrift.strasse`} label="Straße, Nr." breit />
      <Text pfad={`${pfad}.anschrift.plz`} label="PLZ" />
      <Text pfad={`${pfad}.anschrift.ort`} label="Ort" />
      <Text pfad={`${pfad}.staatsangehoerigkeit`} label="Staatsangehörigkeit" />
      <Auswahl pfad={`${pfad}.familienstand`} label="Familienstand" optionen={FAMILIENSTAND} />
      {verheiratet && <Auswahl pfad={`${pfad}.gueterstand`} label="Güterstand" optionen={GUETERSTAND} />}
      <Text pfad={`${pfad}.steuerId`} label="Steuer-ID (11 Ziffern)" />
      <Text pfad={`${pfad}.telefon`} label="Telefon" />
      <Text pfad={`${pfad}.email`} label="E-Mail" />
    </div>
  );
}
