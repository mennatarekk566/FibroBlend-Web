// The demo data shown on the screens.
// Only login and registration use the database for now; everything here is
// fixed data held in the front end, and the AI values are placeholders.

export const demoPatient = {
  name: "Asmaa Shalapy",
  doctor: "Dr. Omar Nabil",
  doctorSpecialty: "Hepatology",
};

// Newest first.
export const examinations = [
  {
    id: 1,
    date: "12 Nov 2026",
    time: "10:24 AM",
    stageUltrasound: "F2",
    confidenceUltrasound: 78,
    stageLabs: "F2",
    confidenceLabs: 71,
    report: "Waiting for doctor review",
    labs: { alt: 62, ast: 58, albumin: 3.6, bilirubin: 1.4, platelets: 148 },
    probabilitiesUltrasound: [3, 9, 78, 8, 2],
    probabilitiesLabs: [2, 12, 71, 13, 2],
    image: "liver_ultrasound_12nov.png",
  },
  {
    id: 2,
    date: "15 Oct 2026",
    time: "03:17 PM",
    stageUltrasound: "F2",
    confidenceUltrasound: 76,
    stageLabs: "F2",
    confidenceLabs: 70,
    report: "Reviewed",
    labs: { alt: 55, ast: 49, albumin: 3.8, bilirubin: 1.1, platelets: 162 },
    probabilitiesUltrasound: [4, 10, 76, 8, 2],
    probabilitiesLabs: [3, 13, 70, 12, 2],
    image: "liver_ultrasound_15oct.png",
  },
  {
    id: 3,
    date: "18 Sep 2026",
    time: "11:02 AM",
    stageUltrasound: "F1",
    confidenceUltrasound: 88,
    stageLabs: "F1",
    confidenceLabs: 84,
    report: "Reviewed",
    labs: { alt: 41, ast: 38, albumin: 4.0, bilirubin: 0.9, platelets: 181 },
    probabilitiesUltrasound: [7, 88, 4, 1, 0],
    probabilitiesLabs: [9, 84, 6, 1, 0],
    image: "liver_ultrasound_18sep.png",
  },
];

export const latest = examinations[0];

export const stageNames = {
  F0: "No fibrosis",
  F1: "Mild",
  F2: "Significant",
  F3: "Advanced",
  F4: "Cirrhosis",
};

export const doctors = [
  { name: "Dr. Omar Nabil", specialty: "Hepatology", mine: true },
  { name: "Dr. Salma Adel", specialty: "Gastroenterology", mine: false },
  { name: "Dr. Karim Fouad", specialty: "Internal Medicine", mine: false },
  { name: "Dr. Nour Hamdy", specialty: "Hepatology", mine: false },
];

// The doctor's patient list.
export const doctorPatients = [
  { name: "Asmaa Shalapy", lastExam: "12 Nov 2026", stageUltrasound: "F2", stageLabs: "F2", report: "Waiting for review" },
  { name: "Mariam Adel", lastExam: "10 Nov 2026", stageUltrasound: "F1", stageLabs: "F1", report: "Reviewed" },
  { name: "Youssef Hany", lastExam: "3 Nov 2026", stageUltrasound: "F3", stageLabs: "F2", report: "Waiting for review" },
  { name: "Laila Ahmed", lastExam: "28 Oct 2026", stageUltrasound: "F0", stageLabs: "F0", report: "Reviewed" },
];

// The patient's chat with the doctor.
export const chatMessages = [
  { from: "me", text: "Hello doctor, I added my new laboratory results and ultrasound image today.", time: "10:40 AM" },
  { from: "them", text: "Hello Asmaa, I received them. I will review the report and add my notes.", time: "11:05 AM" },
  { from: "me", text: "Thank you. Should I repeat any test before the next visit?", time: "11:12 AM" },
];

// The doctor's conversations.
export const conversations = [
  {
    name: "Asmaa Shalapy",
    time: "11:12 AM",
    preview: "Thank you. Should I repeat any...",
    unread: 1,
    messages: [
      { from: "them", text: "Hello doctor, I added my new laboratory results and ultrasound image today.", time: "10:40 AM" },
      { from: "me", text: "Hello Asmaa, I received them. I will review the report and add my notes.", time: "11:05 AM" },
      { from: "them", text: "Thank you. Should I repeat any test before the next visit?", time: "11:12 AM" },
    ],
  },
  {
    name: "Youssef Hany",
    time: "3 Nov",
    preview: "I have uploaded my new results.",
    unread: 0,
    messages: [{ from: "them", text: "I have uploaded my new results.", time: "9:15 AM" }],
  },
  {
    name: "Mariam Adel",
    time: "10 Nov",
    preview: "Thank you, doctor.",
    unread: 0,
    messages: [{ from: "them", text: "Thank you, doctor.", time: "4:20 PM" }],
  },
];

// The doctor's notes on the report under review.
export const draftReviewNotes =
  "Results are consistent with the previous examination. Please repeat the laboratory tests in four weeks and keep your follow-up visits.";

export const reviewedReport = {
  date: "15 Oct 2026",
  doctor: "Dr. Omar Nabil",
  reviewDate: "18 Oct 2026",
  caseStatus: "Needs follow-up",
  notes:
    "Results are consistent with the previous examination. Please repeat the laboratory tests in four weeks and keep your follow-up visits. Contact me through the chat if you have any questions.",
};
