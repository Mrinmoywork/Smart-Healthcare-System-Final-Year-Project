/**
 * diseaseToDoctor.js
 * ─────────────────────────────────────────────────────────────────
 * Enhanced symptom-to-doctor mapping for HealSmart.
 *
 * Covers all 42 diseases from the Kaggle training dataset used by
 * the ML model, enriched with:
 *   • specialist       – the doctor type the patient should see
 *   • urgency          – "emergency" | "urgent" | "routine"
 *   • description      – one-sentence plain-English summary
 *   • commonSymptoms   – key symptoms a layperson would recognise
 *   • preventiveTips   – actionable self-care / prevention advice
 *   • relatedTests     – typical diagnostic investigations
 *
 * Keep this file in sync with the Flask model's label encoder
 * (server/model/label_encoder.pkl) whenever the ML model is retrained.
 * ─────────────────────────────────────────────────────────────────
 */

export const diseaseToDoctor = {
  // ── FUNGAL INFECTION ──────────────────────────────────────────
  "Fungal infection": {
    specialist: "Dermatologist",
    urgency: "routine",
    description:
      "A skin infection caused by fungi, often appearing as an itchy rash in warm, moist body areas.",
    commonSymptoms: [
      "Itching",
      "Skin rash",
      "Redness",
      "Discomfort in skin folds",
      "Peeling or scaling skin",
    ],
    preventiveTips: [
      "Keep skin clean and dry, especially after sweating.",
      "Wear breathable, moisture-wicking fabrics.",
      "Avoid sharing towels, clothing, or footwear.",
      "Use antifungal powder in high-moisture areas.",
    ],
    relatedTests: ["KOH mount", "Fungal culture", "Wood's lamp examination"],
  },

  // ── ALLERGY ───────────────────────────────────────────────────
  Allergy: {
    specialist: "Allergist / Immunologist",
    urgency: "routine",
    description:
      "An immune system overreaction to normally harmless substances such as pollen, dust, or certain foods.",
    commonSymptoms: [
      "Sneezing",
      "Runny or blocked nose",
      "Itchy or watery eyes",
      "Skin hives",
      "Shortness of breath",
    ],
    preventiveTips: [
      "Identify and avoid known allergens.",
      "Keep windows closed during high-pollen seasons.",
      "Use air purifiers with HEPA filters at home.",
      "Carry an antihistamine as directed by your doctor.",
    ],
    relatedTests: ["Skin-prick test", "RAST / specific IgE blood test", "Patch test"],
  },

  // ── GERD ──────────────────────────────────────────────────────
  GERD: {
    specialist: "Gastroenterologist",
    urgency: "routine",
    description:
      "Gastro-oesophageal reflux disease — stomach acid repeatedly flows back into the oesophagus, causing heartburn.",
    commonSymptoms: [
      "Heartburn",
      "Acid taste in mouth",
      "Chest pain",
      "Difficulty swallowing",
      "Chronic cough",
    ],
    preventiveTips: [
      "Eat smaller, more frequent meals.",
      "Avoid lying down within 2–3 hours of eating.",
      "Limit spicy, fatty, or acidic foods and caffeine.",
      "Raise the head of your bed by 15–20 cm.",
      "Maintain a healthy weight.",
    ],
    relatedTests: ["Upper GI endoscopy", "Oesophageal pH monitoring", "Barium swallow X-ray"],
  },

  // ── CHRONIC CHOLESTASIS ───────────────────────────────────────
  "Chronic cholestasis": {
    specialist: "Hepatologist / Gastroenterologist",
    urgency: "urgent",
    description:
      "Reduced or blocked bile flow from the liver, leading to jaundice and liver damage over time.",
    commonSymptoms: [
      "Jaundice (yellow skin / eyes)",
      "Dark urine",
      "Pale stools",
      "Severe itching",
      "Fatigue",
    ],
    preventiveTips: [
      "Avoid alcohol and hepatotoxic medications.",
      "Follow a low-fat diet as advised.",
      "Attend regular follow-up liver function tests.",
    ],
    relatedTests: [
      "Liver function tests (LFTs)",
      "ALP, GGT, bilirubin levels",
      "Abdominal ultrasound",
      "MRCP or ERCP",
    ],
  },

  // ── DRUG REACTION ─────────────────────────────────────────────
  "Drug Reaction": {
    specialist: "Allergist / Clinical Immunologist",
    urgency: "urgent",
    description:
      "An adverse immune-mediated response to a medication, ranging from mild rash to life-threatening anaphylaxis.",
    commonSymptoms: [
      "Skin rash or hives",
      "Itching",
      "Fever",
      "Facial swelling",
      "Breathing difficulty",
    ],
    preventiveTips: [
      "Always inform healthcare providers of known drug allergies.",
      "Wear a medical alert bracelet for severe allergies.",
      "Never take the offending drug again without specialist advice.",
      "Carry an epinephrine auto-injector if prescribed.",
    ],
    relatedTests: [
      "Drug patch test",
      "Basophil activation test",
      "Lymphocyte transformation test",
      "CBC and LFTs",
    ],
  },

  // ── PEPTIC ULCER DISEASE ──────────────────────────────────────
  "Peptic ulcer diseae": {
    specialist: "Gastroenterologist",
    urgency: "urgent",
    description:
      "Open sores that develop on the inner lining of the stomach or the upper part of the small intestine.",
    commonSymptoms: [
      "Burning stomach pain",
      "Nausea",
      "Vomiting",
      "Loss of appetite",
      "Dark/tarry stools",
    ],
    preventiveTips: [
      "Test and treat H. pylori infection.",
      "Avoid NSAIDs (ibuprofen, aspirin) unless necessary.",
      "Limit alcohol and smoking.",
      "Eat regular, balanced meals.",
    ],
    relatedTests: [
      "H. pylori breath test or stool antigen",
      "Upper GI endoscopy",
      "Barium meal X-ray",
    ],
  },

  // ── AIDS ──────────────────────────────────────────────────────
  AIDS: {
    specialist: "Infectious Disease Specialist",
    urgency: "urgent",
    description:
      "Advanced HIV infection causing severe damage to the immune system, making the body vulnerable to opportunistic infections.",
    commonSymptoms: [
      "Rapid weight loss",
      "Recurring fever",
      "Profuse night sweats",
      "Extreme fatigue",
      "Prolonged swollen glands",
    ],
    preventiveTips: [
      "Adhere strictly to antiretroviral therapy (ART).",
      "Practice safe sex and use condoms consistently.",
      "Avoid sharing needles or syringes.",
      "Get vaccinated against opportunistic infections.",
    ],
    relatedTests: [
      "CD4+ T-cell count",
      "HIV viral load",
      "Complete blood picture",
      "STI screening",
    ],
  },

  // ── DIABETES ──────────────────────────────────────────────────
  Diabetes: {
    specialist: "Endocrinologist / Diabetologist",
    urgency: "urgent",
    description:
      "A metabolic disease in which the body cannot properly regulate blood glucose, leading to long-term organ damage.",
    commonSymptoms: [
      "Excessive thirst and urination",
      "Unexplained weight loss",
      "Blurred vision",
      "Slow-healing wounds",
      "Tingling or numbness in hands/feet",
    ],
    preventiveTips: [
      "Monitor blood glucose regularly.",
      "Follow a low-glycaemic, balanced diet.",
      "Exercise for at least 150 min per week.",
      "Maintain a healthy weight.",
      "Never skip prescribed medication.",
    ],
    relatedTests: [
      "Fasting plasma glucose",
      "HbA1c",
      "Oral glucose tolerance test (OGTT)",
      "Lipid profile",
    ],
  },

  // ── GASTROENTERITIS ───────────────────────────────────────────
  Gastroenteritis: {
    specialist: "General Physician / Gastroenterologist",
    urgency: "urgent",
    description:
      "Inflammation of the stomach and intestines, usually caused by a viral or bacterial infection.",
    commonSymptoms: [
      "Diarrhoea",
      "Vomiting",
      "Abdominal cramps",
      "Nausea",
      "Mild fever",
    ],
    preventiveTips: [
      "Stay hydrated with ORS or clear fluids.",
      "Wash hands frequently, especially before meals.",
      "Avoid raw or undercooked food.",
      "Seek medical help if symptoms last more than 3 days.",
    ],
    relatedTests: [
      "Stool culture and sensitivity",
      "Stool for ova and parasites",
      "Blood electrolytes",
    ],
  },

  // ── BRONCHIAL ASTHMA ─────────────────────────────────────────
  "Bronchial Asthma": {
    specialist: "Pulmonologist / Respiratory Physician",
    urgency: "urgent",
    description:
      "A chronic lung condition where airways become inflamed and narrow, causing recurrent breathing difficulty.",
    commonSymptoms: [
      "Wheezing",
      "Shortness of breath",
      "Chest tightness",
      "Chronic cough (worse at night)",
      "Breathlessness on exertion",
    ],
    preventiveTips: [
      "Use a peak-flow meter daily to monitor lung function.",
      "Identify and avoid personal triggers (dust, smoke, cold air).",
      "Always carry a rescue inhaler.",
      "Follow your asthma action plan.",
    ],
    relatedTests: [
      "Spirometry / PFTs",
      "Peak expiratory flow (PEF)",
      "FeNO (exhaled nitric oxide)",
      "Allergy panel",
    ],
  },

  // ── HYPERTENSION ─────────────────────────────────────────────
  Hypertension: {
    specialist: "Cardiologist / General Physician",
    urgency: "urgent",
    description:
      "Persistently elevated blood pressure that silently damages blood vessels and organs if untreated.",
    commonSymptoms: [
      "Headaches (often in the morning)",
      "Dizziness",
      "Blurred vision",
      "Chest pain",
      "Shortness of breath",
    ],
    preventiveTips: [
      "Reduce salt intake to below 5 g per day.",
      "Exercise regularly (at least 30 min most days).",
      "Limit alcohol and avoid smoking.",
      "Monitor blood pressure at home.",
      "Manage stress with relaxation techniques.",
    ],
    relatedTests: [
      "Blood pressure monitoring (24-hr ABPM)",
      "ECG",
      "Urine albumin/creatinine ratio",
      "Renal function tests",
    ],
  },

  // ── MIGRAINE ─────────────────────────────────────────────────
  Migraine: {
    specialist: "Neurologist",
    urgency: "routine",
    description:
      "A neurological condition causing recurrent severe headaches, often with nausea, vomiting, and light sensitivity.",
    commonSymptoms: [
      "Pulsating headache (usually one-sided)",
      "Nausea and vomiting",
      "Sensitivity to light and sound",
      "Visual aura (flashing lights, blind spots)",
      "Fatigue before or after attack",
    ],
    preventiveTips: [
      "Keep a headache diary to identify triggers.",
      "Maintain regular sleep and meal schedules.",
      "Stay well-hydrated and limit caffeine.",
      "Reduce stress through mindfulness or yoga.",
      "Ask your doctor about preventive medications.",
    ],
    relatedTests: ["MRI brain (to exclude secondary causes)", "CT head", "Neurological examination"],
  },

  // ── CERVICAL SPONDYLOSIS ──────────────────────────────────────
  "Cervical spondylosis": {
    specialist: "Orthopaedic Surgeon / Neurologist / Physiotherapist",
    urgency: "routine",
    description:
      "Age-related wear and tear of the cervical spine causing neck pain, stiffness, and sometimes nerve compression.",
    commonSymptoms: [
      "Neck pain and stiffness",
      "Shoulder pain",
      "Tingling or numbness in arms/hands",
      "Headaches at the base of the skull",
      "Loss of balance",
    ],
    preventiveTips: [
      "Use an ergonomic workstation and avoid prolonged screen use.",
      "Practice gentle neck stretches daily.",
      "Sleep on a supportive pillow.",
      "Maintain correct posture.",
    ],
    relatedTests: [
      "X-ray cervical spine",
      "MRI cervical spine",
      "Nerve conduction study (NCS)",
      "EMG",
    ],
  },

  // ── PARALYSIS (BRAIN HAEMORRHAGE) ────────────────────────────
  "Paralysis (brain hemorrhage)": {
    specialist: "Neurologist / Neurosurgeon",
    urgency: "emergency",
    description:
      "Loss of motor function due to bleeding in or around the brain — a medical emergency requiring immediate care.",
    commonSymptoms: [
      "Sudden weakness or numbness on one side",
      "Sudden severe headache",
      "Slurred speech or inability to speak",
      "Loss of balance or coordination",
      "Vision disturbances",
    ],
    preventiveTips: [
      "Control blood pressure strictly.",
      "Avoid smoking and excessive alcohol.",
      "Take anticoagulants only as prescribed.",
      "Manage diabetes and cholesterol.",
    ],
    relatedTests: [
      "Emergency CT scan of brain",
      "MRI brain",
      "Cerebral angiography",
      "Coagulation profile",
    ],
  },

  // ── JAUNDICE ─────────────────────────────────────────────────
  Jaundice: {
    specialist: "Hepatologist / Gastroenterologist",
    urgency: "urgent",
    description:
      "Yellowing of the skin and eyes due to excess bilirubin — often a sign of liver, bile duct, or haemolytic disease.",
    commonSymptoms: [
      "Yellow skin and eyes",
      "Dark urine",
      "Pale stools",
      "Itching",
      "Fatigue and abdominal pain",
    ],
    preventiveTips: [
      "Avoid alcohol.",
      "Get vaccinated for Hepatitis A and B.",
      "Practice good food and water hygiene.",
      "Avoid hepatotoxic drugs without medical supervision.",
    ],
    relatedTests: [
      "Serum bilirubin (total, direct, indirect)",
      "Liver function tests",
      "Hepatitis panel",
      "Abdominal ultrasound",
    ],
  },

  // ── MALARIA ───────────────────────────────────────────────────
  Malaria: {
    specialist: "Infectious Disease Specialist / General Physician",
    urgency: "urgent",
    description:
      "A life-threatening mosquito-borne parasitic infection causing cyclic fever and organ damage.",
    commonSymptoms: [
      "Cyclical high fever with chills",
      "Sweating",
      "Headache",
      "Vomiting",
      "Muscle pain",
    ],
    preventiveTips: [
      "Use insect repellent and sleep under mosquito nets.",
      "Wear long-sleeved clothing at dusk and dawn.",
      "Take chemoprophylaxis when travelling to endemic areas.",
      "Eliminate standing water around the home.",
    ],
    relatedTests: [
      "Peripheral blood smear (thick and thin film)",
      "Rapid diagnostic test (RDT) for malaria antigen",
      "PCR for Plasmodium",
    ],
  },

  // ── CHICKEN POX ───────────────────────────────────────────────
  "Chicken pox": {
    specialist: "General Physician / Dermatologist",
    urgency: "routine",
    description:
      "A highly contagious viral infection causing an itchy blister rash all over the body.",
    commonSymptoms: [
      "Itchy fluid-filled blisters (progressing from red spots)",
      "Fever",
      "Fatigue",
      "Loss of appetite",
      "Headache",
    ],
    preventiveTips: [
      "Vaccinate with the varicella vaccine.",
      "Keep nails short to prevent scratching and infection.",
      "Isolate until all blisters have crusted over.",
      "Use calamine lotion to relieve itch.",
    ],
    relatedTests: ["Clinical diagnosis", "Varicella PCR (for atypical cases)", "VZV IgM/IgG"],
  },

  // ── DENGUE ────────────────────────────────────────────────────
  Dengue: {
    specialist: "Infectious Disease Specialist / General Physician",
    urgency: "urgent",
    description:
      "A mosquito-borne viral fever that can progress to severe dengue with dangerous bleeding and plasma leakage.",
    commonSymptoms: [
      "High fever (sudden onset)",
      "Severe headache",
      "Pain behind the eyes",
      "Joint and muscle pain",
      "Skin rash",
    ],
    preventiveTips: [
      "Eliminate Aedes mosquito breeding sites (stagnant water).",
      "Use mosquito repellents and protective clothing.",
      "Monitor platelet count during illness.",
      "Drink plenty of fluids and rest.",
    ],
    relatedTests: [
      "NS1 antigen test",
      "Dengue IgM/IgG ELISA",
      "Complete blood count (CBC) – platelet trend",
      "Dengue PCR",
    ],
  },

  // ── TYPHOID ───────────────────────────────────────────────────
  Typhoid: {
    specialist: "Infectious Disease Specialist / General Physician",
    urgency: "urgent",
    description:
      "A systemic bacterial infection (Salmonella typhi) spread through contaminated food and water.",
    commonSymptoms: [
      "Sustained high fever (step-ladder pattern)",
      "Headache",
      "Abdominal pain",
      "Constipation or diarrhoea",
      "Rose spots on trunk",
    ],
    preventiveTips: [
      "Drink safe, treated water only.",
      "Eat freshly cooked food; avoid street food.",
      "Wash hands thoroughly before eating.",
      "Get vaccinated (Vi polysaccharide or Ty21a vaccine).",
    ],
    relatedTests: [
      "Blood culture (gold standard)",
      "Widal test (supportive)",
      "Stool / urine culture",
      "CBC with differential",
    ],
  },

  // ── HEPATITIS A ───────────────────────────────────────────────
  "Hepatitis A": {
    specialist: "Gastroenterologist / Hepatologist",
    urgency: "urgent",
    description:
      "A highly contagious liver infection caused by the Hepatitis A virus, spread mainly through contaminated food and water.",
    commonSymptoms: [
      "Fatigue",
      "Nausea and vomiting",
      "Abdominal pain (right upper quadrant)",
      "Jaundice",
      "Dark urine and pale stools",
    ],
    preventiveTips: [
      "Get vaccinated against Hepatitis A.",
      "Practise strict hand hygiene.",
      "Avoid raw shellfish and untreated water.",
      "Rest and avoid alcohol until fully recovered.",
    ],
    relatedTests: [
      "Anti-HAV IgM (acute infection marker)",
      "Liver function tests",
      "Serum bilirubin",
      "Abdominal ultrasound",
    ],
  },

  // ── HEPATITIS B ───────────────────────────────────────────────
  "Hepatitis B": {
    specialist: "Hepatologist / Gastroenterologist",
    urgency: "urgent",
    description:
      "A viral infection that attacks the liver and can become chronic, leading to cirrhosis and liver cancer.",
    commonSymptoms: [
      "Jaundice",
      "Fatigue",
      "Abdominal pain",
      "Dark urine",
      "Joint pain",
    ],
    preventiveTips: [
      "Get the Hepatitis B vaccine (3-dose series).",
      "Use condoms to prevent sexual transmission.",
      "Never share needles or personal care items.",
      "Screen at-risk individuals regularly.",
    ],
    relatedTests: [
      "HBsAg, HBeAg, Anti-HBs",
      "HBV viral load (HBV DNA)",
      "Liver function tests",
      "Liver biopsy (if indicated)",
    ],
  },

  // ── HEPATITIS C ───────────────────────────────────────────────
  "Hepatitis C": {
    specialist: "Hepatologist / Gastroenterologist",
    urgency: "urgent",
    description:
      "A blood-borne viral liver infection that frequently becomes chronic, causing progressive liver damage.",
    commonSymptoms: [
      "Fatigue",
      "Jaundice (less common acutely)",
      "Dark urine",
      "Nausea",
      "Muscle aches",
    ],
    preventiveTips: [
      "Avoid sharing needles, razors, or toothbrushes.",
      "Ensure sterile equipment for tattoos and piercings.",
      "Practice safe sex.",
      "Get screened if at risk.",
    ],
    relatedTests: [
      "Anti-HCV antibody test",
      "HCV RNA (viral load)",
      "Liver function tests",
      "Fibroscan or liver biopsy",
    ],
  },

  // ── HEPATITIS D ───────────────────────────────────────────────
  "Hepatitis D": {
    specialist: "Hepatologist",
    urgency: "urgent",
    description:
      "A serious liver disease caused by the Hepatitis D virus, which only infects people with Hepatitis B.",
    commonSymptoms: [
      "Worsening jaundice",
      "Severe fatigue",
      "Abdominal pain",
      "Nausea",
      "Rapid liver deterioration",
    ],
    preventiveTips: [
      "Prevent Hepatitis B (HDV cannot infect without HBV).",
      "Complete the HBV vaccination series.",
      "Avoid injecting drug use or sharing needles.",
    ],
    relatedTests: [
      "Anti-HDV antibody",
      "HDV RNA",
      "HBsAg",
      "Liver function tests",
    ],
  },

  // ── HEPATITIS E ───────────────────────────────────────────────
  "Hepatitis E": {
    specialist: "Gastroenterologist / General Physician",
    urgency: "urgent",
    description:
      "A liver disease caused by the Hepatitis E virus, usually spread through contaminated water; dangerous in pregnancy.",
    commonSymptoms: [
      "Jaundice",
      "Fatigue",
      "Nausea",
      "Abdominal pain",
      "Low-grade fever",
    ],
    preventiveTips: [
      "Drink only boiled or bottled water.",
      "Maintain proper sanitation and hygiene.",
      "Avoid raw or undercooked pork or game meat.",
      "Pregnant women should take extra precautions.",
    ],
    relatedTests: [
      "Anti-HEV IgM / IgG",
      "HEV RNA (PCR)",
      "Liver function tests",
      "Serum bilirubin",
    ],
  },

  // ── ALCOHOLIC HEPATITIS ───────────────────────────────────────
  "Alcoholic hepatitis": {
    specialist: "Hepatologist / Gastroenterologist",
    urgency: "urgent",
    description:
      "Liver inflammation caused by heavy, prolonged alcohol consumption, potentially progressing to liver failure.",
    commonSymptoms: [
      "Jaundice",
      "Abdominal pain and swelling",
      "Nausea and vomiting",
      "Fever",
      "Loss of appetite",
    ],
    preventiveTips: [
      "Stop or significantly reduce alcohol immediately.",
      "Seek addiction support and counselling.",
      "Maintain good nutrition and hydration.",
      "Attend regular liver function monitoring.",
    ],
    relatedTests: [
      "Liver function tests (AST:ALT ratio >2 typical)",
      "Serum bilirubin",
      "GGT",
      "Abdominal ultrasound",
      "Liver biopsy (in unclear cases)",
    ],
  },

  // ── TUBERCULOSIS ─────────────────────────────────────────────
  Tuberculosis: {
    specialist: "Pulmonologist / Infectious Disease Specialist",
    urgency: "urgent",
    description:
      "A bacterial infection (Mycobacterium tuberculosis) primarily affecting the lungs but potentially any organ.",
    commonSymptoms: [
      "Persistent cough (>3 weeks, sometimes with blood)",
      "Night sweats",
      "Unexplained weight loss",
      "Low-grade fever",
      "Chest pain and fatigue",
    ],
    preventiveTips: [
      "Complete the full TB treatment course — never stop early.",
      "Cover mouth when coughing; use masks in crowded spaces.",
      "Ensure good ventilation in living spaces.",
      "BCG vaccination for infants in high-burden areas.",
    ],
    relatedTests: [
      "Sputum AFB smear and culture",
      "GeneXpert MTB/RIF",
      "Chest X-ray / CT thorax",
      "Mantoux tuberculin skin test (TST)",
      "IGRA (QuantiFERON)",
    ],
  },

  // ── COMMON COLD ───────────────────────────────────────────────
  "Common Cold": {
    specialist: "General Physician",
    urgency: "routine",
    description:
      "A mild viral upper respiratory tract infection causing runny nose, sore throat, and sneezing.",
    commonSymptoms: [
      "Runny or stuffy nose",
      "Sore throat",
      "Sneezing and coughing",
      "Mild fever",
      "Body aches",
    ],
    preventiveTips: [
      "Wash hands frequently and avoid touching your face.",
      "Stay home when sick to avoid spreading the virus.",
      "Stay hydrated and rest.",
      "Avoid close contact with infected persons.",
    ],
    relatedTests: ["Clinical diagnosis (usually no tests required)"],
  },

  // ── PNEUMONIA ─────────────────────────────────────────────────
  Pneumonia: {
    specialist: "Pulmonologist / General Physician",
    urgency: "urgent",
    description:
      "Infection that inflames the air sacs in one or both lungs, which may fill with fluid or pus.",
    commonSymptoms: [
      "Productive cough",
      "High fever and chills",
      "Shortness of breath",
      "Chest pain on breathing",
      "Fatigue",
    ],
    preventiveTips: [
      "Get vaccinated (pneumococcal and influenza vaccines).",
      "Avoid smoking.",
      "Practise good hand hygiene.",
      "Seek early treatment for respiratory infections.",
    ],
    relatedTests: [
      "Chest X-ray",
      "CBC with differential",
      "Sputum culture",
      "Blood culture",
      "CRP and procalcitonin",
    ],
  },

  // ── DIMORPHIC HAEMORRHOIDS ────────────────────────────────────
  "Dimorphic hemmorhoids(piles)": {
    specialist: "Proctologist / Colorectal Surgeon",
    urgency: "routine",
    description:
      "Swollen veins in the rectum or anus causing pain, bleeding, and discomfort during bowel movements.",
    commonSymptoms: [
      "Bright red blood in stool or on toilet paper",
      "Pain and discomfort around the anus",
      "Itching or irritation",
      "Swelling around the anus",
      "Feeling of incomplete evacuation",
    ],
    preventiveTips: [
      "Eat a high-fibre diet (fruits, vegetables, whole grains).",
      "Drink plenty of water daily.",
      "Avoid straining during bowel movements.",
      "Exercise regularly.",
      "Do not sit on the toilet for extended periods.",
    ],
    relatedTests: [
      "Proctoscopy",
      "Digital rectal examination",
      "Colonoscopy (to rule out other causes of bleeding)",
    ],
  },

  // ── HEART ATTACK ──────────────────────────────────────────────
  "Heart attack": {
    specialist: "Cardiologist",
    urgency: "emergency",
    description:
      "A life-threatening event where blood flow to part of the heart muscle is blocked — call emergency services immediately.",
    commonSymptoms: [
      "Severe chest pain or pressure",
      "Pain radiating to arm, jaw, or back",
      "Shortness of breath",
      "Cold sweats and nausea",
      "Dizziness or fainting",
    ],
    preventiveTips: [
      "Chew aspirin (if not allergic) and call emergency services immediately.",
      "Control blood pressure, cholesterol, and diabetes.",
      "Quit smoking and limit alcohol.",
      "Follow a heart-healthy diet and exercise regularly.",
    ],
    relatedTests: [
      "12-lead ECG",
      "Troponin I / T (high-sensitivity)",
      "Echocardiogram",
      "Coronary angiography",
    ],
  },

  // ── VARICOSE VEINS ────────────────────────────────────────────
  "Varicose veins": {
    specialist: "Vascular Surgeon / Phlebologist",
    urgency: "routine",
    description:
      "Enlarged, twisted veins usually in the legs due to faulty valves, causing aching and heaviness.",
    commonSymptoms: [
      "Visible twisted, bulging veins",
      "Aching or heavy legs",
      "Burning or throbbing in legs",
      "Swollen ankles",
      "Itching around the veins",
    ],
    preventiveTips: [
      "Elevate legs when resting.",
      "Wear compression stockings.",
      "Exercise regularly (walking, cycling).",
      "Avoid prolonged standing or sitting.",
      "Maintain a healthy weight.",
    ],
    relatedTests: [
      "Duplex ultrasound of lower limbs",
      "Ankle-brachial pressure index (ABPI)",
    ],
  },

  // ── HYPOTHYROIDISM ────────────────────────────────────────────
  Hypothyroidism: {
    specialist: "Endocrinologist",
    urgency: "routine",
    description:
      "Underactive thyroid gland producing insufficient thyroid hormones, slowing bodily functions.",
    commonSymptoms: [
      "Fatigue and sluggishness",
      "Weight gain",
      "Cold intolerance",
      "Dry skin and hair loss",
      "Depression and memory problems",
    ],
    preventiveTips: [
      "Take prescribed thyroxine medication daily and consistently.",
      "Have TSH monitored regularly.",
      "Ensure adequate iodine in diet (iodised salt, seafood).",
      "Discuss medication interactions with your doctor.",
    ],
    relatedTests: [
      "Thyroid-stimulating hormone (TSH)",
      "Free T4 (FT4)",
      "Anti-TPO antibodies",
      "Thyroid ultrasound",
    ],
  },

  // ── HYPERTHYROIDISM ───────────────────────────────────────────
  Hyperthyroidism: {
    specialist: "Endocrinologist",
    urgency: "urgent",
    description:
      "Overactive thyroid producing excess hormones, speeding up metabolism and causing a range of symptoms.",
    commonSymptoms: [
      "Rapid or irregular heartbeat",
      "Unintentional weight loss",
      "Anxiety and irritability",
      "Tremor in hands",
      "Excessive sweating and heat intolerance",
    ],
    preventiveTips: [
      "Avoid excess iodine intake.",
      "Monitor heart rate and blood pressure.",
      "Follow treatment plan strictly (medication, RAI, or surgery).",
      "Regular thyroid function monitoring.",
    ],
    relatedTests: [
      "TSH (suppressed)",
      "Free T3 and T4",
      "Anti-TSH receptor antibodies",
      "Thyroid uptake scan",
    ],
  },

  // ── HYPOGLYCAEMIA ─────────────────────────────────────────────
  Hypoglycemia: {
    specialist: "Endocrinologist / Diabetologist",
    urgency: "urgent",
    description:
      "Dangerously low blood sugar levels that can impair brain function and become life-threatening.",
    commonSymptoms: [
      "Shakiness and sweating",
      "Rapid heartbeat",
      "Anxiety and irritability",
      "Confusion",
      "Loss of consciousness (severe)",
    ],
    preventiveTips: [
      "Never skip meals when on insulin or oral hypoglycaemics.",
      "Carry fast-acting glucose (glucose tablets, juice).",
      "Monitor blood glucose frequently.",
      "Eat regular, balanced meals with complex carbohydrates.",
    ],
    relatedTests: [
      "Fasting blood glucose",
      "C-peptide",
      "Insulin level",
      "HbA1c",
    ],
  },

  // ── OSTEOARTHRITIS ────────────────────────────────────────────
  Osteoarthritis: {
    specialist: "Orthopaedic Surgeon / Rheumatologist",
    urgency: "routine",
    description:
      "Degenerative joint disease where cartilage breaks down, causing pain, stiffness, and reduced mobility.",
    commonSymptoms: [
      "Joint pain (worsens with activity)",
      "Stiffness (especially in the morning)",
      "Loss of range of motion",
      "Grating or cracking sensation",
      "Joint swelling",
    ],
    preventiveTips: [
      "Maintain a healthy weight to reduce joint load.",
      "Do low-impact exercise (swimming, cycling).",
      "Use assistive devices to protect joints.",
      "Apply hot/cold packs for pain relief.",
    ],
    relatedTests: [
      "X-ray of affected joint",
      "MRI joint",
      "Synovial fluid analysis",
    ],
  },

  // ── ARTHRITIS ─────────────────────────────────────────────────
  Arthritis: {
    specialist: "Rheumatologist",
    urgency: "routine",
    description:
      "Inflammation of one or more joints causing pain, swelling, and stiffness — can be rheumatoid, psoriatic, or other types.",
    commonSymptoms: [
      "Joint pain and swelling",
      "Stiffness (worse in morning)",
      "Redness and warmth over joints",
      "Reduced grip strength",
      "Fatigue",
    ],
    preventiveTips: [
      "Start disease-modifying therapy early (for RA).",
      "Protect joints during daily activities.",
      "Balance rest and activity.",
      "Attend regular physiotherapy sessions.",
    ],
    relatedTests: [
      "Rheumatoid factor (RF)",
      "Anti-CCP antibodies",
      "CRP and ESR",
      "X-ray of joints",
      "Synovial fluid analysis",
    ],
  },

  // ── PAROXYMAL POSITIONAL VERTIGO ─────────────────────────────
  "(vertigo) Paroxymal Positional Vertigo": {
    specialist: "ENT Specialist / Neurologist",
    urgency: "routine",
    description:
      "A common inner ear disorder causing brief but intense episodes of dizziness triggered by head position changes.",
    commonSymptoms: [
      "Sudden spinning sensation (vertigo)",
      "Nausea and vomiting",
      "Balance problems",
      "Abnormal eye movements (nystagmus)",
      "Dizziness triggered by head movement",
    ],
    preventiveTips: [
      "Perform Epley manoeuvre as guided by your physiotherapist.",
      "Avoid rapid head movements.",
      "Get up slowly from lying or sitting position.",
      "Sleep with head slightly elevated.",
    ],
    relatedTests: [
      "Dix-Hallpike test",
      "Roll test",
      "Audiometry",
      "MRI brain (to rule out other causes)",
    ],
  },

  // ── ACNE ─────────────────────────────────────────────────────
  Acne: {
    specialist: "Dermatologist",
    urgency: "routine",
    description:
      "A skin condition where hair follicles become plugged with oil and dead skin cells, causing pimples and spots.",
    commonSymptoms: [
      "Whiteheads and blackheads",
      "Papules and pustules",
      "Nodules or cysts (severe)",
      "Oily skin",
      "Skin scarring",
    ],
    preventiveTips: [
      "Wash face twice daily with a gentle cleanser.",
      "Avoid picking or squeezing spots.",
      "Use non-comedogenic moisturisers and sunscreen.",
      "Avoid excessive sugary or dairy-rich foods.",
    ],
    relatedTests: [
      "Clinical examination",
      "Hormonal panel (if hormonal acne suspected)",
      "Skin swab (for bacterial acne)",
    ],
  },

  // ── URINARY TRACT INFECTION ───────────────────────────────────
  "Urinary tract infection": {
    specialist: "Urologist / General Physician",
    urgency: "urgent",
    description:
      "A bacterial infection in any part of the urinary system — kidneys, bladder, ureters, or urethra.",
    commonSymptoms: [
      "Burning sensation when urinating",
      "Frequent, urgent need to urinate",
      "Cloudy or strong-smelling urine",
      "Pelvic pain (in women)",
      "Fever and chills (if kidney involved)",
    ],
    preventiveTips: [
      "Drink 6–8 glasses of water daily.",
      "Urinate after sexual intercourse.",
      "Wipe from front to back after using the toilet.",
      "Avoid using perfumed products in the genital area.",
    ],
    relatedTests: [
      "Urine dipstick",
      "Urinalysis (microscopy)",
      "Urine culture and sensitivity",
      "Ultrasound kidney-ureter-bladder (if recurrent)",
    ],
  },

  // ── PSORIASIS ─────────────────────────────────────────────────
  Psoriasis: {
    specialist: "Dermatologist",
    urgency: "routine",
    description:
      "A chronic autoimmune skin condition causing rapid cell build-up that forms scales and dry, itchy patches.",
    commonSymptoms: [
      "Raised, red patches covered with silvery scales",
      "Dry, cracked skin (may bleed)",
      "Itching, burning, or soreness",
      "Thickened, pitted, or ridged nails",
      "Joint swelling and stiffness (psoriatic arthritis)",
    ],
    preventiveTips: [
      "Moisturise skin regularly.",
      "Avoid triggers (stress, smoking, alcohol, skin trauma).",
      "Use prescribed topical treatments consistently.",
      "Protect skin from injury (Koebner phenomenon).",
    ],
    relatedTests: [
      "Clinical examination",
      "Skin biopsy",
      "Joint X-ray (if psoriatic arthritis suspected)",
      "HLA-B27",
    ],
  },

  // ── IMPETIGO ──────────────────────────────────────────────────
  Impetigo: {
    specialist: "Dermatologist / General Physician",
    urgency: "urgent",
    description:
      "A highly contagious bacterial skin infection causing red sores that rupture and form honey-coloured crusts.",
    commonSymptoms: [
      "Red sores around the nose and mouth",
      "Honey-coloured crusts on broken blisters",
      "Itching",
      "Fluid-filled blisters (bullous impetigo)",
      "Swollen lymph nodes",
    ],
    preventiveTips: [
      "Wash skin thoroughly and keep wounds clean.",
      "Avoid scratching; keep nails short.",
      "Do not share towels, razors, or clothing.",
      "Isolate infected persons from children.",
    ],
    relatedTests: [
      "Clinical diagnosis",
      "Wound swab culture and sensitivity",
    ],
  },
};

