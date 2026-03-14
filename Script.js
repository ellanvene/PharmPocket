const drugs = [

{
group:"Antibiotics",
class:"Penicillins",
name:"Amoxicillin",
indications:"Respiratory infections, otitis media, sinusitis, urinary tract infection",
adultDose:"500 mg every 8 hours",
pediatricDose:"20–40 mg/kg/day divided every 8 hours",
neonatalDose:"20–30 mg/kg/day divided doses",
route:"Oral",
sideEffects:"Rash, diarrhea, nausea"
},

{
group:"Antibiotics",
class:"Penicillins",
name:"Ampicillin",
indications:"Respiratory infections, meningitis, septicemia",
adultDose:"500 mg every 6 hours",
pediatricDose:"50–100 mg/kg/day divided every 6 hours",
neonatalDose:"50 mg/kg every 12 hours",
route:"Oral, IV, IM",
sideEffects:"Rash, diarrhea"
},

{
group:"Antibiotics",
class:"Cephalosporins",
name:"Ceftriaxone",
indications:"Sepsis, pneumonia, meningitis",
adultDose:"1–2 g once daily",
pediatricDose:"50–75 mg/kg/day",
neonatalDose:"50 mg/kg once daily",
route:"IV, IM",
sideEffects:"Diarrhea, rash"
},

{
group:"Antibiotics",
class:"Macrolides",
name:"Azithromycin",
indications:"Respiratory infections, chlamydia",
adultDose:"500 mg daily",
pediatricDose:"10 mg/kg daily",
neonatalDose:"10 mg/kg",
route:"Oral",
sideEffects:"Nausea, abdominal pain"
},

{
group:"Antibiotics",
class:"Aminoglycosides",
name:"Gentamicin",
indications:"Sepsis, gram negative infections",
adultDose:"5–7 mg/kg daily",
pediatricDose:"7 mg/kg/day",
neonatalDose:"4–5 mg/kg",
route:"IV, IM",
sideEffects:"Nephrotoxicity, ototoxicity"
},

{
group:"Antimalarials",
class:"ACT",
name:"Artemether Lumefantrine",
indications:"Uncomplicated malaria",
adultDose:"80/480 mg twice daily for 3 days",
pediatricDose:"Weight based",
neonatalDose:"Not recommended",
route:"Oral",
sideEffects:"Headache, dizziness"
},

{
group:"Antimalarials",
class:"Artemisinin",
name:"Artesunate",
indications:"Severe malaria",
adultDose:"2.4 mg/kg IV",
pediatricDose:"2.4 mg/kg IV",
neonatalDose:"2.4 mg/kg",
route:"IV",
sideEffects:"Nausea"
},

{
group:"Antimalarials",
class:"Quinolines",
name:"Quinine",
indications:"Severe malaria",
adultDose:"10 mg/kg IV every 8 hours",
pediatricDose:"10 mg/kg",
neonatalDose:"10 mg/kg",
route:"IV",
sideEffects:"Tinnitus, hypoglycemia"
},

{
group:"Analgesics",
class:"Non opioid",
name:"Paracetamol",
indications:"Fever, mild pain",
adultDose:"500–1000 mg",
pediatricDose:"10–15 mg/kg",
neonatalDose:"10 mg/kg",
route:"Oral, IV",
sideEffects:"Liver toxicity in overdose"
},

{
group:"Analgesics",
class:"NSAID",
name:"Ibuprofen",
indications:"Pain, inflammation",
adultDose:"200–400 mg",
pediatricDose:"10 mg/kg",
neonatalDose:"Not recommended",
route:"Oral",
sideEffects:"Gastritis"
},

{
group:"Analgesics",
class:"NSAID",
name:"Diclofenac",
indications:"Musculoskeletal pain",
adultDose:"50 mg every 8 hours",
pediatricDose:"1 mg/kg",
neonatalDose:"Not recommended",
route:"Oral, IM",
sideEffects:"GI irritation"
},

{
group:"Antihypertensives",
class:"ACE inhibitor",
name:"Lisinopril",
indications:"Hypertension, heart failure",
adultDose:"10–40 mg daily",
pediatricDose:"0.1 mg/kg",
neonatalDose:"Not recommended",
route:"Oral",
sideEffects:"Cough, hypotension"
},

{
group:"Antihypertensives",
class:"Calcium channel blocker",
name:"Amlodipine",
indications:"Hypertension",
adultDose:"5–10 mg daily",
pediatricDose:"0.1 mg/kg",
neonatalDose:"Not recommended",
route:"Oral",
sideEffects:"Edema"
},

{
group:"Antidiabetics",
class:"Biguanide",
name:"Metformin",
indications:"Type 2 diabetes",
adultDose:"500–2000 mg daily",
pediatricDose:"500 mg daily",
neonatalDose:"Not used",
route:"Oral",
sideEffects:"GI upset"
},

{
group:"Antidiabetics",
class:"Insulin",
name:"Insulin Regular",
indications:"Diabetes mellitus",
adultDose:"Individualized",
pediatricDose:"Weight based",
neonatalDose:"Weight based",
route:"SC, IV",
sideEffects:"Hypoglycemia"
},

{
group:"Antifungals",
class:"Azole",
name:"Fluconazole",
indications:"Candidiasis",
adultDose:"150–400 mg",
pediatricDose:"6 mg/kg",
neonatalDose:"6 mg/kg",
route:"Oral, IV",
sideEffects:"Liver enzyme elevation"
},

{
group:"Antivirals",
class:"Nucleoside analogue",
name:"Acyclovir",
indications:"Herpes infections",
adultDose:"400 mg 5 times daily",
pediatricDose:"20 mg/kg",
neonatalDose:"20 mg/kg",
route:"Oral, IV",
sideEffects:"Renal toxicity"
},

{
group:"Antiepileptics",
class:"Benzodiazepine",
name:"Diazepam",
indications:"Seizures",
adultDose:"5–10 mg",
pediatricDose:"0.2 mg/kg",
neonatalDose:"0.1 mg/kg",
route:"IV, rectal",
sideEffects:"Respiratory depression"
},

{
group:"Antiepileptics",
class:"Hydantoin",
name:"Phenytoin",
indications:"Seizures",
adultDose:"300 mg daily",
pediatricDose:"5 mg/kg",
neonatalDose:"5 mg/kg",
route:"IV, Oral",
sideEffects:"Gingival hyperplasia"
},

{
group:"Emergency Drugs",
class:"Sympathomimetic",
name:"Adrenaline",
indications:"Anaphylaxis, cardiac arrest",
adultDose:"0.5 mg IM",
pediatricDose:"0.01 mg/kg",
neonatalDose:"0.01 mg/kg",
route:"IM, IV",
sideEffects:"Tachycardia"
},

{
group:"Emergency Drugs",
class:"Anticholinergic",
name:"Atropine",
indications:"Bradycardia",
adultDose:"0.5 mg IV",
pediatricDose:"0.02 mg/kg",
neonatalDose:"0.02 mg/kg",
route:"IV",
sideEffects:"Dry mouth"
},

{
group:"Bronchodilators",
class:"Beta agonist",
name:"Salbutamol",
indications:"Asthma",
adultDose:"2–4 mg",
pediatricDose:"0.1 mg/kg",
neonatalDose:"Not recommended",
route:"Oral, inhalation",
sideEffects:"Tremor"
}

];


function searchDrug(){

let input = document.getElementById("searchInput").value.toLowerCase();

let results = drugs.filter(d =>
d.name.toLowerCase().includes(input)
);

let output="";

results.forEach(d =>{

output += `
<div style="border:1px solid gray;padding:10px;margin:10px">
<h3>${d.name}</h3>
<p><b>Class:</b> ${d.class}</p>
<p><b>Indications:</b> ${d.indications}</p>
<p><b>Adult Dose:</b> ${d.adultDose}</p>
<p><b>Pediatric Dose:</b> ${d.pediatricDose}</p>
<p><b>Neonatal Dose:</b> ${d.neonatalDose}</p>
<p><b>Route:</b> ${d.route}</p>
<p><b>Side Effects:</b> ${d.sideEffects}</p>
</div>
`;

});

document.getElementById("results").innerHTML = output;

}
