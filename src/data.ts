// Everything editable lives here. Dates are ISO (YYYY-MM-DD); weekdays are auto-computed.
export const wedding = {
  groom: "श्रेयांश",
  bride: "अंतरा",
  groomFull: "चि. श्रेयांश दुबे",
  brideFull: "सौ. अंतरा उपाध्याय",
  groomParents: "श्रीमती वंदना दुबे एवं श्री विजय दुबे",
  brideParents: "श्रीमती श्रुति उपाध्याय एवं श्री नितेन्द्र उपाध्याय",
  groomFamily: "दुबे परिवार",
  brideFamily: "उपाध्याय परिवार",
  city: "जबलपुर (म.प्र.)",
  venue: "होटल शॉन एलिज़े",
  venueAddress: "ज्ञान गंगा कॉलेज के सामने, जबलपुर (म.प्र.)",
  mapsUrl: "https://maps.app.goo.gl/5XA9UAEJatKQLHgn9?g_st=aw",
  weddingDate: "2027-03-10",
  weddingTime: "19:00",
  muhurat: "19:30",
  rangeStart: "2027-03-09",
  rangeEnd: "2027-03-10",
};

export const rituals = [
  { icon: "💍", image: "/rituals/ring.jpg", title: "सगाई", note: "अंगूठी की रस्म" },
  { icon: "🏺", image: "/rituals/haldi.jpg", title: "हल्दी", note: "केसरिया उबटन की सुगंध" },
  { icon: "🌿", image: "/rituals/mehndi.jpg", title: "मेहंदी", note: "हथेलियों पर रची प्रीत" },
  { icon: "🔥", image: "/rituals/vivah.jpg", title: "विवाह", note: "सात फेरों का पावन बंधन" },
];

export const vows = [
  { icon: "🌾", image: "/saptapadi/vow-1.jpg", title: "पहला फेरा • अन्न एवं पोषण", mantra: "ॐ इषे एकपदी भव", text: "हम एक-दूसरे के भरण-पोषण और सुख-समृद्धि का दायित्व मिलकर निभाएँगे।" },
  { icon: "💪", image: "/saptapadi/vow-2.jpg", title: "दूसरा फेरा • बल एवं स्वास्थ्य", mantra: "ॐ ऊर्जे द्विपदी भव", text: "हम तन, मन और आत्मा से स्वस्थ रहकर एक-दूसरे को शक्ति देंगे।" },
  { icon: "🪙", image: "/saptapadi/vow-3.jpg", title: "तीसरा फेरा • धन एवं समृद्धि", mantra: "ॐ रायस्पोषाय त्रिपदी भव", text: "धर्मपूर्वक धन अर्जित करेंगे और उसे परिवार व समाज के हित में लगाएँगे।" },
  { icon: "🏡", image: "/saptapadi/vow-4.jpg", title: "चौथा फेरा • सुख एवं सौभाग्य", mantra: "ॐ मायोभव्याय चतुष्पदी भव", text: "घर को प्रेम, शांति और संस्कारों का मंदिर बनाएँगे।" },
  { icon: "👨‍👩‍👧", image: "/saptapadi/vow-5.jpg", title: "पाँचवाँ फेरा • परिवार एवं संतान", mantra: "ॐ प्रजाभ्यः पञ्चपदी भव", text: "परिवार और आने वाली पीढ़ी को स्नेह व अच्छे संस्कार देंगे।" },
  { icon: "🌸", image: "/saptapadi/vow-6.jpg", title: "छठा फेरा • ऋतु एवं दीर्घायु", mantra: "ॐ ऋतुभ्यः षट्पदी भव", text: "हर ऋतु, हर परिस्थिति में एक-दूसरे का साथ निभाएँगे।" },
  { icon: "🔥", image: "/saptapadi/vow-7.jpg", title: "सातवाँ फेरा • शाश्वत सखा भाव एवं मोक्ष", mantra: "ॐ सखे सप्तपदी भव", text: "अग्नि देव और देव-गुरु-विप्र को साक्षी मानकर हम आजीवन सच्चे मित्र और शाश्वत जीवनसाथी बनकर धर्ममार्ग पर चलेंगे।", witness: "पवित्र यज्ञवेदी" },
];

// Tabs shown in the muhurat section. Change only date and time (times other than विवाह are placeholders).
export const muhuratTabs = [
  { key: "सगाई", date: "2027-03-09", time: "11:00", quote: "अंगूठी की रस्म के साथ दो परिवारों के पावन रिश्ते की पहली शुभ घड़ी।" },
  { key: "हल्दी", date: "2027-03-09", time: "16:00", quote: "केसरिया उबटन की सुगंध और सखियों की खिलखिलाहट।" },
  { key: "मेहंदी", date: "2027-03-10", time: "11:00", quote: "हथेलियों पर रची प्रीत की अमिट लाली।" },
  { key: "विवाह", date: "2027-03-10", time: "19:00", quote: "अग्नि को साक्षी मानकर सात जन्मों का पवित्र बंधन।" },
];

// Generic lines for now — replace with real names whenever you like.
export const family = {
  darshanabhilashi: ["समस्त दुबे परिवार", "समस्त उपाध्याय परिवार", "समस्त बंधु-बांधव"],
  swagatotsuk: ["समस्त मित्रगण", "समस्त स्नेहीजन", "समस्त पड़ोसीगण"],
  vineet: [wedding.groomParents, wedding.brideParents],
};

// Background music: put your file in public/music/ and change src (and title) here.
export const music = {
  src: "/music/song.mp3",
  title: "शुभ विवाह • मंगल धुन",
};
