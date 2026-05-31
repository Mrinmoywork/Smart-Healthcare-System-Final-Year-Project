"""
retrain_model.py
Run this from the server/ folder:   python retrain_model.py
It rebuilds assets/model.pkl and assets/encoder.pkl from scratch.
"""
import pickle, os
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder

symptoms_index_mapping = {
    'abdominal_pain':0,'abnormal_menstruation':1,'altered_sensorium':2,
    'back_pain':3,'belly_pain':4,'bladder_discomfort':5,'blister':6,
    'breathlessness':7,'brittle_nails':8,'burning_micturition':9,
    'chest_pain':10,'continuous_feel_of_urine':11,'cough':12,
    'dark_urine':13,'dehydration':14,'depression':15,'diarrhoea':16,
    'dischromic_patches':17,'enlarged_thyroid':18,'family_history':19,
    'fatigue':20,'foul_smell_ofurine':21,'headache':22,
    'hip_joint_pain':23,'increased_appetite':24,'inflammatory_nails':25,
    'internal_itching':26,'irritability':27,'itching':28,'joint_pain':29,
    'knee_pain':30,'lack_of_concentration':31,'loss_of_balance':32,
    'loss_of_smell':33,'mucoid_sputum':34,'muscle_pain':35,'nausea':36,
    'painful_walking':37,'passage_of_gases':38,'polyuria':39,
    'red_sore_around_nose':40,'red_spots_over_body':41,'rusty_sputum':42,
    'silver_like_dusting':43,'skin_peeling':44,'skin_rash':45,
    'small_dents_in_nails':46,'spinning_movements':47,'spotting_urination':48,
    'sunken_eyes':49,'swelling_joints':50,'swollen_extremeties':51,
    'toxic_look_(typhos)':52,'unsteadiness':53,'vomiting':54,
    'watering_from_eyes':55,'weakness_in_limbs':56,
    'weakness_of_one_body_side':57,'yellow_crust_ooze':58,'yellowish_skin':59
}

