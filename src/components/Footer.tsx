import { wedding } from "../data";

export default function Footer() {
  return (
    <footer className="mx-4 border-t border-gold-soft/70 px-4 pb-28 pt-10 text-center text-maroon">
      <p className="font-display text-base italic leading-relaxed">
        “भेज रहे हैं स्नेह निमंत्रण, प्रियवर तुम्हें बुलाने को,
        <br />
        हे मानस के राजहंस, तुम भूल न जाना आने को॥”
      </p>
      <h3 className="mt-6 font-display text-xl">॥ विनीत एवं स्वागताकांक्षी ॥</h3>
      <p className="mt-1 text-lg">समस्त {wedding.groomFamily.replace(" परिवार", "")} एवं {wedding.brideFamily.replace(" परिवार", "")} परिवार, {wedding.city}</p>
    </footer>
  );
}
