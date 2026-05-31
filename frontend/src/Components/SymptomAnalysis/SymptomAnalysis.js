/**
 * SymptomAnalysis.js
 * ─────────────────────────────────────────────────────────────────
 * HealSmart – Symptom Analysis Page (Enhanced)
 *
 * Changes from original:
 *  1. Uses the enriched diseaseToDoctor mapping (getDoctorInfo).
 *  2. Displays urgency badge, preventive tips, and related tests.
 *  3. Shows specialist info with colour-coded urgency card.
 *  4. Multi-symptom autocomplete (60 features from the ML model).
 *  5. All API endpoints, styling conventions, and folder structure
 *     are preserved — only logic and presentation are enhanced.
 * ─────────────────────────────────────────────────────────────────
 */

import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import styled, { keyframes } from "styled-components";
import { getDoctorInfo, URGENCY_CONFIG } from "../../utils/diseaseToDoctor";

// ──────────────────────────────────────────────────────────────────
// Constants — keep in sync with server/model feature list
// ──────────────────────────────────────────────────────────────────
const ALL_SYMPTOMS = [
  "abdominal_pain",
  "abnormal_menstruation",
  "acidity",
  "acute_liver_failure",
  "altered_sensorium",
  "anxiety",
  "back_pain",
  "belly_pain",
  "blackheads",
  "bladder_discomfort",
  "blister",
  "blood_in_sputum",
  "bloody_stool",
  "blurred_and_distorted_vision",
  "breathlessness",
  "brittle_nails",
  "bruising",
  "burning_micturition",
  "chest_pain",
  "chills",
  "cold_hands_and_feets",
  "coma",
  "congestion",
  "constipation",
  "continuous_feel_of_urine",
  "continuous_sneezing",
  "cough",
  "cramps",
  "dark_urine",
  "dehydration",
  "depression",
  "diarrhoea",
  "dischromic_patches",
  "distention_of_abdomen",
  "dizziness",
  "drying_and_tingling_lips",
  "enlarged_thyroid",
  "excessive_hunger",
  "extra_marital_contacts",
  "family_history",
  "fast_heart_rate",
  "fatigue",
  "fluid_overload",
  "foul_smell_of_urine",
  "headache",
  "high_fever",
  "hip_joint_pain",
  "history_of_alcohol_consumption",
  "increased_appetite",
  "indigestion",
  "inflammatory_nails",
  "internal_itching",
  "irregular_sugar_level",
  "irritability",
  "irritation_in_anus",
  "itching",
  "joint_pain",
  "knee_pain",
  "lack_of_concentration",
  "lethargy",
  "loss_of_appetite",
  "loss_of_balance",
  "loss_of_smell",
  "malaise",
  "mild_fever",
  "mood_swings",
  "movement_stiffness",
  "mucoid_sputum",
  "muscle_pain",
  "muscle_wasting",
  "muscle_weakness",
  "nausea",
  "neck_pain",
  "nodal_skin_eruptions",
  "obesity",
  "pain_behind_the_eyes",
  "pain_during_bowel_movements",
  "pain_in_anal_region",
  "painful_walking",
  "palpitations",
  "passage_of_gases",
  "patches_in_throat",
  "phlegm",
  "polyuria",
  "prominent_veins_on_calf",
  "puffy_face_and_eyes",
  "pus_filled_pimples",
  "receiving_blood_transfusion",
  "receiving_unsterile_injections",
  "red_sore_around_nose",
  "red_spots_over_body",
  "redness_of_eyes",
  "restlessness",
  "runny_nose",
  "rusty_sputum",
  "scurring",
  "shivering",
  "silver_like_dusting",
  "skin_peeling",
  "skin_rash",
  "slurred_speech",
  "small_dents_in_nails",
  "spinning_movements",
  "spotting_urination",
  "stiff_neck",
  "stomach_bleeding",
  "stomach_pain",
  "sunken_eyes",
  "sweating",
  "swelled_lymph_nodes",
  "swelling_joints",
  "swelling_of_stomach",
  "swollen_blood_vessels",
  "swollen_extremeties",
  "swollen_legs",
  "throat_irritation",
  "toxic_look_(typhos)",
  "ulcers_on_tongue",
  "unsteadiness",
  "vaginal_discharge",
  "visual_disturbances",
  "vomiting",
  "watering_from_eyes",
  "weakness_in_limbs",
  "weakness_of_one_body_side",
  "weight_gain",
  "weight_loss",
  "yellow_crust_ooze",
  "yellow_urine",
  "yellowing_of_eyes",
  "yellowish_skin",
  "passage_of_gases",
];

const SYMPTOM_OPTIONS = [...new Set(ALL_SYMPTOMS)].sort();

// Pretty-print symptom names
const formatSymptom = (s) =>
  s.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

