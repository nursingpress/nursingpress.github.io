const NURSING_TOPICS = [
  {
    id: "ami-hypertensive-case-study",
    title: "Acute Myocardial Infarction in a Known Hypertensive Patient",
    category: "M.Sc. Nursing • Case Study",
    date: "Week 1",
    summary: "Complete 5-day CCU nursing case study covering history collection, physical & cardiovascular examination, investigations, drug profile, anatomy, pathophysiology, nursing care plans, intake/output, diet plan, health education, recording & reporting, and bibliography.",
    content: `
      <p style="font-style: italic; color: #475569; margin-bottom: 1.5rem;">
        Fictional sample for teaching. All patient, family and clinical details are invented. Names are replaced with XXX (patient), YYY (wife) and ZZZ (son).
      </p>

      <div style="text-align: justify;">
        <h3>1. Introduction</h3>
        <p><strong>Self:</strong> I am Ms. ABC, a first-year M.Sc. Nursing student at the College of Nursing. During Clinical Speciality Practice-I I was posted in the Coronary Care Unit (CCU). I selected a patient with acute myocardial infarction (MI) who has known hypertension and stopped his antihypertensive medicines five years ago. I planned to give critical care, monitor his cardiac status and educate his family about medicines, lifestyle changes and warning signs.</p>
        <p><strong>Patient introduction:</strong> XXX is a 58-year-old retired bank clerk, married and living with his wife and son in a middle-class household. He was diagnosed with hypertension eight years ago. He took his medicines for three years, then stopped five years ago because he felt well. He has little understanding of how uncontrolled hypertension damages the heart and blood vessels.</p>
        <p><strong>Plan:</strong> I planned to provide nursing care for five days and to teach the patient and family about medicines, diet, activity and warning signs.</p>
      </div>

      <h3>2. History Collection</h3>
      <h4>Patient profile</h4>
      <ol>
        <li><strong>Name:</strong> XXX</li>
        <li><strong>Age:</strong> 58 years</li>
        <li><strong>Sex:</strong> Male</li>
        <li><strong>IP number:</strong> XXXXX</li>
        <li><strong>Unit/Ward:</strong> CCU</li>
        <li><strong>Education:</strong> Graduate</li>
        <li><strong>Occupation:</strong> Retired bank clerk</li>
        <li><strong>Income:</strong> ₹35,000 per month (pension)</li>
        <li><strong>Religion:</strong> Hindu</li>
        <li><strong>Address:</strong> No. XX, Main Street, Town, District</li>
        <li><strong>Date of admission:</strong> 10 December 2025</li>
        <li><strong>Diagnosis:</strong> Acute anterior ST-elevation myocardial infarction (STEMI) with known systemic hypertension, medication stopped for five years</li>
        <li><strong>Date care started:</strong> 11 December 2025</li>
        <li><strong>Date care ended:</strong> 15 December 2025</li>
      </ol>

      <h4>Chief complaints</h4>
      <p>The patient is having the following complaints:</p>
      <ol>
        <li>Severe central chest pain for 3 hours, radiating to the left arm and jaw</li>
        <li>Sweating and breathlessness for 3 hours</li>
        <li>Nausea with one episode of vomiting</li>
        <li>Giddiness on sitting up</li>
      </ol>

      <h4>Present medical history</h4>
      <p>XXX came to the Emergency Department on 10 December 2025 with severe central chest pain that began three hours earlier while he was climbing stairs. The pain was 8/10, spread to his left arm and jaw, and did not improve with rest. He also had sweating, nausea and one episode of vomiting.</p>
      <ol>
        <li>ECG showed ST-segment elevation in leads V1 to V4.</li>
        <li>Troponin I was raised to 4.8 ng/ml (normal below 0.04 ng/ml).</li>
        <li>He was given aspirin, clopidogrel, sublingual nitroglycerin and a statin, and moved to the CCU.</li>
        <li>Primary percutaneous coronary intervention (PCI) of the left anterior descending (LAD) artery was done, and a drug-eluting stent was placed.</li>
        <li>He is on continuous cardiac monitoring and oxygen by nasal cannula.</li>
      </ol>

      <h4>Past medical history</h4>
      <ol>
        <li>XXX has had systemic hypertension for eight years.</li>
        <li>For three years he took amlodipine 5 mg PO OD and enalapril 5 mg PO BD.</li>
        <li>Five years ago he stopped both medicines without consulting a doctor and has not had regular blood pressure checks since.</li>
        <li>He has no known history of diabetes, asthma or kidney disease.</li>
      </ol>

      <h4>Surgical history</h4>
      <p>He had an appendicectomy 20 years ago. There is no other significant surgical history.</p>

      <h4>Family history</h4>
      <ol>
        <li>His father died of myocardial infarction at the age of 66.</li>
        <li>His mother has hypertension and takes regular medication.</li>
        <li>His elder brother has hypertension.</li>
      </ol>

      <h4>Family tree (three generations)</h4>
      <div style="text-align:center; margin: 1.5rem 0;">
        <svg viewBox="0 0 760 320" width="100%" style="max-width:720px; background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; padding:8px;">
          <text x="16" y="55" font-size="13" font-weight="bold" fill="#1b365d">GEN 1</text>
          <text x="16" y="155" font-size="13" font-weight="bold" fill="#1b365d">GEN 2</text>
          <text x="16" y="255" font-size="13" font-weight="bold" fill="#1b365d">GEN 3</text>

          <!-- Gen 1 -->
          <rect x="170" y="25" width="180" height="52" rx="6" fill="#1b365d"/>
          <text x="260" y="47" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">Grandfather</text>
          <text x="260" y="65" font-size="11" fill="#e2e8f0" text-anchor="middle">(d. 70, HTN, Stroke)</text>

          <line x1="350" y1="48" x2="410" y2="48" stroke="#1b365d" stroke-width="2"/>
          <line x1="350" y1="54" x2="410" y2="54" stroke="#1b365d" stroke-width="2"/>

          <rect x="410" y="25" width="180" height="52" rx="6" fill="#1b365d"/>
          <text x="500" y="47" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">Grandmother</text>
          <text x="500" y="65" font-size="11" fill="#e2e8f0" text-anchor="middle">(84, Diabetes)</text>

          <!-- Connectors Gen 1 -> Gen 2 -->
          <line x1="380" y1="54" x2="380" y2="100" stroke="#1b365d" stroke-width="2"/>
          <line x1="175" y1="100" x2="625" y2="100" stroke="#1b365d" stroke-width="2"/>
          <line x1="175" y1="100" x2="175" y2="125" stroke="#1b365d" stroke-width="2"/>
          <line x1="625" y1="100" x2="625" y2="125" stroke="#1b365d" stroke-width="2"/>

          <!-- Gen 2 -->
          <rect x="95" y="125" width="160" height="52" rx="6" fill="#1b365d"/>
          <text x="175" y="147" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">Father</text>
          <text x="175" y="165" font-size="11" fill="#e2e8f0" text-anchor="middle">(d. 66, MI)</text>

          <line x1="255" y1="148" x2="315" y2="148" stroke="#1b365d" stroke-width="2"/>
          <line x1="255" y1="154" x2="315" y2="154" stroke="#1b365d" stroke-width="2"/>

          <rect x="315" y="125" width="160" height="52" rx="6" fill="#1b365d"/>
          <text x="395" y="147" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">Mother</text>
          <text x="395" y="165" font-size="11" fill="#e2e8f0" text-anchor="middle">(72, HTN)</text>

          <rect x="545" y="125" width="160" height="52" rx="6" fill="#1b365d"/>
          <text x="625" y="147" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">Uncle</text>
          <text x="625" y="165" font-size="11" fill="#e2e8f0" text-anchor="middle">(62, HTN)</text>

          <!-- Connector Gen 2 -> Gen 3 -->
          <line x1="285" y1="154" x2="285" y2="205" stroke="#1b365d" stroke-width="2"/>

          <!-- Gen 3 -->
          <rect x="205" y="205" width="160" height="52" rx="6" fill="#008080"/>
          <text x="285" y="227" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">XXX (Patient)</text>
          <text x="285" y="245" font-size="11" fill="#e6f4f4" text-anchor="middle">(58, MI, HTN)</text>

          <line x1="365" y1="228" x2="425" y2="228" stroke="#1b365d" stroke-width="2"/>
          <line x1="365" y1="234" x2="425" y2="234" stroke="#1b365d" stroke-width="2"/>

          <rect x="425" y="205" width="160" height="52" rx="6" fill="#1b365d"/>
          <text x="505" y="227" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">YYY (Wife)</text>
          <text x="505" y="245" font-size="11" fill="#e2e8f0" text-anchor="middle">(55, HTN)</text>

          <!-- Children -->
          <line x1="395" y1="234" x2="395" y2="268" stroke="#1b365d" stroke-width="2"/>
          <line x1="285" y1="268" x2="505" y2="268" stroke="#1b365d" stroke-width="2"/>
          <line x1="285" y1="268" x2="285" y2="278" stroke="#1b365d" stroke-width="2"/>
          <line x1="505" y1="268" x2="505" y2="278" stroke="#1b365d" stroke-width="2"/>

          <rect x="215" y="278" width="140" height="32" rx="5" fill="#e6f4f4" stroke="#008080"/>
          <text x="285" y="298" font-size="11.5" font-weight="bold" fill="#1b365d" text-anchor="middle">ZZZ (30, Healthy)</text>

          <rect x="435" y="278" width="140" height="32" rx="5" fill="#e6f4f4" stroke="#008080"/>
          <text x="505" y="298" font-size="11.5" font-weight="bold" fill="#1b365d" text-anchor="middle">Daughter (27, Healthy)</text>
        </svg>
        <p style="font-size:0.82rem; color:#475569; margin-top:4px;"><em>Figure 2.1: Three-generation family pedigree block diagram (══ marriage, │ parent-child, d. = died).</em></p>
      </div>

      <h4>Family composition</h4>
      <div style="overflow-x:auto;">
        <table style="width:100%; border-collapse:collapse; font-size:0.9rem; margin:0.75rem 0;">
          <thead>
            <tr style="background:#1b365d; color:#fff;">
              <th style="padding:8px; border:1px solid #cbd5e1;">S. No</th>
              <th style="padding:8px; border:1px solid #cbd5e1;">Name</th>
              <th style="padding:8px; border:1px solid #cbd5e1;">Age/Sex</th>
              <th style="padding:8px; border:1px solid #cbd5e1;">Relation to HOF</th>
              <th style="padding:8px; border:1px solid #cbd5e1;">Education</th>
              <th style="padding:8px; border:1px solid #cbd5e1;">Occupation</th>
              <th style="padding:8px; border:1px solid #cbd5e1;">Income (₹/mo)</th>
              <th style="padding:8px; border:1px solid #cbd5e1;">Health status</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="padding:6px; border:1px solid #cbd5e1;">1</td><td style="padding:6px; border:1px solid #cbd5e1;">XXX</td><td style="padding:6px; border:1px solid #cbd5e1;">58/M</td><td style="padding:6px; border:1px solid #cbd5e1;">Patient</td><td style="padding:6px; border:1px solid #cbd5e1;">Graduate</td><td style="padding:6px; border:1px solid #cbd5e1;">Retired clerk</td><td style="padding:6px; border:1px solid #cbd5e1;">35,000 (pension)</td><td style="padding:6px; border:1px solid #cbd5e1;">MI, HTN</td></tr>
            <tr style="background:#f8fafc;"><td style="padding:6px; border:1px solid #cbd5e1;">2</td><td style="padding:6px; border:1px solid #cbd5e1;">YYY</td><td style="padding:6px; border:1px solid #cbd5e1;">55/F</td><td style="padding:6px; border:1px solid #cbd5e1;">Wife</td><td style="padding:6px; border:1px solid #cbd5e1;">Higher secondary</td><td style="padding:6px; border:1px solid #cbd5e1;">Homemaker</td><td style="padding:6px; border:1px solid #cbd5e1;">—</td><td style="padding:6px; border:1px solid #cbd5e1;">HTN</td></tr>
            <tr><td style="padding:6px; border:1px solid #cbd5e1;">3</td><td style="padding:6px; border:1px solid #cbd5e1;">ZZZ</td><td style="padding:6px; border:1px solid #cbd5e1;">30/M</td><td style="padding:6px; border:1px solid #cbd5e1;">Son</td><td style="padding:6px; border:1px solid #cbd5e1;">B.Tech</td><td style="padding:6px; border:1px solid #cbd5e1;">Software engineer</td><td style="padding:6px; border:1px solid #cbd5e1;">60,000</td><td style="padding:6px; border:1px solid #cbd5e1;">Healthy</td></tr>
            <tr style="background:#f8fafc;"><td style="padding:6px; border:1px solid #cbd5e1;">4</td><td style="padding:6px; border:1px solid #cbd5e1;">Daughter</td><td style="padding:6px; border:1px solid #cbd5e1;">27/F</td><td style="padding:6px; border:1px solid #cbd5e1;">Daughter</td><td style="padding:6px; border:1px solid #cbd5e1;">B.Sc.</td><td style="padding:6px; border:1px solid #cbd5e1;">Teacher</td><td style="padding:6px; border:1px solid #cbd5e1;">25,000</td><td style="padding:6px; border:1px solid #cbd5e1;">Healthy</td></tr>
          </tbody>
        </table>
      </div>

      <h4>Personal history</h4>
      <ol>
        <li><strong>Sleep pattern:</strong> Before the illness: slept six to seven hours a night. After the onset: sleep disturbed by chest discomfort; about four hours a night.</li>
        <li><strong>Diet pattern:</strong> Before the illness: non-vegetarian diet high in fried food, pickles and salt. After the onset: low-salt, low-fat diet with plenty of vegetables, as advised.</li>
        <li><strong>Allergies:</strong> No known drug or food allergy.</li>
        <li><strong>Exercise pattern:</strong> Before the illness: walked for 20 minutes a day. After the onset: reduced to bed rest and limited sitting.</li>
        <li><strong>Relationships:</strong> Good relationships with family and friends; anxious about his illness.</li>
        <li><strong>Habits:</strong> Before the illness: smoked 10 cigarettes a day for 30 years; drank alcohol socially. After the onset: advised to stop smoking and drinking; has not smoked since admission.</li>
      </ol>

      <h4>Socio-economic history</h4>
      <ol>
        <li>XXX lives with his wife YYY, son ZZZ and daughter.</li>
        <li>His pension is ₹35,000 a month; his son earns ₹60,000 a month as a software engineer.</li>
        <li>The family owns their home, which has electricity, running water, drainage and a toilet.</li>
        <li>The family lives in a middle-class area, with a hospital, clinic and pharmacy within 2 km.</li>
      </ol>

      <h3>3. Physical Examination</h3>
      <h4>General appearance</h4>
      <ol>
        <li>Consciousness: Conscious; oriented to time, place and person</li>
        <li>Distress: Mild, due to chest pain</li>
        <li>Build: Medium</li>
        <li>Posture and gait: Lying in semi-Fowler’s position</li>
        <li>Body movement: Limited</li>
        <li>Hygiene: Maintained with help</li>
        <li>Mood and affect: Anxious</li>
        <li>Facial expression: Anxious and pale</li>
        <li>Speech: Normal</li>
      </ol>

      <h4>Vital signs</h4>
      <ol>
        <li>Temperature: 98.4 °F</li>
        <li>Pulse: 102 beats per minute, regular</li>
        <li>Respiration: 22 breaths per minute</li>
        <li>Blood pressure: 170/100 mmHg</li>
        <li>SpO₂: 94% on room air; 97% on 2 L/min oxygen by nasal cannula</li>
        <li>Pain: 8/10 on admission; 3/10 after treatment</li>
      </ol>

      <h4>Anthropometric measurements</h4>
      <ol>
        <li>Height: 168 cm</li>
        <li>Weight: 74 kg</li>
        <li>BMI: 26.2 kg/m² (overweight)</li>
        <li>Waist circumference: 98 cm</li>
      </ol>

      <h4>Skin &amp; Nails</h4>
      <ol>
        <li>Colour: Fair, pale | Moisture: Clammy | Temperature: Cool extremities | Texture: Smooth | Turgor: Normal</li>
        <li>Oedema: Mild pedal oedema in both ankles</li>
        <li>Nails: Pale beds; capillary refill 3 seconds</li>
      </ol>

      <h4>Head, Eyes, Ears, Nose, Mouth &amp; Neck</h4>
      <ol>
        <li><strong>Head &amp; scalp:</strong> Normal shape/size, clean scalp, grey hair, normal face.</li>
        <li><strong>Eyes:</strong> Normal eyebrows/lids/lashes; white sclera; pale conjunctiva; PERRL; full movements/fields; normal vision with spectacles.</li>
        <li><strong>Ears:</strong> Normal pinnae, clean canal, intact tympanic membrane, normal hearing on whisper and Rinne tests.</li>
        <li><strong>Nose:</strong> Normal shape, central septum, pink mucosa, patent, non-tender sinuses.</li>
        <li><strong>Mouth &amp; pharynx:</strong> Dry, slightly cyanosed lips; several missing molars; pink gums; normal tongue, mucosa and tonsils.</li>
        <li><strong>Neck:</strong> Thyroid not enlarged, central trachea, full ROM, raised JVP (5 cm above sternal angle).</li>
      </ol>

      <h4>Chest, Lungs, Heart, Abdomen, Extremities &amp; CNS</h4>
      <ol>
        <li><strong>Chest:</strong> Symmetrical; shallow breathing with mild use of accessory muscles.</li>
        <li><strong>Lungs:</strong> Fine crepitations at both bases; no wheeze.</li>
        <li><strong>Heart:</strong> S1 and S2 normal; S4 present; no murmur; pulse 102/min regular; apex beat 5th ICS, midclavicular line.</li>
        <li><strong>Abdomen:</strong> Flat, soft; normal bowel sounds; no tenderness or organomegaly.</li>
        <li><strong>Genitalia / Anus &amp; rectum / Back:</strong> Normal; full spinal ROM.</li>
        <li><strong>Extremities:</strong> Symmetrical; normal tone, strength and ROM in all limbs.</li>
        <li><strong>CNS:</strong> GCS 15/15; cranial nerves intact; normal power and reflexes.</li>
      </ol>

      <div style="background:#f0f4f8; border-left:4px solid #008080; padding:0.9rem 1rem; margin:1rem 0;">
        <strong>Impression of physical examination:</strong> XXX is conscious, oriented and anxious. He has signs of acute left-sided heart failure: raised JVP, basal crepitations, S4 gallop, and clammy, cool extremities. Hypertensive at 170/100 mmHg with mild hypoxaemia (SpO₂ 94% on room air, improved on oxygen). Pain reduced from 8/10 to 3/10. Overweight (BMI 26.2 kg/m²).
      </div>

      <h3>4. Systemic Examination: Cardiovascular System</h3>
      <ol>
        <li><strong>Inspection:</strong> No scars or visible pulsations on the chest. Raised JVP, 5 cm above the sternal angle.</li>
        <li><strong>Palpation:</strong> Apex beat displaced to the fifth intercostal space, midclavicular line. No thrill. Peripheral pulses palpable but weak in both feet.</li>
        <li><strong>Percussion:</strong> Cardiac dullness within normal limits.</li>
        <li><strong>Auscultation:</strong> S1 and S2 normal. S4 gallop present. No murmur.</li>
      </ol>
      <div style="background:#f0f4f8; border-left:4px solid #1b365d; padding:0.9rem 1rem; margin:1rem 0;">
        <strong>Impression:</strong> Findings are consistent with acute left ventricular failure with pulmonary congestion. Raised JVP and S4 gallop indicate reduced ventricular compliance. Displaced apex beat suggests left ventricular enlargement or dysfunction after anterior wall infarction. No murmur, so valvular disease is unlikely.
      </div>

      <h3>5. Investigations</h3>
      <div style="overflow-x:auto;">
        <table style="width:100%; border-collapse:collapse; font-size:0.88rem; margin:0.75rem 0;">
          <thead>
            <tr style="background:#1b365d; color:#fff;">
              <th style="padding:7px; border:1px solid #cbd5e1;">Investigation</th>
              <th style="padding:7px; border:1px solid #cbd5e1;">Patient value</th>
              <th style="padding:7px; border:1px solid #cbd5e1;">Normal value</th>
              <th style="padding:7px; border:1px solid #cbd5e1;">Remarks</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="padding:6px; border:1px solid #cbd5e1;">Troponin I</td><td style="padding:6px; border:1px solid #cbd5e1;">4.8 ng/ml</td><td style="padding:6px; border:1px solid #cbd5e1;">&lt;0.04 ng/ml</td><td style="padding:6px; border:1px solid #cbd5e1;">High (confirms myocardial injury)</td></tr>
            <tr style="background:#f8fafc;"><td style="padding:6px; border:1px solid #cbd5e1;">CK-MB</td><td style="padding:6px; border:1px solid #cbd5e1;">58 U/L</td><td style="padding:6px; border:1px solid #cbd5e1;">&lt;25 U/L</td><td style="padding:6px; border:1px solid #cbd5e1;">High</td></tr>
            <tr><td style="padding:6px; border:1px solid #cbd5e1;">12-lead ECG</td><td style="padding:6px; border:1px solid #cbd5e1;">ST elevation V1–V4</td><td style="padding:6px; border:1px solid #cbd5e1;">Normal sinus rhythm</td><td style="padding:6px; border:1px solid #cbd5e1;">Anterior STEMI</td></tr>
            <tr style="background:#f8fafc;"><td style="padding:6px; border:1px solid #cbd5e1;">Echocardiogram</td><td style="padding:6px; border:1px solid #cbd5e1;">EF 40%; anterior wall hypokinesia</td><td style="padding:6px; border:1px solid #cbd5e1;">EF 55–70%</td><td style="padding:6px; border:1px solid #cbd5e1;">Reduced LV function</td></tr>
            <tr><td style="padding:6px; border:1px solid #cbd5e1;">Haemoglobin</td><td style="padding:6px; border:1px solid #cbd5e1;">13.8 g/dl</td><td style="padding:6px; border:1px solid #cbd5e1;">13–17 g/dl</td><td style="padding:6px; border:1px solid #cbd5e1;">Normal</td></tr>
            <tr style="background:#f8fafc;"><td style="padding:6px; border:1px solid #cbd5e1;">Total WBC count</td><td style="padding:6px; border:1px solid #cbd5e1;">11,800/µL</td><td style="padding:6px; border:1px solid #cbd5e1;">4,500–11,000/µL</td><td style="padding:6px; border:1px solid #cbd5e1;">Slightly high</td></tr>
            <tr><td style="padding:6px; border:1px solid #cbd5e1;">Platelet count</td><td style="padding:6px; border:1px solid #cbd5e1;">2.1 lakh/µL</td><td style="padding:6px; border:1px solid #cbd5e1;">1.5–4.5 lakh/µL</td><td style="padding:6px; border:1px solid #cbd5e1;">Normal</td></tr>
            <tr style="background:#f8fafc;"><td style="padding:6px; border:1px solid #cbd5e1;">Blood urea</td><td style="padding:6px; border:1px solid #cbd5e1;">42 mg/dl</td><td style="padding:6px; border:1px solid #cbd5e1;">15–40 mg/dl</td><td style="padding:6px; border:1px solid #cbd5e1;">High</td></tr>
            <tr><td style="padding:6px; border:1px solid #cbd5e1;">Serum creatinine</td><td style="padding:6px; border:1px solid #cbd5e1;">1.3 mg/dl</td><td style="padding:6px; border:1px solid #cbd5e1;">0.7–1.3 mg/dl</td><td style="padding:6px; border:1px solid #cbd5e1;">Upper normal</td></tr>
            <tr style="background:#f8fafc;"><td style="padding:6px; border:1px solid #cbd5e1;">Sodium / Potassium</td><td style="padding:6px; border:1px solid #cbd5e1;">137 / 4.4 mEq/L</td><td style="padding:6px; border:1px solid #cbd5e1;">135–145 / 3.5–5.0 mEq/L</td><td style="padding:6px; border:1px solid #cbd5e1;">Normal</td></tr>
            <tr><td style="padding:6px; border:1px solid #cbd5e1;">Random blood sugar</td><td style="padding:6px; border:1px solid #cbd5e1;">162 mg/dl</td><td style="padding:6px; border:1px solid #cbd5e1;">70–140 mg/dl</td><td style="padding:6px; border:1px solid #cbd5e1;">High</td></tr>
            <tr style="background:#f8fafc;"><td style="padding:6px; border:1px solid #cbd5e1;">HbA1c</td><td style="padding:6px; border:1px solid #cbd5e1;">6.1%</td><td style="padding:6px; border:1px solid #cbd5e1;">&lt;5.7%</td><td style="padding:6px; border:1px solid #cbd5e1;">Prediabetic range</td></tr>
            <tr><td style="padding:6px; border:1px solid #cbd5e1;">Total cholesterol</td><td style="padding:6px; border:1px solid #cbd5e1;">262 mg/dl</td><td style="padding:6px; border:1px solid #cbd5e1;">&lt;200 mg/dl</td><td style="padding:6px; border:1px solid #cbd5e1;">High</td></tr>
            <tr style="background:#f8fafc;"><td style="padding:6px; border:1px solid #cbd5e1;">LDL / HDL cholesterol</td><td style="padding:6px; border:1px solid #cbd5e1;">178 / 36 mg/dl</td><td style="padding:6px; border:1px solid #cbd5e1;">&lt;100 / &gt;40 mg/dl</td><td style="padding:6px; border:1px solid #cbd5e1;">High LDL / Low HDL</td></tr>
            <tr><td style="padding:6px; border:1px solid #cbd5e1;">Triglycerides</td><td style="padding:6px; border:1px solid #cbd5e1;">210 mg/dl</td><td style="padding:6px; border:1px solid #cbd5e1;">&lt;150 mg/dl</td><td style="padding:6px; border:1px solid #cbd5e1;">High</td></tr>
            <tr style="background:#f8fafc;"><td style="padding:6px; border:1px solid #cbd5e1;">PT / INR</td><td style="padding:6px; border:1px solid #cbd5e1;">13.2 sec / 1.1</td><td style="padding:6px; border:1px solid #cbd5e1;">11–13.5 sec / 0.8–1.2</td><td style="padding:6px; border:1px solid #cbd5e1;">Normal</td></tr>
            <tr><td style="padding:6px; border:1px solid #cbd5e1;">aPTT</td><td style="padding:6px; border:1px solid #cbd5e1;">30 sec</td><td style="padding:6px; border:1px solid #cbd5e1;">25–35 sec</td><td style="padding:6px; border:1px solid #cbd5e1;">Normal</td></tr>
            <tr style="background:#f8fafc;"><td style="padding:6px; border:1px solid #cbd5e1;">Chest X-ray</td><td style="padding:6px; border:1px solid #cbd5e1;">Mild cardiomegaly; basal congestion</td><td style="padding:6px; border:1px solid #cbd5e1;">Normal</td><td style="padding:6px; border:1px solid #cbd5e1;">Pulmonary congestion</td></tr>
            <tr><td style="padding:6px; border:1px solid #cbd5e1;">Urine routine</td><td style="padding:6px; border:1px solid #cbd5e1;">No protein; no sugar</td><td style="padding:6px; border:1px solid #cbd5e1;">Normal</td><td style="padding:6px; border:1px solid #cbd5e1;">Normal</td></tr>
            <tr style="background:#f8fafc;"><td style="padding:6px; border:1px solid #cbd5e1;">Coronary angiography</td><td style="padding:6px; border:1px solid #cbd5e1;">90% LAD stenosis; PCI with stent</td><td style="padding:6px; border:1px solid #cbd5e1;">—</td><td style="padding:6px; border:1px solid #cbd5e1;">Confirms CAD</td></tr>
          </tbody>
        </table>
      </div>

      <h3>6. Medications and Drug Profile</h3>
      <div style="overflow-x:auto;">
        <table style="width:100%; border-collapse:collapse; font-size:0.84rem; margin:0.75rem 0;">
          <thead>
            <tr style="background:#1b365d; color:#fff;">
              <th style="padding:7px; border:1px solid #cbd5e1;">Drug, dose, route, freq</th>
              <th style="padding:7px; border:1px solid #cbd5e1;">Action</th>
              <th style="padding:7px; border:1px solid #cbd5e1;">Indication</th>
              <th style="padding:7px; border:1px solid #cbd5e1;">Contra-indication</th>
              <th style="padding:7px; border:1px solid #cbd5e1;">Side effect</th>
              <th style="padding:7px; border:1px solid #cbd5e1;">Nurse’s role</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="padding:6px; border:1px solid #cbd5e1;">Tab. Aspirin 75 mg, PO, OD</td><td style="padding:6px; border:1px solid #cbd5e1;">Antiplatelet; inhibits thromboxane A₂</td><td style="padding:6px; border:1px solid #cbd5e1;">Prevents clot after MI &amp; stent</td><td style="padding:6px; border:1px solid #cbd5e1;">Active bleeding; peptic ulcer; asthma</td><td style="padding:6px; border:1px solid #cbd5e1;">Gastric irritation; bleeding; tinnitus</td><td style="padding:6px; border:1px solid #cbd5e1;">Give after food; check bleeding &amp; black stools</td></tr>
            <tr style="background:#f8fafc;"><td style="padding:6px; border:1px solid #cbd5e1;">Tab. Clopidogrel 75 mg, PO, OD</td><td style="padding:6px; border:1px solid #cbd5e1;">P2Y12 antiplatelet</td><td style="padding:6px; border:1px solid #cbd5e1;">Prevents stent thrombosis</td><td style="padding:6px; border:1px solid #cbd5e1;">Active bleeding; severe liver disease</td><td style="padding:6px; border:1px solid #cbd5e1;">Bleeding; bruising; rash</td><td style="padding:6px; border:1px solid #cbd5e1;">Check bleeding; do not stop without advice</td></tr>
            <tr><td style="padding:6px; border:1px solid #cbd5e1;">Tab. Atorvastatin 40 mg, PO, HS</td><td style="padding:6px; border:1px solid #cbd5e1;">HMG-CoA reductase inhibitor</td><td style="padding:6px; border:1px solid #cbd5e1;">Dyslipidaemia; secondary prevention</td><td style="padding:6px; border:1px solid #cbd5e1;">Active liver disease; pregnancy</td><td style="padding:6px; border:1px solid #cbd5e1;">Myalgia; raised LFTs; rhabdomyolysis</td><td style="padding:6px; border:1px solid #cbd5e1;">Ask about muscle pain; give at night</td></tr>
            <tr style="background:#f8fafc;"><td style="padding:6px; border:1px solid #cbd5e1;">Tab. Metoprolol 25 mg, PO, BD</td><td style="padding:6px; border:1px solid #cbd5e1;">Beta-1 blocker; lowers HR &amp; BP</td><td style="padding:6px; border:1px solid #cbd5e1;">Post-MI; HTN; lowers O₂ demand</td><td style="padding:6px; border:1px solid #cbd5e1;">Asthma; bradycardia; heart block</td><td style="padding:6px; border:1px solid #cbd5e1;">Bradycardia; hypotension; fatigue</td><td style="padding:6px; border:1px solid #cbd5e1;">Hold if pulse &lt;60/min or SBP &lt;100 mmHg</td></tr>
            <tr><td style="padding:6px; border:1px solid #cbd5e1;">Tab. Ramipril 2.5 mg, PO, OD</td><td style="padding:6px; border:1px solid #cbd5e1;">ACE inhibitor; relaxes vessels</td><td style="padding:6px; border:1px solid #cbd5e1;">HTN; LV dysfunction post-MI</td><td style="padding:6px; border:1px solid #cbd5e1;">Angioedema; pregnancy; bilat. RAS</td><td style="padding:6px; border:1px solid #cbd5e1;">Dry cough; hypotension; hyperkalaemia</td><td style="padding:6px; border:1px solid #cbd5e1;">Check BP &amp; K⁺; report persistent cough</td></tr>
            <tr style="background:#f8fafc;"><td style="padding:6px; border:1px solid #cbd5e1;">Inj. Enoxaparin 40 mg, SC, BD</td><td style="padding:6px; border:1px solid #cbd5e1;">LMWH anticoagulant</td><td style="padding:6px; border:1px solid #cbd5e1;">Prevents clot extension after MI</td><td style="padding:6px; border:1px solid #cbd5e1;">Active bleeding; platelets &lt;50,000</td><td style="padding:6px; border:1px solid #cbd5e1;">Bleeding; bruising; HIT</td><td style="padding:6px; border:1px solid #cbd5e1;">Rotate SC sites; monitor platelets</td></tr>
            <tr><td style="padding:6px; border:1px solid #cbd5e1;">Tab. Nitroglycerin 0.5 mg, SL, SOS</td><td style="padding:6px; border:1px solid #cbd5e1;">Vasodilator</td><td style="padding:6px; border:1px solid #cbd5e1;">Acute chest pain</td><td style="padding:6px; border:1px solid #cbd5e1;">SBP &lt;90 mmHg; PDE-5 inhibitor use</td><td style="padding:6px; border:1px solid #cbd5e1;">Headache; hypotension; dizziness</td><td style="padding:6px; border:1px solid #cbd5e1;">1 tab q5min (max 3); call doctor if persists</td></tr>
          </tbody>
        </table>
      </div>

      <h3>7. Anatomy and Physiology of the Heart</h3>
      <div style="text-align:center; margin:1.25rem 0;">
        <svg viewBox="0 0 640 310" width="100%" style="max-width:600px; background:#fff; border:1px solid #cbd5e1; border-radius:8px;">
          <!-- Simplified Heart Silhouette -->
          <path d="M220,75 C200,25 275,25 280,75 C295,60 335,70 335,105 C355,135 340,225 255,270 C175,225 145,140 175,100 C180,82 200,72 220,75 Z" fill="#fef2f2" stroke="#b91c1c" stroke-width="3"/>
          <!-- Aorta -->
          <path d="M245,72 C245,35 305,35 305,72" fill="none" stroke="#dc2626" stroke-width="14" stroke-linecap="round"/>
          <!-- LAD Artery -->
          <path d="M265,115 C255,155 245,195 250,240" fill="none" stroke="#991b1b" stroke-width="5" stroke-linecap="round"/>
          <!-- Stent target circle -->
          <circle cx="255" cy="170" r="18" fill="none" stroke="#008080" stroke-width="3" stroke-dasharray="4,2"/>
          <line x1="273" y1="170" x2="395" y2="155" stroke="#008080" stroke-width="2"/>
          <!-- Zoomed Artery + Stent Inset -->
          <circle cx="485" cy="155" r="85" fill="#f8fafc" stroke="#1b365d" stroke-width="3"/>
          <rect x="420" y="130" width="130" height="50" rx="8" fill="#fecaca" stroke="#991b1b" stroke-width="2"/>
          <rect x="445" y="136" width="80" height="38" fill="none" stroke="#0f766e" stroke-width="3" stroke-dasharray="6,4"/>
          <text x="485" y="112" font-size="12" font-weight="bold" fill="#1b365d" text-anchor="middle">LAD Stent (PCI)</text>
          <text x="485" y="210" font-size="11" fill="#475569" text-anchor="middle">Drug-eluting stent restores flow</text>
          <!-- Labels -->
          <text x="150" y="45" font-size="12" font-weight="bold" fill="#1b365d">Aorta</text>
          <line x1="185" y1="41" x2="240" y2="48" stroke="#1b365d" stroke-width="1.5"/>
          <text x="72" y="172" font-size="12" font-weight="bold" fill="#1b365d">Anterior Wall</text>
          <line x1="150" y1="168" x2="205" y2="178" stroke="#1b365d" stroke-width="1.5"/>
          <text x="80" y="245" font-size="12" font-weight="bold" fill="#1b365d">LAD Artery</text>
          <line x1="150" y1="241" x2="245" y2="215" stroke="#1b365d" stroke-width="1.5"/>
        </svg>
        <p style="font-size:0.82rem; color:#475569; margin-top:4px;"><em>Figure 7.1: Heart anatomy highlighting the Aorta, LAD artery, Anterior Wall, and zoomed PCI drug-eluting stent inset.</em></p>
      </div>
      <ol>
        <li><strong>Position and structure:</strong> The heart lies in the mediastinum behind the sternum, two-thirds to the left of midline. Size of a closed fist; four chambers (two atria, two ventricles).</li>
        <li><strong>Valves:</strong> AV valves: tricuspid (right) and mitral (left). Semilunar valves: pulmonary (right) and aortic (left).</li>
        <li><strong>Coronary circulation:</strong> Left coronary artery divides into LAD and circumflex. Right coronary supplies right atrium/ventricle and inferior wall. LAD supplies anterior wall and septum (XXX’s infarct territory).</li>
        <li><strong>Conduction system:</strong> SA node (60–100 bpm) → AV node → Bundle of His → Purkinje fibres.</li>
        <li><strong>Functions:</strong> Cardiac output = stroke volume × heart rate (normal 4–8 L/min).</li>
      </ol>

      <h3>8. Disease Condition: Acute Myocardial Infarction</h3>
      <p>Acute myocardial infarction is death of heart muscle caused by prolonged ischaemia, usually from complete blockage of a coronary artery. Troponin I and CK-MB rise after myocardial injury.</p>
      <h4>Pathophysiology (Flowchart Diagram)</h4>
      <div style="text-align:center; margin:1.25rem 0;">
        <svg viewBox="0 0 420 515" width="100%" style="max-width:400px; background:#fff; border:1px solid #cbd5e1; border-radius:8px;">
          <defs>
            <marker id="arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#1b365d"/>
            </marker>
          </defs>
          <g font-family="system-ui, sans-serif" font-size="12" font-weight="600" text-anchor="middle" fill="#1b365d">
            <rect x="35" y="15" width="350" height="36" rx="6" fill="#e6f4f4" stroke="#1b365d" stroke-width="1.5"/>
            <text x="210" y="38">1. Atherosclerotic Plaque in Coronary Artery</text>
            <line x1="210" y1="51" x2="210" y2="67" stroke="#1b365d" stroke-width="2" marker-end="url(#arrow)"/>

            <rect x="35" y="70" width="350" height="36" rx="6" fill="#e6f4f4" stroke="#1b365d" stroke-width="1.5"/>
            <text x="210" y="93">2. Plaque Rupture &amp; Thrombus Formation</text>
            <line x1="210" y1="106" x2="210" y2="122" stroke="#1b365d" stroke-width="2" marker-end="url(#arrow)"/>

            <rect x="35" y="125" width="350" height="36" rx="6" fill="#e6f4f4" stroke="#1b365d" stroke-width="1.5"/>
            <text x="210" y="148">3. Coronary Artery Occluded</text>
            <line x1="210" y1="161" x2="210" y2="177" stroke="#1b365d" stroke-width="2" marker-end="url(#arrow)"/>

            <rect x="35" y="180" width="350" height="36" rx="6" fill="#e6f4f4" stroke="#1b365d" stroke-width="1.5"/>
            <text x="210" y="203">4. Myocardial Ischaemia (No Oxygen)</text>
            <line x1="210" y1="216" x2="210" y2="232" stroke="#1b365d" stroke-width="2" marker-end="url(#arrow)"/>

            <rect x="35" y="235" width="350" height="36" rx="6" fill="#e6f4f4" stroke="#1b365d" stroke-width="1.5"/>
            <text x="210" y="258">5. Myocardial Cell Death (Necrosis)</text>
            <line x1="210" y1="271" x2="210" y2="287" stroke="#1b365d" stroke-width="2" marker-end="url(#arrow)"/>

            <rect x="35" y="290" width="350" height="36" rx="6" fill="#e6f4f4" stroke="#1b365d" stroke-width="1.5"/>
            <text x="210" y="313">6. Decreased Contractility</text>
            <line x1="210" y1="326" x2="210" y2="342" stroke="#1b365d" stroke-width="2" marker-end="url(#arrow)"/>

            <rect x="35" y="345" width="350" height="36" rx="6" fill="#e6f4f4" stroke="#1b365d" stroke-width="1.5"/>
            <text x="210" y="368">7. Reduced Stroke Volume &amp; High LVEDP</text>
            <line x1="210" y1="381" x2="210" y2="397" stroke="#1b365d" stroke-width="2" marker-end="url(#arrow)"/>

            <rect x="35" y="400" width="350" height="36" rx="6" fill="#e6f4f4" stroke="#1b365d" stroke-width="1.5"/>
            <text x="210" y="423">8. Pulmonary &amp; Systemic Congestion</text>
            <line x1="210" y1="436" x2="210" y2="452" stroke="#1b365d" stroke-width="2" marker-end="url(#arrow)"/>

            <rect x="35" y="455" width="350" height="38" rx="6" fill="#b91c1c" stroke="#7f1d1d" stroke-width="1.5"/>
            <text x="210" y="479" fill="#ffffff">9. Acute Left Ventricular Heart Failure</text>
          </g>
        </svg>
        <p style="font-size:0.82rem; color:#475569; margin-top:4px;"><em>Figure 8.1: Pathophysiology of Acute Myocardial Infarction leading to Acute Left Ventricular Heart Failure.</em></p>
      </div>

      <h3>9. Needs and Problems</h3>
      <ol>
        <li>Chest pain — Physiological need (oxygenation and comfort)</li>
        <li>Impaired gas exchange — Physiological need</li>
        <li>Activity intolerance — Physiological need</li>
        <li>Risk for fluid volume imbalance — Physiological need</li>
        <li>Anxiety — Safety and psychological need</li>
        <li>Knowledge deficit about medicines and lifestyle — Educational need</li>
        <li>Ineffective health management — Educational and safety need</li>
      </ol>

      <h3>10. Nursing Diagnoses</h3>
      <h4>A. Actual diagnoses</h4>
      <ol>
        <li>Acute pain related to myocardial ischaemia, as evidenced by central chest pain of 8/10 radiating to the left arm and jaw.</li>
        <li>Decreased cardiac output related to reduced myocardial contractility after anterior MI, as evidenced by EF 40%, S4 gallop, raised JVP and pulse of 102/min.</li>
        <li>Impaired gas exchange related to pulmonary congestion, as evidenced by SpO₂ 94% on room air, basal crepitations and shallow breathing.</li>
        <li>Activity intolerance related to imbalance between myocardial oxygen supply and demand, as evidenced by breathlessness on minimal movement.</li>
        <li>Anxiety related to a life-threatening illness and hospitalisation, as evidenced by an anxious expression and repeated questions about his condition.</li>
        <li>Deficient knowledge about hypertension and medicines, as evidenced by stopping his medicines five years ago without advice.</li>
        <li>Ineffective health management related to long-term discontinuation of antihypertensive therapy, as evidenced by BP of 170/100 mmHg.</li>
        <li>Constipation related to bed rest and reduced activity, as evidenced by no bowel movement for two days.</li>
      </ol>
      <h4>B. Potential diagnoses</h4>
      <ol>
        <li>Risk for cardiogenic shock related to extensive anterior wall damage.</li>
        <li>Risk for arrhythmias related to myocardial ischaemia and electrolyte imbalance.</li>
        <li>Risk for bleeding related to antiplatelet and anticoagulant therapy.</li>
        <li>Risk for impaired skin integrity related to prolonged bed rest.</li>
        <li>Risk for stent thrombosis related to inconsistent use of antiplatelet drugs.</li>
      </ol>

      <h3>11. Nursing Care Plans</h3>
      <ol>
        <li><strong>Care plan 1 — Acute pain:</strong> Pain 8/10 radiating to left arm &amp; jaw. <em>Goal:</em> Pain ≤3/10 within 1 hour. <em>Interventions:</em> Assess pain 0–10 q1h; give SL nitroglycerin as ordered; semi-Fowler’s position; give analgesia; monitor ECG; teach slow breathing. <em>Evaluation:</em> Pain reduced to 3/10.</li>
        <li><strong>Care plan 2 — Decreased cardiac output:</strong> BP 170/100, raised JVP, S4, crepitations, pulse 102/min. <em>Goal:</em> Maintain CO; control BP. <em>Interventions:</em> Monitor vitals q15m×1h then hourly; give metoprolol &amp; ramipril; monitor urine output hourly (40 ml/hr); daily weight/JVP/creps; auscultate heart sounds each shift; maintain bed rest. <em>Evaluation:</em> Stable; BP 140/90 mmHg.</li>
        <li><strong>Care plan 3 — Impaired gas exchange:</strong> SpO₂ 94% room air, basal crepitations, RR 22. <em>Goal:</em> SpO₂ ≥95%; improved breath sounds. <em>Interventions:</em> Monitor SpO₂/RR hourly; O₂ 2 L/min nasal cannula; upright position; auscultate lungs q4h; deep breathing q2h; ABG if SpO₂ &lt;92%. <em>Evaluation:</em> SpO₂ 97% on O₂; RR 18/min.</li>
        <li><strong>Care plan 4 — Activity intolerance:</strong> Breathless on minimal movement. <em>Goal:</em> Tolerate gradual activity pain-free. <em>Interventions:</em> Plan rest periods; assist with bed bath; supervised early mobilisation (sat out Day 2); monitor HR/BP pre &amp; post; stop if chest pain/dizziness; gradually increase distance. <em>Evaluation:</em> Walks 10 m with help; HR rise &lt;20/min.</li>
        <li><strong>Care plan 5 — Anxiety:</strong> Anxious expression; repeated questions. <em>Goal:</em> Reduced anxiety &amp; understands care. <em>Interventions:</em> Explain every procedure; calm simple language; allow family visits; assess anxiety each shift; encourage voicing concerns; refer to counsellor if needed. <em>Evaluation:</em> Anxiety settled.</li>
        <li><strong>Care plan 6 — Deficient knowledge:</strong> Stopped antihypertensives 5 years ago. <em>Goal:</em> Explain why meds are needed &amp; name 2 warning signs. <em>Interventions:</em> Assess knowledge; teach HTN/meds/risks; teach-back with patient &amp; wife; written med schedule; explain side effects; book cardiologist follow-up. <em>Evaluation:</em> Correct teach-back answers; follow-up booked.</li>
      </ol>

      <h3>12. Intake and Output Chart (11 December 2025, Day 1)</h3>
      <p><strong>Total Intake:</strong> 1,500 ml (Water 550 ml, Skimmed milk 150 ml, Vegetable soup 300 ml, Green tea 150 ml, IV 5% Dextrose KVO 300 ml).</p>
      <p><strong>Total Output:</strong> 1,200 ml urine | Nil vomiting | Nil drainage | 1 formed stool (8:00 PM).</p>
      <p><strong>Balance:</strong> +300 ml. Oral fluid intake is within the 1.5 L limit; output is adequate.</p>

      <h3>13. Diet Plan: 24-Hour Recall (11 December 2025)</h3>
      <p><strong>Diet order:</strong> Low-salt, low-fat, low-cholesterol diet with a fluid limit of 1.5 L/day.</p>
      <ol>
        <li><strong>7:00 AM:</strong> Oats porridge with skimmed milk (200 ml) — 30g CHO, 8g protein, 3g fat (170 kcal)</li>
        <li><strong>10:00 AM:</strong> Orange juice, no added sugar (150 ml) — 15g CHO, 1g protein, 0g fat (60 kcal)</li>
        <li><strong>1:00 PM:</strong> Rice 150g, dal, low-oil sabzi, curd (1 plate) — 76g CHO, 19g protein, 9g fat (435 kcal)</li>
        <li><strong>4:30 PM:</strong> Green tea with roasted chana (30g) — 14g CHO, 7g protein, 2g fat (100 kcal)</li>
        <li><strong>7:30 PM:</strong> Vegetable soup (200 ml) &amp; 1 phulka — 22g CHO, 4g protein, 2g fat (130 kcal)</li>
        <li><strong>9:30 PM:</strong> Warm skimmed milk (200 ml) — 10g CHO, 7g protein, 0g fat (70 kcal)</li>
      </ol>
      <p><strong>Total:</strong> 167g CHO | 46g protein | 16g fat | 965 kcal (below 1,600 kcal target; dietitian informed).</p>

      <h3>14. Health Education (Five Topics)</h3>
      <ol>
        <li><strong>Medication adherence and follow-up:</strong> Take aspirin, clopidogrel, atorvastatin, metoprolol and ramipril daily. Never stop without advice. Avoid NSAIDs like ibuprofen. Report bleeding, black stools, bruising, dizziness or dry cough (ramipril). Attend all follow-ups.</li>
        <li><strong>Heart-healthy diet:</strong> Limit salt to &lt;5 g/day; avoid pickles, papad, chips, fried foods, butter and ghee. Eat vegetables, fruit, whole grains, pulses and skimmed milk. Follow the 1.5 L fluid limit and monitor blood sugar/HbA1c.</li>
        <li><strong>Activity, rest and cardiac rehabilitation:</strong> Rest 24–48 hrs then increase walking gradually. Stop if chest pain, breathlessness or dizziness occurs. Avoid heavy lifting for 6 weeks. Join cardiac rehabilitation.</li>
        <li><strong>Blood pressure, weight and self-monitoring:</strong> Check BP daily (target usually &lt;130/80 mmHg). Weigh every morning; report &gt;2 kg gain in 3 days. Aim for BMI &lt;25 kg/m² and 7–8 hrs sleep.</li>
        <li><strong>Smoking &amp; alcohol cessation and emergency warning signs:</strong> Stop smoking completely and avoid passive smoke. Limit/avoid alcohol. Call <strong>108 or 112</strong> immediately if chest pain lasts &gt;5 min or is unrelieved by 1 nitroglycerin tablet, or for sweating, breathlessness, fainting, leg swelling or palpitations.</li>
      </ol>

      <h3>15. Recording and Reporting (11 December 2025)</h3>
      <ol>
        <li><strong>7:35–8:00 AM:</strong> Occupied bed making; unit cleaned; semi-Fowler’s position.</li>
        <li><strong>8:00–8:30 AM:</strong> Vitals: T 98.4 °F, P 102/min, RR 22/min, BP 170/100 mmHg, SpO₂ 94% RA.</li>
        <li><strong>8:30–9:00 AM:</strong> Oxygen started 2 L/min nasal cannula; SpO₂ 97%.</li>
        <li><strong>9:00–9:30 AM:</strong> Aspirin 75 mg, clopidogrel 75 mg, ramipril 2.5 mg, metoprolol 25 mg, enoxaparin 40 mg SC given.</li>
        <li><strong>9:30–10:00 AM:</strong> Doctor’s round; repeat troponin at 6 hrs &amp; echo ordered.</li>
        <li><strong>10:00–10:15 AM:</strong> Blood samples sent (troponin, lipid profile, renal function).</li>
        <li><strong>10:15–10:30 AM:</strong> Pain 8/10 → SL nitroglycerin → reassessed 5/10.</li>
        <li><strong>10:30–11:00 AM:</strong> Continuous ECG (no arrhythmia); urine output 40 ml/hr.</li>
        <li><strong>11:00–11:30 AM:</strong> Passive ROM all limbs; sat out of bed 10 min with support.</li>
        <li><strong>11:35 AM–12:00 PM:</strong> Health education to patient &amp; wife using flash cards and teach-back.</li>
        <li><strong>12:00–4:00 PM:</strong> Bed bath, oral hygiene, pressure-point care; reported to charge nurse.</li>
      </ol>

      <h3>16. Conclusion</h3>
      <p style="text-align:justify;">I cared for XXX for five days in the CCU. His chest pain reduced from 8/10 to 3/10. His oxygen saturation improved from 94% on room air to 97% on oxygen. His blood pressure came down from 170/100 mmHg to about 140/90 mmHg. He received primary PCI and is now on a secure medication plan.</p>
      <p style="text-align:justify;">I educated XXX, YYY and ZZZ about his medicines, low-salt and low-fat diet, activity and cardiac rehabilitation, blood pressure self-monitoring, smoking and alcohol cessation, and emergency warning signs. His family could explain the purpose of each medicine and the signs that need urgent help. XXX said he will take his medicines regularly and attend every follow-up visit.</p>

      <h3>17. Bibliography</h3>
      <ol>
        <li>Lewis, S. L., <em>Medical-Surgical Nursing</em>, 11th edition, Elsevier, 2020.</li>
        <li>Brunner and Suddarth, <em>Textbook of Medical-Surgical Nursing</em>, 14th edition, Wolters Kluwer, 2020.</li>
        <li>Black, J. M., and Hawks, J. H., <em>Medical-Surgical Nursing</em>, Elsevier.</li>
        <li>Park, K., <em>Textbook of Preventive and Social Medicine</em>, Banarsidas Bhanot, 2023.</li>
        <li>Taylor, C., <em>Fundamentals of Nursing</em>, 9th edition, Wolters Kluwer, 2019.</li>
        <li>Ignatavicius, D. D., and Workman, M. L., <em>Medical-Surgical Nursing: Patient-Centered Collaborative Care</em>, Elsevier.</li>
      </ol>
    `
  }

  /* =====================================================================
     WEEKLY TEMPLATE FOR YOUR WIFE:
     Copy the block below, paste it ABOVE this comment, add a comma after
     the previous topic's closing `}`, and fill in the new details.
  =====================================================================
  ,
  {
    id: "week-2-topic-id",
    title: "Your New Topic Title Here",
    category: "B.Sc. / M.Sc. / Ph.D. Nursing • Topic Type",
    date: "Week 2",
    summary: "Short 1–2 sentence summary shown on the home page card.",
    content: `
      <h3>1. Heading</h3>
      <p>Write or paste your content here.</p>
      <ol>
        <li>Point 1</li>
        <li>Point 2</li>
      </ol>
    `
  }
  */
];
```[cite: 1, 9]