training_data = [
    ('Fungal infection',['itching','skin_rash','dischromic_patches','skin_peeling']),
    ('Fungal infection',['itching','internal_itching','skin_rash']),
    ('Fungal infection',['skin_rash','dischromic_patches','skin_peeling','blister']),
    ('Fungal infection',['itching','blister','red_sore_around_nose']),
    ('Fungal infection',['skin_peeling','silver_like_dusting','small_dents_in_nails']),
    ('Fungal infection',['itching','silver_like_dusting','small_dents_in_nails','inflammatory_nails']),
    ('Allergy',['itching','watering_from_eyes']),
    ('Allergy',['skin_rash','itching','watering_from_eyes']),
    ('Allergy',['watering_from_eyes','skin_rash']),
    ('GERD',['chest_pain','cough','vomiting']),
    ('GERD',['chest_pain','vomiting','fatigue']),
    ('GERD',['vomiting','cough','chest_pain','headache']),
    ('Chronic cholestasis',['itching','vomiting','dark_urine','yellowish_skin']),
    ('Chronic cholestasis',['yellowish_skin','dark_urine','itching','fatigue']),
    ('Drug Reaction',['itching','skin_rash','burning_micturition','spotting_urination']),
    ('Drug Reaction',['itching','skin_rash','headache','fatigue']),
    ('Peptic ulcer diseae',['vomiting','abdominal_pain','passage_of_gases','internal_itching']),
    ('Peptic ulcer diseae',['abdominal_pain','vomiting','nausea']),
    ('AIDS',['muscle_pain','fatigue','family_history']),
    ('AIDS',['fatigue','family_history','headache','diarrhoea']),
    ('Diabetes',['polyuria','increased_appetite','fatigue']),
    ('Diabetes',['polyuria','fatigue','yellowish_skin','increased_appetite']),
    ('Gastroenteritis',['vomiting','sunken_eyes','dehydration','diarrhoea']),
    ('Gastroenteritis',['nausea','vomiting','diarrhoea','dehydration']),
    ('Bronchial Asthma',['breathlessness','mucoid_sputum','cough','fatigue']),
    ('Bronchial Asthma',['cough','breathlessness','mucoid_sputum','chest_pain']),
    ('Hypertension',['headache','chest_pain','loss_of_balance']),
    ('Hypertension',['chest_pain','headache','lack_of_concentration']),
    ('Migraine',['headache','nausea','vomiting']),
    ('Migraine',['headache','fatigue','nausea']),
    ('Cervical spondylosis',['back_pain','neck_pain','headache']),
    ('Cervical spondylosis',['neck_pain','weakness_in_limbs','back_pain']),
    ('Paralysis (brain hemorrhage)',['vomiting','headache','weakness_of_one_body_side','altered_sensorium']),
    ('Paralysis (brain hemorrhage)',['weakness_of_one_body_side','altered_sensorium','loss_of_balance']),
    ('Jaundice',['itching','vomiting','dark_urine','yellowish_skin','fatigue']),
    ('Jaundice',['yellowish_skin','dark_urine','abdominal_pain','fatigue']),
    ('Malaria',['chills','vomiting','headache','muscle_pain']),
    ('Malaria',['headache','vomiting','chills','muscle_pain','fatigue']),
    ('Chicken pox',['itching','skin_rash','fatigue','red_spots_over_body']),
    ('Chicken pox',['skin_rash','red_spots_over_body','fatigue','headache']),
    ('Dengue',['skin_rash','headache','muscle_pain','fatigue','red_spots_over_body']),
    ('Dengue',['joint_pain','headache','muscle_pain','fatigue','vomiting']),
    ('Typhoid',['vomiting','nausea','headache','abdominal_pain']),
    ('Typhoid',['toxic_look_(typhos)','abdominal_pain','vomiting','headache']),
    ('Hepatitis A',['joint_pain','vomiting','yellowish_skin','dark_urine','nausea']),
    ('Hepatitis A',['fatigue','vomiting','yellowish_skin','dark_urine','abdominal_pain']),
    ('Hepatitis B',['itching','fatigue','yellowish_skin','dark_urine','abdominal_pain']),
    ('Hepatitis B',['yellowish_skin','dark_urine','fatigue','itching','vomiting']),
    ('Hepatitis C',['fatigue','yellowish_skin','nausea','dark_urine','family_history']),
    ('Hepatitis C',['yellowish_skin','fatigue','dark_urine','nausea']),
    ('Hepatitis D',['joint_pain','vomiting','fatigue','yellowish_skin','dark_urine']),
    ('Hepatitis D',['fatigue','yellowish_skin','abdominal_pain','dark_urine','vomiting']),
    ('Hepatitis E',['joint_pain','vomiting','fatigue','yellowish_skin','dark_urine','nausea']),
    ('Hepatitis E',['nausea','vomiting','yellowish_skin','dark_urine','abdominal_pain']),
    ('Alcoholic hepatitis',['vomiting','yellowish_skin','abdominal_pain']),
    ('Alcoholic hepatitis',['yellowish_skin','abdominal_pain','vomiting','dark_urine']),
    ('Tuberculosis',['cough','mucoid_sputum','rusty_sputum','fatigue','chest_pain']),
    ('Tuberculosis',['fatigue','cough','rusty_sputum','chest_pain','breathlessness']),
    ('Common Cold',['cough','headache','fatigue','muscle_pain']),
    ('Common Cold',['cough','muscle_pain','headache']),
    ('Pneumonia',['cough','chest_pain','fatigue','breathlessness','rusty_sputum']),
    ('Pneumonia',['breathlessness','cough','chest_pain','fatigue','mucoid_sputum']),
    ('Dimorphic hemmorhoids(piles)',['passage_of_gases','internal_itching','abdominal_pain']),
    ('Dimorphic hemmorhoids(piles)',['abdominal_pain','passage_of_gases','nausea']),
    ('Heart attack',['chest_pain','breathlessness','vomiting','fatigue']),
    ('Heart attack',['chest_pain','vomiting','breathlessness']),
    ('Varicose veins',['fatigue','swollen_extremeties','painful_walking']),
    ('Varicose veins',['painful_walking','swollen_extremeties','fatigue']),
    ('Hypothyroidism',['fatigue','depression','brittle_nails']),
    ('Hypothyroidism',['depression','fatigue','enlarged_thyroid']),
    ('Hyperthyroidism',['fatigue','muscle_pain','diarrhoea']),
    ('Hyperthyroidism',['enlarged_thyroid','fatigue','diarrhoea']),
    ('Hypoglycemia',['fatigue','vomiting','headache']),
    ('Hypoglycemia',['headache','fatigue','nausea']),
    ('Osteoarthritis',['joint_pain','knee_pain','hip_joint_pain','painful_walking']),
    ('Osteoarthritis',['knee_pain','joint_pain','painful_walking','swelling_joints']),
    ('Arthritis',['muscle_pain','swelling_joints','painful_walking']),
    ('Arthritis',['joint_pain','swelling_joints','muscle_pain']),
    ('(vertigo) Paroymsal  Positional Vertigo',['loss_of_balance','unsteadiness','spinning_movements']),
    ('(vertigo) Paroymsal  Positional Vertigo',['spinning_movements','unsteadiness','vomiting','loss_of_balance']),
    ('Acne',['skin_rash','small_dents_in_nails','skin_peeling']),
    ('Acne',['skin_peeling','skin_rash','yellowish_skin']),
    ('Urinary tract infection',['burning_micturition','bladder_discomfort','continuous_feel_of_urine','foul_smell_ofurine']),
    ('Urinary tract infection',['bladder_discomfort','foul_smell_ofurine','burning_micturition']),
    ('Psoriasis',['skin_rash','joint_pain','skin_peeling','silver_like_dusting','small_dents_in_nails']),
    ('Psoriasis',['skin_peeling','silver_like_dusting','small_dents_in_nails','inflammatory_nails']),
    ('Impetigo',['skin_rash','blister','red_sore_around_nose','yellow_crust_ooze']),
    ('Impetigo',['blister','yellow_crust_ooze','red_sore_around_nose','skin_rash']),
]

X, y = [], []
for disease, symptoms in training_data:
    features = [0] * 60
    for s in symptoms:
        if s in symptoms_index_mapping:
            features[symptoms_index_mapping[s]] = 1
    X.append(features)
    y.append(disease)

encoder = LabelEncoder()
y_enc = encoder.fit_transform(y)

model = RandomForestClassifier(n_estimators=200, random_state=42)
model.fit(X, y_enc)

# Quick verify
test = [0]*60
for s in ['itching','skin_rash','dischromic_patches']:
    test[symptoms_index_mapping[s]] = 1
pred = encoder.inverse_transform(model.predict([test]))[0]
print(f"Test (itching+skin_rash+dischromic_patches) → {pred}")

os.makedirs('assets', exist_ok=True)
with open('assets/model.pkl','wb') as f: pickle.dump(model, f)
with open('assets/encoder.pkl','wb') as f: pickle.dump(encoder, f)
print("Saved assets/model.pkl and assets/encoder.pkl")
print(f"Diseases trained: {sorted(set(y))}")