// ──────────────────────────────────────────────────────────────────
// Animations
// ──────────────────────────────────────────────────────────────────
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.5; }
`;

// ──────────────────────────────────────────────────────────────────
// Styled Components
// ──────────────────────────────────────────────────────────────────
const PageWrapper = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f0f7ff 0%, #e8f5e9 100%);
  padding: 2rem 1rem;
  font-family: "Inter", "Segoe UI", sans-serif;
`;

const Card = styled.div`
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto 1.5rem;
  animation: ${fadeIn} 0.4s ease both;
`;

const Title = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  color: #1a202c;
  text-align: center;
  margin-bottom: 0.4rem;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #64748b;
  font-size: 0.95rem;
  margin-bottom: 1.8rem;
`;

const Label = styled.label`
  display: block;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 0.65rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 0.95rem;
  color: #1a202c;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
  }
`;

const DropdownList = styled.ul`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  max-height: 220px;
  overflow-y: auto;
  z-index: 100;
  list-style: none;
  padding: 0.3rem 0;
  margin: 0;
`;

const DropdownItem = styled.li`
  padding: 0.6rem 1rem;
  cursor: pointer;
  font-size: 0.9rem;
  color: #374151;
  transition: background 0.15s;

  &:hover {
    background: #eff6ff;
    color: #2563eb;
  }
`;

const TagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;
  min-height: 36px;
`;

const Tag = styled.span`
  display: inline-flex;
  align-items: center;
  background: #dbeafe;
  color: #1d4ed8;
  border-radius: 20px;
  padding: 0.3rem 0.85rem;
  font-size: 0.82rem;
  font-weight: 500;
  gap: 0.4rem;

  button {
    background: none;
    border: none;
    cursor: pointer;
    color: #1d4ed8;
    font-size: 1rem;
    line-height: 1;
    padding: 0;
    opacity: 0.7;

    &:hover {
      opacity: 1;
    }
  }
`;

const AnalyseButton = styled.button`
  width: 100%;
  padding: 0.85rem;
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 1.4rem;
  transition:
    transform 0.15s,
    box-shadow 0.15s;
  letter-spacing: 0.3px;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.35);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const LoadingText = styled.p`
  text-align: center;
  color: #3b82f6;
  font-weight: 500;
  animation: ${pulse} 1.4s ease-in-out infinite;
  margin: 1rem 0;
`;

const ErrorBanner = styled.div`
  background: #fef2f2;
  border: 1px solid #fca5a5;
  border-radius: 10px;
  color: #dc2626;
  padding: 0.8rem 1rem;
  font-size: 0.9rem;
  margin-top: 1rem;
`;

// ── Result card ────────────────────────────────────────────────
const ResultCard = styled(Card)`
  border-left: 5px solid
    ${({ urgency }) =>
      urgency === "emergency"
        ? "#dc2626"
        : urgency === "urgent"
          ? "#d97706"
          : "#059669"};
`;

const DiseaseHeading = styled.h2`
  font-size: 1.4rem;
  font-weight: 700;
  color: #1a202c;
  margin-bottom: 0.25rem;
`;

const SpecialistBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  border-radius: 8px;
  padding: 0.4rem 0.9rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: #0369a1;
  margin: 0.6rem 0 1rem;
`;

const UrgencyBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: ${({ urgency }) => URGENCY_CONFIG[urgency]?.bgColor};
  border: 1px solid ${({ urgency }) => URGENCY_CONFIG[urgency]?.borderColor};
  border-radius: 8px;
  padding: 0.4rem 0.9rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: ${({ urgency }) => URGENCY_CONFIG[urgency]?.color};
  margin-bottom: 1rem;
`;

const SectionTitle = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: #374151;
  margin: 1.2rem 0 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
`;

const BulletList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  li {
    font-size: 0.9rem;
    color: #4b5563;
    padding-left: 1.2rem;
    position: relative;

    &::before {
      content: "•";
      position: absolute;
      left: 0;
      color: #3b82f6;
      font-weight: 700;
    }
  }
`;

const TestChip = styled.span`
  display: inline-block;
  background: #f3f4f6;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  padding: 0.25rem 0.65rem;
  font-size: 0.82rem;
  color: #374151;
  margin: 0.2rem;
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid #f1f5f9;
  margin: 1rem 0;
`;

const Disclaimer = styled.p`
  font-size: 0.78rem;
  color: #94a3b8;
  text-align: center;
  margin-top: 1.5rem;
