import type { Institution } from './types';

export const INSTITUTIONS: Institution[] = [
  {
    id: 'bank',
    name: 'Banks',
    shortName: 'Bank',
    categoryId: 'financial',
    tagline: 'Accounts, savings, loans and cards',
    description:
      'Public and private sector banks handle savings accounts, fixed deposits, loans, Aadhaar-linked services, pension disbursals and government schemes like PM Jan Dhan and Atal Pension Yojana.',
    icon: 'Landmark',
    accent: 'text-copper-400',
    keywords: ['bank', 'banking', 'loan', 'account', 'beta bank', 'paisa'],
    services: [
      {
        name: 'Open a Savings Account',
        keywords: ['savings', 'account', 'open', 'khata', 'jan dhan', 'zero balance'],
        summary:
          'Visit the branch with KYC documents, fill the account opening form section by section, and complete biometric or OTP verification. Zero-balance Jan Dhan accounts are available.',
      },
      {
        name: 'PM Jan Dhan Yojana',
        keywords: ['jan dhan', 'pmjd y', 'financial inclusion', 'rupay'],
        summary:
          'A zero-balance account with a RuPay card, accident insurance and overdraft facility. Any Indian citizen aged 10 or above without a bank account can apply.',
      },
      {
        name: 'Aadhaar Seeding & Update',
        keywords: ['aadhaar', 'seed', 'link', 'kyc'],
        summary:
          'Link Aadhaar to your bank account for DBT benefits, or update demographic details. Can be done at the branch, an ATM, or via internet banking.',
      },
      {
        name: 'Loan Application',
        keywords: ['loan', 'mudra', 'home loan', 'education loan', 'credit'],
        summary:
          'Submit the application form with income proof, bank statements and collateral details where applicable. MUDRA loans support small businesses up to Rs 10 lakh without collateral.',
        doc: {
          name: 'Loan Application Form',
          keywords: ['loan form', 'mudra form', 'loan application'],
          steps: [
            'Section 1: fill your name exactly as on your Aadhaar card.',
            'Section 2: enter the business or purpose address; home address goes only if different.',
            'Section 3: state the loan amount and repayment period you can realistically afford.',
            'Section 4: declare monthly income and existing EMIs honestly.',
            'Sign in the applicant box; co-applicants sign the second declaration.',
          ],
          documents: [
            'Aadhaar card',
            'PAN card',
            'Last 6 months bank statement',
            'Income proof (ITR or salary slips)',
            'Passport-size photographs',
          ],
          eligibility:
            'Indian citizen aged 18-60 with a workable repayment capacity. MUDRA Shishu covers loans up to Rs 50,000 for micro enterprises.',
        },
      },
    ],
    commonProblems: [
      {
        title: 'Wrong debit or unauthorized transaction',
        description: 'Money debited twice or without your knowledge — raise a dispute with the branch within 3 working days and also use the RBI Ombudsman if unresolved.',
      },
      {
        title: 'DBT benefit not credited',
        description: 'Scholarship, pension or subsidy not received — usually an Aadhaar seeding or account mapping failure at the bank.',
      },
    ],
  },
  {
    id: 'post-office',
    name: 'Post Office',
    shortName: 'Post Office',
    categoryId: 'postal',
    tagline: 'Savings schemes, mail and remittance',
    description:
      'India Post operates the country’s largest branch network: small savings schemes like Sukanya Samriddhi and NSC, speed post, money orders, and postal life insurance.',
    icon: 'Mailbox',
    accent: 'text-emerald-400',
    keywords: ['post office', 'post', 'dak', 'daak', 'speedpost', 'speed post', 'india post'],
    services: [
      {
        name: 'Sukanya Samriddhi Yojana',
        keywords: ['sukanya', 'samriddhi', 'ssy', 'girl child', 'beti'],
        summary:
          'A high-interest deposit scheme for a girl child under 10, opened at any post office. Deposits from Rs 250 to Rs 1.5 lakh a year, with partial withdrawal at 18 for education.',
        doc: {
          name: 'Sukanya Samriddhi Account Opening Form',
          keywords: ['sukanya form', 'ssy form', 'samriddhi form'],
          steps: [
            'Section 1: write the girl child’s name in block letters — this becomes the account name.',
            'Section 2: fill the guardian (parent/legal guardian) details with Aadhaar and PAN.',
            'Section 3: enter the child’s birth certificate number and date of birth.',
            'Section 4: choose deposit mode — monthly, quarterly or yearly — and initial deposit amount (minimum Rs 250).',
            'Section 5: nominate a second guardian and sign; attach photographs of guardian and child.',
            'Submit at the counter with originals for verification; you receive a passbook the same day.',
          ],
          documents: [
            'Girl child’s birth certificate',
            'Guardian’s Aadhaar and PAN',
            'Address proof',
            'Two passport-size photographs each of guardian and child',
          ],
          eligibility:
            'Account in the name of a girl child below age 10; a family may hold a maximum of two SSY accounts (three in case of twins).',
        },
      },
      {
        name: 'National Savings Certificate (NSC)',
        keywords: ['nsc', 'savings certificate', 'tax saving', 'kisan vikas'],
        summary:
          'A five-year fixed-return certificate that qualifies for Section 80C deduction. Buy at any post office counter with a simple purchase form.',
      },
      {
        name: 'Speed Post & Tracking',
        keywords: ['speed post', 'parcel', 'tracking', 'consignment', 'registered post'],
        summary:
          'Book speed post at the counter and track it with the 13-character consignment number on the India Post tracking portal.',
      },
      {
        name: 'Postal Life Insurance',
        keywords: ['pli', 'life insurance', 'postal insurance'],
        summary:
          'Life cover for government employees and, through RPLI, for rural citizens. Premiums are among the lowest with high bonus history.',
      },
    ],
    commonProblems: [
      {
        title: 'Scheme passbook or deposit mismatch',
        description: 'Deposited amount not showing in your SSY or RD passbook — request a counter-level reconciliation with the receipt.',
      },
      {
        title: 'Speed post not delivered',
        description: 'Consignment stuck or marked delivered but not received — file a non-receipt complaint with your tracking number.',
      },
    ],
  },
  {
    id: 'municipal',
    name: 'Municipal Corporation',
    shortName: 'Municipal',
    categoryId: 'civic',
    tagline: 'Property tax, trade licences, civic upkeep',
    description:
      'The Municipal Corporation manages property tax, birth and death registration, trade licences, street lighting, sanitation and building plan approvals in urban areas.',
    icon: 'Building2',
    accent: 'text-copper-300',
    keywords: ['municipal', 'nagar nigam', 'nigam', 'property tax', 'ward', 'corporation'],
    services: [
      {
        name: 'Property Tax Payment & Assessment',
        keywords: ['property tax', 'house tax', 'municipal tax', 'assessment'],
        summary:
          'Self-assess your property and pay annually. New assessments need the form with plot area, usage type and construction details.',
        doc: {
          name: 'Property Tax Self-Assessment Form',
          keywords: ['property tax form', 'house tax form', 'assessment form'],
          steps: [
            'Section A: enter the property identification number (PID) from your previous receipt or allotment letter.',
            'Section B: state covered area, floors and usage (residential/commercial) for each floor.',
            'Section C: the official computes the annual value from prescribed rates — verify the arithmetic.',
            'Section D: sign, attach the previous tax receipt and ownership proof, and pay at the zonal office or online.',
          ],
          documents: ['Previous tax receipt', 'Registry or allotment letter', 'Owner’s Aadhaar', 'Building plan (for new assessment)'],
          eligibility: 'Every property owner in municipal limits must self-assess each financial year.',
        },
      },
      {
        name: 'Birth & Death Certificate',
        keywords: ['birth certificate', 'death certificate', 'registration of birth'],
        summary:
          'Register within 21 days at the hospital or municipal ward office, then download the certificate from the civil registration portal.',
      },
      {
        name: 'Trade Licence',
        keywords: ['trade licence', 'shop licence', 'business licence'],
        summary:
          'Shops and eateries need an annual trade licence: application with shop photo, rent agreement and owner ID, renewed every year.',
      },
      {
        name: 'Street Light & Sanitation Request',
        keywords: ['street light', 'garbage', 'sanitation', 'drainage'],
        summary:
          'Report broken street lights, missed garbage pickup or open drains through the ward office or the civic complaint helpline.',
      },
    ],
    commonProblems: [
      {
        title: 'Property tax billed incorrectly',
        description: 'Tax calculated on the wrong area or usage category — apply for rectification with proof of correct measurements.',
      },
      {
        title: 'Garbage not collected',
        description: 'Repeated missed pickups in your lane — escalate to the sanitary inspector of your ward.',
      },
    ],
  },
  {
    id: 'sdm',
    name: 'SDM Office',
    shortName: 'SDM',
    categoryId: 'civic',
    tagline: 'Certificates, revenue and magisterial work',
    description:
      'The Sub-Divisional Magistrate issues caste, income, domicile and residence certificates, handles marriage registration, arms licences and revenue records.',
    icon: 'ScrollText',
    accent: 'text-emerald-300',
    keywords: ['sdm', 'sub divisional', 'tehsil', 'collector', 'revenue', 'magistrate'],
    services: [
      {
        name: 'Caste / Income / Domicile Certificate',
        keywords: ['caste certificate', 'income certificate', 'domicile', 'residence certificate', 'obc', 'sc st'],
        summary:
          'Apply through the SDM or the state e-district portal with a self-declaration and local verification; needed for scholarships and reservations.',
        doc: {
          name: 'Income Certificate Application Form',
          keywords: ['income certificate form', 'caste certificate form', 'domicile form'],
          steps: [
            'Part 1: fill applicant name, parent/guardian name and complete residential address.',
            'Part 2: declare family income from all sources with an annexure of earning members.',
            'Part 3: state the purpose (school admission, scholarship, fee waiver).',
            'Part 4: sign the self-declaration; the village officer or ward councillor attests it.',
            'Submit with fees at the SDM counter or upload on e-district and note the acknowledgement number.',
          ],
          documents: ['Aadhaar card', 'Ration card', 'Self-declaration of income', 'Land or tax records (where asked)'],
          eligibility: 'Residents of the sub-division applying for income-based benefits; the certificate is usually valid for one financial year.',
        },
      },
      {
        name: 'Revenue Record Correction (Mutation)',
        keywords: ['mutation', 'khasra', 'khatauni', 'record correction', 'land record'],
        summary:
          'After buying or inheriting land, apply for mutation so records show your name, attaching the sale deed or inheritance proof.',
      },
      {
        name: 'Marriage Registration',
        keywords: ['marriage certificate', 'marriage registration'],
        summary:
          'Register under the Hindu Marriage Act or Special Marriage Act at the SDM office with witnesses and age proof.',
      },
      {
        name: 'Arms Licence',
        keywords: ['arms licence', 'weapon licence'],
        summary:
          'Apply with a stated threat perception; verification by police and SDM interview are mandatory before issue.',
      },
    ],
    commonProblems: [
      {
        title: 'Certificate delayed beyond due date',
        description: 'E-district services have mandated timelines — escalate with your acknowledgement number to the SDM or district grievance cell.',
      },
      {
        title: 'Mutation not recorded after sale',
        description: 'Seller’s name still on records — apply with the registered sale deed and pay the mutation fee.',
      },
    ],
  },
  {
    id: 'electricity',
    name: 'Electricity Department',
    shortName: 'Electricity',
    categoryId: 'utilities',
    tagline: 'Connections, billing and outages',
    description:
      'State electricity boards and discoms handle new connections, load extension, meter issues, billing corrections and outage complaints.',
    icon: 'Zap',
    accent: 'text-copper-400',
    keywords: ['electricity', 'bijli', 'discom', 'power', 'meter', 'bill'],
    services: [
      {
        name: 'New Electricity Connection',
        keywords: ['new connection', 'power connection', 'domestic connection', 'meter'],
        summary:
          'Apply on the discom portal or office with ownership proof; a test report and wiring certificate from a licensed electrician are required.',
        doc: {
          name: 'New Connection Application Form',
          keywords: ['connection form', 'electricity form', 'new meter form'],
          steps: [
            'Section 1: applicant name and installation address exactly as on ownership proof.',
            'Section 2: choose connection type (domestic/commercial) and requested load in kW.',
            'Section 3: wiring contractor details with the licence number.',
            'Section 4: undertake to install an ISI-marked meter and safety devices.',
            'Attach the test report and pay the estimate at the counter or online.',
          ],
          documents: ['Ownership proof (registry/allotment)', 'Aadhaar', 'Wiring test report by licensed electrician', 'Latest tax receipt'],
          eligibility: 'Property owner or authorised occupant in the discom’s area; load beyond sanctioned limits needs extension approval.',
        },
      },
      {
        name: 'Bill Correction & High Bill Complaint',
        keywords: ['bill', 'overcharge', 'wrong bill', 'meter reading'],
        summary:
          'Dispute a bill within the due period at the subsection office; the meter is tested and dues adjusted by a formal order.',
      },
      {
        name: 'Outage & Fault Reporting',
        keywords: ['power cut', 'outage', 'no light', 'transformer', 'fault'],
        summary:
          'Report transformer faults or prolonged outages on the discom helpline; supply restoration timelines are mandated by the regulator.',
      },
      {
        name: 'Load Extension / Name Transfer',
        keywords: ['load extension', 'name transfer', 'shift connection'],
        summary:
          'Increase sanctioned load for new appliances or transfer a connection on sale/inheritance with the applicable processing fee.',
      },
    ],
    commonProblems: [
      {
        title: 'Excessive bill despite normal usage',
        description: 'Often a stuck meter or estimated reading — demand a meter test and assessment under the supply code.',
      },
      {
        title: 'Repeated unscheduled power cuts',
        description: 'Frequent tripping or cuts in your feeder — file a complaint citing duration and dates for compensation where rules allow.',
      },
    ],
  },
  {
    id: 'hospital',
    name: 'Government Hospital',
    shortName: 'Hospital',
    categoryId: 'health',
    tagline: 'OPD, emergency and public health schemes',
    description:
      'District and government hospitals provide OPD and emergency care, free medicines and diagnostics, Ayushman Bharat treatment and immunisation.',
    icon: 'Stethoscope',
    accent: 'text-emerald-400',
    keywords: ['hospital', 'aspatal', 'doctor', 'health', 'swasth', 'ayushman', 'medical'],
    services: [
      {
        name: 'OPD Registration & Consultation',
        keywords: ['opd', 'registration', 'doctor', 'consultation', 'outdoor'],
        summary:
          'Register at the OPD counter or online kiosk with Aadhaar; a registration slip routes you to the right specialty queue.',
      },
      {
        name: 'Ayushman Bharat (PM-JAY) Treatment',
        keywords: ['ayushman', 'pmjay', 'golden card', 'cashless'],
        summary:
          'Eligible families get Rs 5 lakh annual cashless cover; verify eligibility at the Ayushman kiosk and get admitted in an empanelled hospital.',
      },
      {
        name: 'Free Medicine & Diagnostics',
        keywords: ['free medicine', 'dawa', 'test', 'lab', 'x ray'],
        summary:
          'Essential medicines and listed diagnostics are free with a valid prescription from any government facility.',
      },
      {
        name: 'Immunisation & Health Cards',
        keywords: ['vaccination', 'immunisation', 'health card', 'anmol'],
        summary:
          'Routine immunisation sessions run weekly at urban health centres; carry the MCP card for dose tracking.',
      },
    ],
    commonProblems: [
      {
        title: 'Medicines out of stock',
        description: 'Prescribed medicine unavailable at the hospital pharmacy — report to the facility grievance officer or Jan Aushadhi store.',
      },
      {
        title: 'Ayushman card not working',
        description: 'Empanelled hospital rejecting your golden card — verify on the PM-JAY portal or contact the district Arogya Mitra desk.',
      },
    ],
  },
  {
    id: 'school',
    name: 'Government School',
    shortName: 'School',
    categoryId: 'education',
    tagline: 'Admissions, transfers and scholarships',
    description:
      'Government and aided schools manage RTE admissions, transfer certificates, mid-day meals, scholarships and board examination processes.',
    icon: 'GraduationCap',
    accent: 'text-copper-300',
    keywords: ['school', 'vidyalaya', 'admission', 'teacher', 'shiksha', 'rte'],
    services: [
      {
        name: 'RTE / New Admission',
        keywords: ['admission', 'rte', 'enrollment', 'new admission'],
        summary:
          'RTE reserves 25 percent seats in private schools; government school admission needs age proof and a simple enrolment form at the school.',
      },
      {
        name: 'Transfer Certificate (TC)',
        keywords: ['tc', 'transfer certificate', 'school leaving', 'migration'],
        summary:
          'Apply at the school office; the TC with unique ID must be issued within days and countersigned for inter-state moves.',
        doc: {
          name: 'Transfer Certificate Application',
          keywords: ['tc form', 'transfer certificate form'],
          steps: [
            'Fill the child’s name and class as per the school register.',
            'State the reason for transfer and the probable date of leaving.',
            'Parent/guardian signs; the class teacher countersigns.',
            'The office issues the TC after clearing dues and recording the admission number.',
          ],
          documents: ['Parent’s ID', 'Last fee receipt or bonafide proof'],
          eligibility: 'Bonafide student on roll; TC cannot be denied for non-payment of any fee beyond school dues.',
        },
      },
      {
        name: 'Scholarship & Free Textbooks',
        keywords: ['scholarship', 'stipend', 'free books', 'uniform grant'],
        summary:
          'State scholarships (pre/post-matric) apply through the school with the bank account and caste/income certificates where relevant.',
      },
      {
        name: 'Mid-Day Meal & Facilities Complaint',
        keywords: ['mid day meal', 'teacher absent', 'toilet', 'drinking water'],
        summary:
          'Issues with meals, teacher availability or basic facilities go to the head teacher first, then the block education officer.',
      },
    ],
    commonProblems: [
      {
        title: 'TC delayed or denied',
        description: 'Schools must issue a TC on application — escalate to the block education officer with a written application copy.',
      },
      {
        title: 'Scholarship not received',
        description: 'DBT scholarship stuck — usually a bank seeding or Aadhaar mismatch; the school nodal officer can re-initiate.',
      },
    ],
  },
  {
    id: 'water',
    name: 'Water Supply Department',
    shortName: 'Water Board',
    categoryId: 'utilities',
    tagline: 'Connections, tankers and sewerage',
    description:
      'The water board and jal nigams manage new water connections, tanker supply, bill collection, sewerage and quality testing.',
    icon: 'Droplets',
    accent: 'text-emerald-300',
    keywords: ['water', 'pani', 'jal', 'pipeline', 'sewer', 'tanker', 'nigam'],
    services: [
      {
        name: 'New Water Connection',
        keywords: ['water connection', 'new connection', 'pipeline', 'jal'],
        summary:
          'Apply with ownership proof and the road-cut permission; the meter is installed after the site inspection and fee payment.',
      },
      {
        name: 'Water Quality Complaint',
        keywords: ['water quality', 'contaminated', 'dirty water', 'smell'],
        summary:
          'Contaminated or discoloured supply is a health emergency — request immediate sampling; labs must test and report promptly.',
      },
      {
        name: 'Tanker Booking',
        keywords: ['tanker', 'water tanker', 'supply shortage'],
        summary:
          'In notified shortage areas, book tankers through the ward office or helpline with the connection or resident ID.',
      },
      {
        name: 'Sewer Blockage & Overflow',
        keywords: ['sewer', 'blockage', 'overflow', 'drain', 'gutter'],
        summary:
          'Blocked or overflowing sewers are cleared by the zonal sanitation wing; note the complaint number for escalation.',
      },
    ],
    commonProblems: [
      {
        title: 'Contaminated water supply',
        description: 'Sewage mixing with pipelines — demand an immediate sample test and interim tanker supply.',
      },
      {
        title: 'Low pressure or no supply',
        description: 'Persistent low pressure may need a valve or booster correction at the zonal level.',
      },
    ],
  },
  {
    id: 'transport',
    name: 'Transport Department',
    shortName: 'Transport (RTO)',
    categoryId: 'transport',
    tagline: 'Licences, registration and permits',
    description:
      'The RTO and transport offices issue driving licences and vehicle registration certificates, handle permits, fitness and pollution certificates.',
    icon: 'CarFront',
    accent: 'text-copper-400',
    keywords: ['rto', 'transport', 'driving licence', 'licence', 'vehicle', 'rc', 'gari'],
    services: [
      {
        name: 'Driving Licence (DL)',
        keywords: ['driving licence', 'dl', 'licence', 'learners'],
        summary:
          'Apply on Parivahan Sarathi: learner’s licence test first, then the driving test after 30 days; DL is delivered by post.',
        doc: {
          name: 'Driving Licence Application (Sarathi Form)',
          keywords: ['dl form', 'licence form', 'sarathi form'],
          steps: [
            'Fill Form 1 (physical fitness self-declaration) and Form 2 (application).',
            'Choose the vehicle class — LMV for cars, MCWG for two-wheelers.',
            'Book a slot for the learner’s licence test on Parivahan and pass it.',
            'After 30 days, book the driving test slot with the Enquiry/Form vehicle.',
            'Pay fees online and track the DL dispatch on the Sarathi status page.',
          ],
          documents: ['Aadhaar', 'Age proof', 'Address proof', 'Form 1A medical (for transport vehicles or above 40)'],
          eligibility: 'Learner’s at 18 for LMV (16 with guardian for gearless two-wheelers); DL after holding LL for 30 days.',
        },
      },
      {
        name: 'Vehicle Registration (RC)',
        keywords: ['rc', 'registration', 'vehicle', 'temporary registration'],
        summary:
          'The dealer files the RC application for new vehicles; RC arrives at your address. Transfers need Forms 29 and 30.',
      },
      {
        name: 'Pollution Certificate (PUC)',
        keywords: ['puc', 'pollution', 'emission', 'fitness'],
        summary:
          'Get a pollution-under-control certificate from any authorised centre with the vehicle’s RC number and fee.',
      },
      {
        name: 'Address Change & Duplicate RC',
        keywords: ['address change', 'duplicate rc', 'lost rc', 'noc'],
        summary:
          'Apply on Parivahan with insurance and PUC; NOC is needed when moving the vehicle to another state’s RTO.',
      },
    ],
    commonProblems: [
      {
        title: 'DL not delivered after test',
        description: 'Test passed but DL not received — track the print/dispatch status on Sarathi and escalate to the RTO if stalled.',
      },
      {
        title: 'RC transfer pending after vehicle sale',
        description: 'Seller’s name still on the RC — buyer/seller must jointly file the transfer with Forms 29-30 and insurance.',
      },
    ],
  },
  {
    id: 'gas',
    name: 'Gas Services',
    shortName: 'LPG / Gas',
    categoryId: 'utilities',
    tagline: 'LPG connections, cylinders and subsidies',
    description:
      'LPG distributors of IOCL, BPCL and HPCL manage new connections, cylinder delivery, subsidy linkage and safety inspections under PM Ujjwala.',
    icon: 'Flame',
    accent: 'text-emerald-400',
    keywords: ['gas', 'lpg', 'cylinder', 'ujjwala', 'indane', 'cooking gas'],
    services: [
      {
        name: 'New LPG Connection',
        keywords: ['gas connection', 'new connection', 'lpg', 'ujjwala', 'cylinder connection'],
        summary:
          'Apply to any distributor (Indane/HP/Bharatgas) with KYC; Ujjwala gives free connections to eligible women with a deposit-free release.',
        doc: {
          name: 'LPG Connection Application Form',
          keywords: ['gas form', 'connection form', 'kyc form'],
          steps: [
            'Part 1: applicant name (the connection holder) with mobile number for delivery alerts.',
            'Part 2: full residential address with the nearest landmark for the distributor.',
            'Part 3: KYC — attach Aadhaar and bank details for subsidy transfer.',
            'Part 4: self-declaration of no existing connection with the same oil company.',
            'Submit at the distributor office; keep the acknowledgement for the first cylinder release.',
          ],
          documents: ['Aadhaar', 'Address proof', 'Bank passbook copy (for subsidy)', 'Passport-size photo'],
          eligibility: 'One connection per household per oil marketing company; Ujjwala 2.0 allows a self-declaration in place of several documents.',
        },
      },
      {
        name: 'Cylinder Not Delivered',
        keywords: ['cylinder not delivered', 'delivery', 'booking', 'no cylinder'],
        summary:
          'Booked but undelivered cylinder — complain with the booking number; distributors have mandated delivery timelines.',
      },
      {
        name: 'Subsidy Not Credited',
        keywords: ['subsidy', 'dbt', 'pahal', 'give up'],
        summary:
          'Subsidy goes directly to the linked bank account; check Aadhaar-bank-LPG triple linkage and the distributor’s ledger.',
      },
      {
        name: 'Safety Inspection & Leak',
        keywords: ['leak', 'safety', 'inspection', 'suraksha'],
        summary:
          'Request a free Suraksha safety inspection; for a live leak, close the regulator, ventilate and call the emergency helpline.',
      },
    ],
    commonProblems: [
      {
        title: 'Cylinder delivered but not booked amount refunded',
        description: 'Overcharge on delivery — demand the printed cash memo; distributors must refund the difference.',
      },
      {
        title: 'Subsidy stopped after bank change',
        description: 'New bank account not linked — re-seed Aadhaar with the new account and re-register on the OMC portal.',
      },
    ],
  },
];

export const CATEGORY_LABELS: Record<string, string> = {
  financial: 'Financial',
  postal: 'Postal & Savings',
  civic: 'Civic & Revenue',
  utilities: 'Utilities',
  health: 'Health',
  education: 'Education',
  transport: 'Transport',
};

export function getInstitution(id: string | null | undefined): Institution | undefined {
  if (!id) return undefined;
  return INSTITUTIONS.find((i) => i.id === id);
}