/**
 * getDoctorInfo(diseaseName)
 * ─────────────────────────────────────────────────────────────────
 * Returns doctor information for a given predicted disease.
 * Falls back gracefully if the disease is not in the mapping.
 *
 * @param  {string} diseaseName  – disease string returned by the ML API
 * @returns {object}             – doctor info object (never undefined)
 */
export const getDoctorInfo = (diseaseName) => {
  // Try exact match first
  if (diseaseToDoctor[diseaseName]) {
    return diseaseToDoctor[diseaseName];
  }

  // Case-insensitive fuzzy match
  const normalised = diseaseName.toLowerCase().trim();
  const found = Object.entries(diseaseToDoctor).find(
    ([key]) => key.toLowerCase().trim() === normalised
  );
  if (found) return found[1];

  // Default fallback
  return {
    specialist: "General Physician",
    urgency: "routine",
    description:
      "Please consult a General Physician for a thorough evaluation of your symptoms.",
    commonSymptoms: [],
    preventiveTips: ["Seek professional medical advice for personalised guidance."],
    relatedTests: ["Physical examination by a doctor"],
  };
};

/**
 * URGENCY_CONFIG
 * ─────────────────────────────────────────────────────────────────
 * UI helpers for rendering urgency badges.
 */
export const URGENCY_CONFIG = {
  emergency: {
    label: "EMERGENCY — Seek Immediate Care",
    color: "#dc2626",       // red-600
    bgColor: "#fef2f2",     // red-50
    borderColor: "#fca5a5", // red-300
    icon: "🚨",
  },
  urgent: {
    label: "Consult a Doctor Soon",
    color: "#d97706",       // amber-600
    bgColor: "#fffbeb",     // amber-50
    borderColor: "#fcd34d", // amber-300
    icon: "⚠️",
  },
  routine: {
    label: "Schedule a Routine Appointment",
    color: "#059669",       // emerald-600
    bgColor: "#ecfdf5",     // emerald-50
    borderColor: "#6ee7b7", // emerald-300
    icon: "✅",
  },
};