`;

// ──────────────────────────────────────────────────────────────────
// Component
// ──────────────────────────────────────────────────────────────────
const SymptomAnalysis = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [prediction, setPrediction] = useState(null); // disease string
  const [doctorInfo, setDoctorInfo] = useState(null); // mapped doctor info
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Filtered symptom options
  const filteredOptions = SYMPTOM_OPTIONS.filter(
    (s) =>
      s.includes(searchTerm.toLowerCase().replace(/\s+/g, "_")) &&
      !selectedSymptoms.includes(s),
  );

  const addSymptom = (symptom) => {
    setSelectedSymptoms((prev) => [...prev, symptom]);
    setSearchTerm("");
    setShowDropdown(false);
    inputRef.current?.focus();
  };

  const removeSymptom = (symptom) => {
    setSelectedSymptoms((prev) => prev.filter((s) => s !== symptom));
  };

  const handleAnalyse = async () => {
    if (selectedSymptoms.length === 0) {
      setError("Please select at least one symptom.");
      return;
    }
    setError("");
    setPrediction(null);
    setDoctorInfo(null);
    setLoading(true);

    try {
      // API endpoint matches the Flask server in /server
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL || "http://localhost:5000"}/predict`,
        { symptoms: selectedSymptoms },
      );

      const disease = response.data.prediction;
      setPrediction(disease);
      setDoctorInfo(getDoctorInfo(disease));
    } catch (err) {
      console.error(err);
      setError(
        "Unable to reach the analysis server. Please ensure the Flask API is running and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      {/* ── Input card ─────────────────────────────────────────── */}
      <Card>
        <Title>🩺 Symptom Analyser</Title>
        <Subtitle>
          Select your symptoms below. Our ML model will predict the likely
          condition and guide you to the right specialist.
        </Subtitle>

        <Label htmlFor="symptom-search">Search & Select Symptoms</Label>

        <div style={{ position: "relative" }} ref={dropdownRef}>
          <SearchInput
            id="symptom-search"
            ref={inputRef}
            type="text"
            placeholder="Type to search (e.g. headache, fatigue…)"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
          />

          {showDropdown && filteredOptions.length > 0 && (
            <DropdownList>
              {filteredOptions.slice(0, 50).map((s) => (
                <DropdownItem key={s} onMouseDown={() => addSymptom(s)}>
                  {formatSymptom(s)}
                </DropdownItem>
              ))}
            </DropdownList>
          )}
        </div>

        <TagsContainer>
          {selectedSymptoms.length === 0 && (
            <span
              style={{
                color: "#94a3b8",
                fontSize: "0.85rem",
                alignSelf: "center",
              }}
            >
              No symptoms selected yet
            </span>
          )}
          {selectedSymptoms.map((s) => (
            <Tag key={s}>
              {formatSymptom(s)}
              <button
                onClick={() => removeSymptom(s)}
                title={`Remove ${formatSymptom(s)}`}
              >
                ×
              </button>
            </Tag>
          ))}
        </TagsContainer>

        {error && <ErrorBanner>⚠️ {error}</ErrorBanner>}

        <AnalyseButton
          onClick={handleAnalyse}
          disabled={loading || selectedSymptoms.length === 0}
        >
          {loading ? "Analysing…" : "Analyse Symptoms"}
        </AnalyseButton>
      </Card>

      {/* ── Loading ─────────────────────────────────────────────── */}
      {loading && <LoadingText>Running symptom analysis…</LoadingText>}

      {/* ── Result card ─────────────────────────────────────────── */}
      {prediction && doctorInfo && (
        <ResultCard urgency={doctorInfo.urgency}>
          {/* Disease name */}
          <DiseaseHeading>Predicted Condition: {prediction}</DiseaseHeading>

          <p
            style={{
              color: "#6b7280",
              fontSize: "0.9rem",
              margin: "0.3rem 0 0.8rem",
            }}
          >
            {doctorInfo.description}
          </p>

          {/* Urgency badge */}
          <UrgencyBadge urgency={doctorInfo.urgency}>
            {URGENCY_CONFIG[doctorInfo.urgency]?.icon}{" "}
            {URGENCY_CONFIG[doctorInfo.urgency]?.label}
          </UrgencyBadge>

          {/* Specialist */}
          <SpecialistBadge>
            👨‍⚕️ Recommended Specialist: <strong>{doctorInfo.specialist}</strong>
          </SpecialistBadge>

          <Divider />

          {/* Common symptoms */}
          {doctorInfo.commonSymptoms?.length > 0 && (
            <>
              <SectionTitle>🔍 Common Symptoms of This Condition</SectionTitle>
              <BulletList>
                {doctorInfo.commonSymptoms.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </BulletList>
            </>
          )}

          {/* Preventive tips */}
          {doctorInfo.preventiveTips?.length > 0 && (
            <>
              <SectionTitle>💡 Preventive Tips & Self-Care</SectionTitle>
              <BulletList>
                {doctorInfo.preventiveTips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </BulletList>
            </>
          )}

          {/* Related tests */}
          {doctorInfo.relatedTests?.length > 0 && (
            <>
              <SectionTitle>🧪 Typical Diagnostic Tests</SectionTitle>
              <div>
                {doctorInfo.relatedTests.map((t) => (
                  <TestChip key={t}>{t}</TestChip>
                ))}
              </div>
            </>
          )}

          <Disclaimer>
            ⚠️ This prediction is generated by an ML model for informational
            purposes only. It is not a substitute for professional medical
            advice, diagnosis, or treatment. Always consult a qualified
            healthcare provider.
          </Disclaimer>
        </ResultCard>
      )}
    </PageWrapper>
  );
};

export default SymptomAnalysis;
