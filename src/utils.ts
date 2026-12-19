const DEV = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
export const toDev = (v: string | number) =>
  String(v).replace(/\d/g, (d) => DEV[Number(d)]);

const DAYS = ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
const MONTHS = [
  "जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून",
  "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर",
];

/** Month name in Hindi from "2027-03-10" -> "मार्च" */
export const hindiMonth = (iso: string) => MONTHS[Number(iso.slice(5, 7)) - 1];

/** "2027-03-10" -> "बुधवार, 10 मार्च 2027" (digits English, weekday/month Hindi, weekday auto-computed) */
export function fmtDate(iso: string, withDay = true) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const base = `${d} ${MONTHS[m - 1]} ${y}`;
  return withDay ? `${DAYS[dt.getUTCDay()]}, ${base}` : base;
}

/** "19:00" -> "शाम 7 बजे से", "10:30" -> "सुबह 10:30 बजे से" */
export function fmtTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const period = h >= 4 && h < 12 ? "सुबह" : h >= 12 && h < 16 ? "दोपहर" : h >= 16 && h < 20 ? "शाम" : "रात";
  const mins = m ? `:${String(m).padStart(2, "0")}` : "";
  return `${period} ${h % 12 || 12}${mins} बजे से`;
}
