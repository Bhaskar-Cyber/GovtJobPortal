import { JobCard, AdmitCard, ExamResult } from './types';

export const initialJobs: JobCard[] = [
  {
    id: 'rrb-group-d-2025',
    title: 'RRB Group D Recruitment 2025',
    conductingBody: 'Railway Recruitment Board (RRB)',
    category: 'railway',
    categoryLabel: 'Railway',
    lastDate: '22-02-2025',
    qualification: 'Matriculation (Class 10th) / ITI Certification in relevant trade.',
    shortDesc: 'Railway Recruitment Board (RRB) has announced massive Group D vacancies including Pointsman, Track Maintainer, and Assistant roles across various departments. Candidates interested in 32,438 group-level central railway jobs can apply online.',
    salary: '₹18,000 - ₹56,900/- per month + Allowances',
    state: 'AP',
    fullDesc: 'Indian Railways through Railway Recruitment Boards (RRB) invites applications for recruitment to Group D vacancies (CEN 2025) including Pointsman-B, Track Maintainer Gr. IV, and Assistants in workshops, locomotives, and signal departments. Total declared vacancies are 32,438 posts. Candidates with Class 10th passing or ITI certificate in relevant trade are invited to register online before the deadline.',
    importantDates: {
      appStart: '23-01-2025',
      lastDateToApply: '22-02-2025',
      feePaymentLastDate: '22-02-2025',
      examDate: 'Announced Soon',
      admitCardRelease: 'Available 10 days before exam'
    },
    applicationFee: {
      generalObcEws: '₹500/- (For all other candidates)',
      scStPh: '₹250/- (For PwBD / Ex-Servicemen / SC / ST / EBC)',
      allCategoryFemale: '₹250/- (For Female / Transgender)',
      paymentMode: 'Online through internet banking, debit/credit cards or UPI etc.'
    },
    ageLimit: {
      asOfDate: '01-01-2025',
      minAge: '18 Years',
      maxAge: '36 Years',
      relaxationNote: 'Age relaxation is extra as per rules for reserved candidate classes.'
    },
    vacancies: [
      { postName: 'Pointsman-B', totalPosts: '5058', eligibility: 'Class 10th (Matriculation) or ITI' },
      { postName: 'Assistant (Track Machine)', totalPosts: '799', eligibility: 'Class 10th or ITI' },
      { postName: 'Assistant (Bridge)', totalPosts: '301', eligibility: 'Class 10th or ITI' },
      { postName: 'Track Maintainer Gr. IV', totalPosts: '13187', eligibility: 'Class 10th or ITI' },
      { postName: 'Assistant P-Way', totalPosts: '247', eligibility: 'Class 10th or ITI' },
      { postName: 'Assistant (C&W)', totalPosts: '2587', eligibility: 'Class 10th or ITI' },
      { postName: 'Assistant TRD', totalPosts: '1381', eligibility: 'Class 10th or ITI' },
      { postName: 'Assistant (S&T)', totalPosts: '2012', eligibility: 'Class 10th or ITI' },
      { postName: 'Assistant Loco Shed (Diesel)', totalPosts: '420', eligibility: 'Class 10th or ITI' },
      { postName: 'Assistant Loco Shed (Electrical)', totalPosts: '950', eligibility: 'Class 10th or ITI' },
      { postName: 'Assistant Operations (Electrical)', totalPosts: '744', eligibility: 'Class 10th or ITI' },
      { postName: 'Assistant TL & AC', totalPosts: '1041', eligibility: 'Class 10th or ITI' },
      { postName: 'Assistant TL & AC (Workshop)', totalPosts: '624', eligibility: 'Class 10th or ITI' },
      { postName: 'Assistant (Workshop) (Mech)', totalPosts: '3077', eligibility: 'Class 10th or ITI' }
    ],
    howToApply: [
      'Candidates should read the full official notification before applying online.',
      'Visit the official website of the Railway Recruitment Board (RRB) or active regional registration links.',
      'Click on applying online link for CEN 2025 Group-D recruitment.',
      'Check your qualification eligibility requirements (Matriculation or ITI certifications).',
      'Fill up user profiles, register basic details, and upload necessary credentials.',
      'Deposit the registration fee online (₹500 for general candidates, ₹250 for women/exempt categories) via Internet Banking, credit/debit cards or UPI.',
      'Print out a hardcopy of your submitted application form for future recruitment references.'
    ],
    applyLink: 'https://rrbcdg.gov.in',
    notificationLink: '#download-rrb-notification',
    officialWebsite: 'https://rrbcdg.gov.in',
    physicalEligibility: {
      maleLift: 'Should be able to lift and carry 35 Kg of weight for a distance of 100 meters in 2 minutes in one chance without putting the weight down',
      maleRun: 'Should be able to run for a distance of 1000 meters in 4 minutes and 15 seconds in one chance',
      femaleLift: 'Should be able to lift and carry 20 Kg of weight for a distance of 100 meters in 2 minutes in one chance without putting the weight down',
      femaleRun: 'Should be able to run for a distance of 1000 meters in 5 minutes and 40 seconds in one chance'
    },
    importantLinks: [
      { title: 'Apply Online', linkUrl: 'https://rrbcdg.gov.in' },
      { title: 'Short Notice (Employment News)', linkUrl: 'https://rrbcdg.gov.in' },
      { title: 'Notification', linkUrl: '#download-rrb-notification' },
      { title: 'Official Website', linkUrl: 'https://rrbcdg.gov.in' },
      { title: 'Download Mobile App', linkUrl: '#mobile-app-download' },
      { title: 'Join Telegram Channel', linkUrl: 'https://t.me/example_gov_job_portal' },
      { title: 'Join WhatsApp Channel', linkUrl: 'https://whatsapp.com/channel/example_gov_job_portal' }
    ]
  },
  {
    id: 'ssc-cgl-2026',
    title: 'SSC CGL 2026',
    conductingBody: 'Staff Selection Commission (SSC)',
    category: 'ssc',
    categoryLabel: 'Staff Selection',
    lastDate: 'Oct 15, 2026',
    qualification: 'Any Graduate',
    shortDesc: 'SSC Combined Graduate Level (CGL) Exam 2026 for various Group B and C posts in government ministries and departments.',
    salary: '₹44,900 - ₹1,42,400/- (Pay Level 7)',
    state: 'DL',
    fullDesc: 'Staff Selection Commission (SSC) has released the official notification for the Combined Graduate Level (CGL) Examination 2026. This prestigious national examination aims to recruit eligible candidates for various Group "B" and Group "C" posts in different Ministries, Departments, and Organizations of the Government of India.',
    importantDates: {
      appStart: 'Sep 10, 2026',
      lastDateToApply: 'Oct 15, 2026',
      feePaymentLastDate: 'Oct 16, 2026',
      examDate: 'Dec 2026 (Tier I)',
      admitCardRelease: 'Dec 2026'
    },
    applicationFee: {
      generalObcEws: '₹100/-',
      scStPh: '₹0/- (Exempted)',
      allCategoryFemale: '₹0/- (Exempted)',
      paymentMode: 'Online via Net Banking, Visa, Mastercard, Maestro, RuPay, or BHIM UPI'
    },
    ageLimit: {
      asOfDate: 'Aug 01, 2026',
      minAge: '18 Years',
      maxAge: '32 Years (Post-wise)',
      relaxationNote: 'Age relaxation is applicable as per govt rules (OBC: 3 years, SC/ST: 5 years, PwD: 10 years).'
    },
    vacancies: [
      {
        postName: 'Assistant Section Officer (ASO)',
        totalPosts: '1,240',
        eligibility: 'Bachelor Degree in any stream from a recognized university.'
      },
      {
        postName: 'Income Tax Inspector',
        totalPosts: '620',
        eligibility: 'Bachelor Degree in any stream. No specific physical standards required.'
      },
      {
        postName: 'Central Excise Inspector',
        totalPosts: '1,100',
        eligibility: 'Bachelor Degree with specified physical measurement and physical test.'
      }
    ],
    howToApply: [
      'Apply online through the official website ssc.gov.in.'
    ],
    applyLink: 'https://ssc.gov.in',
    notificationLink: '#download-notification',
    officialWebsite: 'https://ssc.gov.in'
  },
  {
    id: 'ibps-po-xv',
    title: 'IBPS PO XV',
    conductingBody: 'Institute of Banking Personnel Selection (IBPS)',
    category: 'bank',
    categoryLabel: 'Banking',
    lastDate: 'Sep 30, 2026',
    qualification: "Bachelor's Degree",
    shortDesc: 'IBPS Common Recruitment Process for selection of Probationary Officers / Management Trainees (PO/MT) in participating public sector banks.',
    salary: '₹52,000 - ₹65,000/- gross per month',
    state: 'MH',
    fullDesc: 'The Institute of Banking Personnel Selection (IBPS) is conducting the XV Recruitment Process for Probationary Officers (PO) and Management Trainees (MT). High-performing candidates will be placed across 11 nationalized public sector banks in India through a systematic 3-stage process (Prelims, Mains, and Interview).',
    importantDates: {
      appStart: 'Sep 01, 2026',
      lastDateToApply: 'Sep 30, 2026',
      feePaymentLastDate: 'Sep 30, 2026',
      examDate: 'Nov 2026 (Prelims)',
      admitCardRelease: 'Oct 2026'
    },
    applicationFee: {
      generalObcEws: '₹850/-',
      scStPh: '₹175/-',
      allCategoryFemale: '₹850/-',
      paymentMode: 'Debit Cards (RuPay/Visa/MasterCard/Maestro), Credit Cards, Internet Banking, IMPS, Cash Cards/ Mobile Wallets'
    },
    ageLimit: {
      asOfDate: 'Sep 01, 2026',
      minAge: '20 Years',
      maxAge: '30 Years',
      relaxationNote: 'Maximum age relaxation of 5 years for SC/ST and 3 years for OBC (Non-Creamy Layer) candidates.'
    },
    vacancies: [
      {
        postName: 'Probationary Officer (PO/MT) - General',
        totalPosts: '2,150',
        eligibility: 'A Degree (Graduation) in any discipline from a University recognized by the Govt. Of India.'
      }
    ],
    howToApply: [
      'Visit the official IBPS online application registration portal: ibps.in.'
    ],
    applyLink: 'https://ibps.in',
    notificationLink: '#download-notification',
    officialWebsite: 'https://ibps.in'
  },
  {
    id: 'upsc-cse-2026',
    title: 'UPSC CSE 2026',
    conductingBody: 'Union Public Service Commission (UPSC)',
    category: 'upsc',
    categoryLabel: 'Civil Services',
    lastDate: 'Mar 05, 2026',
    qualification: 'Graduation',
    shortDesc: 'UPSC Civil Services Examination (CSE) 2026 for prestigious administrative, police, and foreign services (IAS, IPS, IFS, etc.).',
    salary: '₹56,100 - ₹2,50,000/- per month (IAS Grade)',
    state: 'UP',
    fullDesc: 'The Union Public Service Commission (UPSC) invites applications for the Prestigious Civil Services Examination 2026. This recruitment gateway leads directly to the top elite bureaucratic cadres including IAS (Indian Administrative Service), IPS (Indian Police Service), IFS (Indian Foreign Service), IRS (Indian Revenue Service), and more.',
    importantDates: {
      appStart: 'Feb 10, 2026',
      lastDateToApply: 'Mar 05, 2026',
      feePaymentLastDate: 'Mar 05, 2026',
      examDate: 'May 31, 2026 (Prelims)',
      admitCardRelease: 'May 10, 2026'
    },
    applicationFee: {
      generalObcEws: '₹100/-',
      scStPh: '₹0/- (Exempted)',
      allCategoryFemale: '₹0/- (Exempted)',
      paymentMode: 'Net Banking of SBI, cash payment at any branch, or using any credit/debit card'
    },
    ageLimit: {
      asOfDate: 'Aug 01, 2026',
      minAge: '21 Years',
      maxAge: '32 Years',
      relaxationNote: 'Standard category wise relaxation applies up to maximum 37 years for SC/ST and 35 for OBC.'
    },
    vacancies: [
      {
        postName: 'Civil Services General Recruitments',
        totalPosts: '1,050',
        eligibility: 'Candidate must hold a Graduate Degree from any of the recognized Universities.'
      }
    ],
    howToApply: [
      'Go to upsconline.nic.in to apply.'
    ],
    applyLink: 'https://upsconline.nic.in',
    notificationLink: '#download-notification',
    officialWebsite: 'https://upsc.gov.in'
  },
  {
    id: 'rrb-ntpc',
    title: 'RRB NTPC 2026',
    conductingBody: 'Railway Recruitment Board (RRB)',
    category: 'railway',
    categoryLabel: 'Railway',
    lastDate: 'Nov 20, 2026',
    qualification: '12th / Graduate',
    shortDesc: 'RRB Non-Technical Popular Categories (NTPC) recruitment for station master, commercial apprentice, goods guard, and clerks in Indian Railways.',
    salary: '₹35,400 - ₹1,12,400/- per month',
    state: 'BR',
    fullDesc: 'Indian Railways via Railway Recruitment Boards (RRB) has announced massive Job Openings under Non-Technical Popular Categories (NTPC) for both Undergraduate (12th passed) and Graduate level postings across all railway zones.',
    importantDates: {
      appStart: 'Oct 15, 2026',
      lastDateToApply: 'Nov 20, 2026',
      feePaymentLastDate: 'Nov 22, 2026',
      examDate: 'Feb 2027 (CBT-1)',
      admitCardRelease: 'Jan 2027'
    },
    applicationFee: {
      generalObcEws: '₹500/-',
      scStPh: '₹250/-',
      allCategoryFemale: '₹250/-',
      paymentMode: 'UPI, Credit/Debit cards, Net Banking'
    },
    ageLimit: {
      asOfDate: 'Jan 01, 2027',
      minAge: '18 Years',
      maxAge: '33 Years',
      relaxationNote: 'Maximum age relaxation applicable as per rules.'
    },
    vacancies: [
      {
        postName: 'Station Master',
        totalPosts: '1,420',
        eligibility: 'Degree from recognized University or its equivalent. Medical standard A-2.'
      },
      {
        postName: 'Commercial Clerk',
        totalPosts: '3,500',
        eligibility: '12th (+2 Stage) or its equivalent with not less than 50% marks.'
      }
    ],
    howToApply: [
      'Apply online only at regional RRB portals.'
    ],
    applyLink: 'https://rrbcdg.gov.in',
    notificationLink: '#download-notification',
    officialWebsite: 'https://rrbcdg.gov.in'
  },
  {
    id: 'defence-cds-2026',
    title: 'UPSC CDS II 2026',
    conductingBody: 'Union Public Service Commission (UPSC)',
    category: 'defence',
    categoryLabel: 'Defence',
    lastDate: 'Jul 24, 2026',
    qualification: 'Degree (Engineering / Science)',
    shortDesc: 'Combined Defence Services (CDS) II 2026 Exam for recruitment into Indian Army (IMA), Navy (INA), Air Force (AFA) and Officers Training Academy (OTA).',
    fullDesc: 'The Union Public Service Commission (UPSC) invites dynamic young unmarried men and women to commission as officers in the Defence Forces. Active pathways include Indian Military Academy (IMA), Indian Naval Academy (INA), Air Force Academy (AFA), and Officers Training Academy (OTA).',
    importantDates: {
      appStart: 'Jul 01, 2026',
      lastDateToApply: 'Jul 24, 2026',
      feePaymentLastDate: 'Jul 24, 2026',
      examDate: 'Sep 2026',
      admitCardRelease: 'Aug 2026'
    },
    applicationFee: {
      generalObcEws: '₹200/-',
      scStPh: '₹0/-',
      allCategoryFemale: '₹0/- (Exempted)',
      paymentMode: 'Online via Credit/Debit or Cash at SBI Counter'
    },
    ageLimit: {
      asOfDate: 'Jul 01, 2027',
      minAge: '19 Years',
      maxAge: '24 Years',
      relaxationNote: 'Relaxation as per defense force regulations.'
    },
    vacancies: [
      {
        postName: 'Indian Military Academy (IMA)',
        totalPosts: '100',
        eligibility: 'Degree of a recognized University or equivalent.'
      }
    ],
    howToApply: [
      'Apply online via upsconline.nic.in.'
    ],
    applyLink: 'https://upsconline.nic.in',
    notificationLink: '#download-cds-notification',
    officialWebsite: 'https://upsc.gov.in'
  },
  {
    id: 'teaching-ctet',
    title: 'CTET Dec 2026',
    conductingBody: 'Central Board of Secondary Education (CBSE)',
    category: 'teaching',
    categoryLabel: 'Teaching',
    lastDate: 'Oct 08, 2026',
    qualification: 'B.Ed / D.El.Ed / B.El.Ed',
    shortDesc: 'Central Teacher Eligibility Test (CTET) 2026 for eligibility to teach in classes I to VIII under Central Government & premier CBSE institutes.',
    fullDesc: 'CBSE conducts CTET Exam twice a year to certify the qualifications of aspiring teachers for Primary (Class I to V) and Elementary (Class VI to VIII) teachers. It serves as an essential career threshold for getting placed at Kendriya Vidyalayas and Navodaya Vidyalayas.',
    importantDates: {
      appStart: 'Sep 05, 2026',
      lastDateToApply: 'Oct 08, 2026',
      feePaymentLastDate: 'Oct 08, 2026',
      examDate: 'Dec 13, 2026',
      admitCardRelease: 'Dec 10, 2026'
    },
    applicationFee: {
      generalObcEws: '₹1000/-',
      scStPh: '₹500/-',
      allCategoryFemale: '₹1000/-',
      paymentMode: 'Online Payment Gateway'
    },
    ageLimit: {
      asOfDate: 'Oct 01, 2026',
      minAge: '17 Years',
      maxAge: 'No Upper Age Limit',
      relaxationNote: 'Anyone meeting national teacher educational guidelines is clear to apply.'
    },
    vacancies: [
      {
        postName: 'Primary Teacher (Class I - V)',
        totalPosts: 'Qualifying Exam',
        eligibility: 'Senior Secondary pass or equivalent with at least 50% marks and passed 2-year Diploma in Elementary Education.'
      }
    ],
    howToApply: [
      'Visit ctet.nic.in and register.'
    ],
    applyLink: 'https://ctet.nic.in',
    notificationLink: '#ctet-notification',
    officialWebsite: 'https://ctet.nic.in'
  },
  {
    id: 'engineering-ssc-je',
    title: 'SSC Junior Engineer (JE) 2026',
    conductingBody: 'Staff Selection Commission (SSC)',
    category: 'engineering',
    categoryLabel: 'Engineering',
    lastDate: 'Jun 12, 2026',
    qualification: 'Diploma / Degree in Engineering',
    shortDesc: 'SSC JE 2026 Exam for Civil, Mechanical, and Electrical engineering roles across core departments like CPWD, MES, and CWD.',
    fullDesc: 'Staff Selection Commission invites engineering graduates and three-year engineering diploma holders to apply for the post of Junior Engineers. Placements occur in CPWD, MES, Cantt Board, Border Roads Organization (BRO), and Central Water Commission.',
    importantDates: {
      appStart: 'May 12, 2026',
      lastDateToApply: 'Jun 12, 2026',
      feePaymentLastDate: 'Jun 13, 2026',
      examDate: 'Aug 2026 (Paper 1)',
      admitCardRelease: 'Jul 2026'
    },
    applicationFee: {
      generalObcEws: '₹100/-',
      scStPh: '₹0/-',
      allCategoryFemale: '₹0/-',
      paymentMode: 'Online via Net Banking or Cards'
    },
    ageLimit: {
      asOfDate: 'Aug 01, 2026',
      minAge: '18 Years',
      maxAge: '32 Years',
      relaxationNote: 'Standard age relaxations apply.'
    },
    vacancies: [
      {
        postName: 'Junior Engineer (Civil)',
        totalPosts: '680',
        eligibility: 'Degree or 3-year Diploma in Civil Engineering.'
      }
    ],
    howToApply: [
      'Access ssc.gov.in, complete OTR, and fill Junior Engineer Application.'
    ],
    applyLink: 'https://ssc.gov.in',
    notificationLink: '#ssc-je-notification',
    officialWebsite: 'https://ssc.gov.in'
  },
  
  // --- ADDITIONAL 10 NEW JOBS (For 18 total - supports beautiful 15+ per page pagination!) ---
  {
    id: 'rbi-grade-b-2026',
    title: 'RBI Grade B Officer Recruitment 2026',
    conductingBody: 'Reserve Bank of India (RBI)',
    category: 'bank',
    categoryLabel: 'Banking',
    lastDate: 'Aug 10, 2026',
    qualification: 'Bachelor Degree / Graduation with minimum 60% marks.',
    shortDesc: 'Reserve Bank of India (RBI) invites applications for recruitment of Grade B Officers in General, DEPR, and DSIM streams.',
    fullDesc: 'Reserve Bank of India Services Board has published detailed notifications for selection of Grade B Officers. This represents one of the most elite and sought-after careers in public banking, offering excellent salaries and national financial policymaking involvement.',
    importantDates: {
      appStart: 'Jul 15, 2026',
      lastDateToApply: 'Aug 10, 2026',
      feePaymentLastDate: 'Aug 10, 2026',
      examDate: 'Sep 2026 (Phase I)',
      admitCardRelease: 'Sep 2026'
    },
    applicationFee: {
      generalObcEws: '₹850/-',
      scStPh: '₹100/-',
      allCategoryFemale: '₹850/-',
      paymentMode: 'Online Payment Gateway Only'
    },
    ageLimit: {
      asOfDate: 'Jul 01, 2026',
      minAge: '21 Years',
      maxAge: '30 Years',
      relaxationNote: 'Relaxed up to 32/34 years for M.Phil and PhD candidates respectively.'
    },
    vacancies: [
      { postName: 'Officer in Grade B (General)', totalPosts: '210', eligibility: 'Graduation in any stream with 60% marks' },
      { postName: 'Officer in DEPR / DSIM', totalPosts: '42', eligibility: 'Master Degree in Economics or Statistics' }
    ],
    howToApply: ['Apply on the RBI website rbi.org.in.'],
    applyLink: 'https://rbi.org.in',
    notificationLink: '#download-pdf',
    officialWebsite: 'https://rbi.org.in'
  },
  {
    id: 'ssc-chsl-2026',
    title: 'SSC CHSL 10+2 Exam 2026',
    conductingBody: 'Staff Selection Commission (SSC)',
    category: 'ssc',
    categoryLabel: 'Staff Selection',
    lastDate: 'Jul 02, 2026',
    qualification: '12th Pass / Intermediate',
    shortDesc: 'SSC Combined Higher Secondary Level (CHSL) 10+2 recruitment for Lower Divisional Clerk (LDC), Junior Secretariat Assistant (JSA), and Data Entry Operators.',
    fullDesc: 'Staff Selection Commission (SSC) invites intermediate (10+2) passed candidates to register for CHSL 2026. This is an incredible gateway for getting administrative desk placements directly in government ministries.',
    importantDates: {
      appStart: 'Jun 01, 2026',
      lastDateToApply: 'Jul 02, 2026',
      feePaymentLastDate: 'Jul 03, 2026',
      examDate: 'Aug 2026',
      admitCardRelease: 'Aug 2026'
    },
    applicationFee: {
      generalObcEws: '₹100/-',
      scStPh: '₹0/-',
      allCategoryFemale: '₹0/-',
      paymentMode: 'Net Banking, Card Gateway, or UPI'
    },
    ageLimit: {
      asOfDate: 'Aug 01, 2026',
      minAge: '18 Years',
      maxAge: '27 Years',
      relaxationNote: 'Standard caste-wise and service relaxations apply as per criteria.'
    },
    vacancies: [
      { postName: 'Lower Division Clerk (LDC) / JSA', totalPosts: '1,850', eligibility: '12th Standard Pass from a recognized board' },
      { postName: 'Data Entry Operator (DEO)', totalPosts: '320', eligibility: '12th Standard Pass in Science with Mathematics' }
    ],
    howToApply: ['Submit online form at ssc.gov.in.'],
    applyLink: 'https://ssc.gov.in',
    notificationLink: '#download-pdf',
    officialWebsite: 'https://ssc.gov.in'
  },
  {
    id: 'rrb-je-2026',
    title: 'RRB Junior Engineer (JE) Recruitment 2026',
    conductingBody: 'Railway Recruitment Board (RRB)',
    category: 'railway',
    categoryLabel: 'Railway',
    lastDate: 'Sep 15, 2026',
    qualification: 'Degree / Diploma in Engineering',
    shortDesc: 'Railway Recruitment Board (RRB) has announced 7,951 Junior Engineer vacancies across various railway departments.',
    fullDesc: 'Indian Railways invites engineering professionals with dynamic skillsets to apply for Junior Engineer (JE), Depot Material Superintendent (DMS), and Chemical & Metallurgical Assistant (CMA) posts under CEN 2026. Total seats are 7,951.',
    importantDates: {
      appStart: 'Aug 10, 2026',
      lastDateToApply: 'Sep 15, 2026',
      feePaymentLastDate: 'Sep 15, 2026',
      examDate: 'Nov 2026 (CBT-1)',
      admitCardRelease: 'Oct 2026'
    },
    applicationFee: {
      generalObcEws: '₹500/-',
      scStPh: '₹250/-',
      allCategoryFemale: '₹250/-',
      paymentMode: 'Online gateway'
    },
    ageLimit: {
      asOfDate: 'Jan 01, 2027',
      minAge: '18 Years',
      maxAge: '33 Years',
      relaxationNote: 'Standard central age relaxation limits apply.'
    },
    vacancies: [
      { postName: 'Junior Engineer (Civil / Mechanical / Electrical)', totalPosts: '7,110', eligibility: 'Diploma / Degree in respective Engineering trade' },
      { postName: 'Dep depot Material Superintendent', totalPosts: '340', eligibility: 'Diploma / Degree in any Engineering branch' }
    ],
    howToApply: ['Apply at regional RRB website portals.'],
    applyLink: 'https://rrbcdg.gov.in',
    notificationLink: '#download-pdf',
    officialWebsite: 'https://rrbcdg.gov.in'
  },
  {
    id: 'afcat-2-2026',
    title: 'IAF AFCAT II 2026 Officer Entry',
    conductingBody: 'Indian Air Force (IAF)',
    category: 'defence',
    categoryLabel: 'Defence',
    lastDate: 'Jun 30, 2026',
    qualification: 'Graduation / B.Tech / Bachelor Degree with Physics & Math at 10+2 level.',
    shortDesc: 'Air Force Common Admission Test (AFCAT) 02/2026 for grant of Short Service Commission in Flying and Ground Duty (Technical/Non-Technical) Branches.',
    fullDesc: 'Indian Air Force (IAF) invites patriotic Indian citizens (men and women) to join the elite Air Force as Group A Gazetted Officers in Flying and Ground Duty branches. Outstanding career offering aviation and technical services.',
    importantDates: {
      appStart: 'Jun 01, 2026',
      lastDateToApply: 'Jun 30, 2026',
      feePaymentLastDate: 'Jun 30, 2026',
      examDate: 'Aug 2026',
      admitCardRelease: 'Jul 2026'
    },
    applicationFee: {
      generalObcEws: '₹550/- (For AFCAT entry)',
      scStPh: '₹550/-',
      allCategoryFemale: '₹550/-',
      paymentMode: 'Online Gateway'
    },
    ageLimit: {
      asOfDate: 'Jul 01, 2027',
      minAge: '20 Years',
      maxAge: '24 Years (Flying) / 26 Years (Ground Duty)',
      relaxationNote: 'Commercial Pilot License holders get relaxation in Flying up to 26 years.'
    },
    vacancies: [
      { postName: 'Flying Branch', totalPosts: '38', eligibility: 'Graduate with 60% and Physics & Math at 10+2 or B.E/B.Tech' },
      { postName: 'Ground Duty Technical', totalPosts: '154', eligibility: 'Aeronautical Engineering degree with 60% marks' },
      { postName: 'Ground Duty Non-Technical (Admin/Logistics)', totalPosts: '112', eligibility: 'Graduation in any stream with 60% marks' }
    ],
    howToApply: ['Register and apply on afcat.cdac.in.'],
    applyLink: 'https://afcat.cdac.in',
    notificationLink: '#download-pdf',
    officialWebsite: 'https://afcat.cdac.in'
  },
  {
    id: 'upsc-nda-2026',
    title: 'UPSC NDA & NA II Exam 2026',
    conductingBody: 'Union Public Service Commission (UPSC)',
    category: 'defence',
    categoryLabel: 'Defence',
    lastDate: 'Jun 04, 2026',
    qualification: '12th Class Pass / Intermediate standard.',
    shortDesc: 'UPSC National Defence Academy (NDA) & Naval Academy (NA) II Exam 2026 for officer commissions in Army, Navy, and Air Force wings.',
    fullDesc: 'The Union Public Service Commission (UPSC) invites applications from unmarried young men and women candidates for admissions to Army, Navy and Air Force wings of National Defence Academy, and 10+2 Cadet Entry Scheme of Naval Academy.',
    importantDates: {
      appStart: 'May 15, 2026',
      lastDateToApply: 'Jun 04, 2026',
      feePaymentLastDate: 'Jun 04, 2026',
      examDate: 'Sep 01, 2026',
      admitCardRelease: 'Aug 10, 2026'
    },
    applicationFee: {
      generalObcEws: '₹100/-',
      scStPh: '₹0/-',
      allCategoryFemale: '₹0/-',
      paymentMode: 'SBI Net Banking, card gateway, or cash pay'
    },
    ageLimit: {
      asOfDate: 'Jan 01, 2027',
      minAge: '16.5 Years',
      maxAge: '19.5 Years',
      relaxationNote: 'Candidate must be born between 2nd January 2007 and 1st January 2010.'
    },
    vacancies: [
      { postName: 'National Defence Academy (Army/Navy/Air Force)', totalPosts: '370', eligibility: '12th Pass / Appearing (Physics/Math for Air Force and Navy)' },
      { postName: 'Naval Academy Cadet Entry', totalPosts: '30', eligibility: '12th Pass with Physics and Math' }
    ],
    howToApply: ['Submit applications online at upsconline.nic.in.'],
    applyLink: 'https://upsconline.nic.in',
    notificationLink: '#download-pdf',
    officialWebsite: 'https://upsc.gov.in'
  },
  {
    id: 'kvs-teacher-2026',
    title: 'KVS Teacher Recruitment 2026',
    conductingBody: 'Kendriya Vidyalaya Sangathan (KVS)',
    category: 'teaching',
    categoryLabel: 'Teaching',
    lastDate: 'Nov 30, 2026',
    qualification: 'B.Ed / Post Graduation (PG) / Degree.',
    shortDesc: 'Kendriya Vidyalaya Sangathan (KVS) has announced 8,450 teaching vacancies for PGT, TGT, and PRT teachers.',
    fullDesc: 'Kendriya Vidyalaya Sangathan (KVS) invites applications from eligible educational professionals to join central schools nationwide. Outstanding career opportunities for qualifying PGT and TGT educators.',
    importantDates: {
      appStart: 'Nov 01, 2026',
      lastDateToApply: 'Nov 30, 2026',
      feePaymentLastDate: 'Nov 30, 2026',
      examDate: 'Jan 2027',
      admitCardRelease: 'Dec 2026'
    },
    applicationFee: {
      generalObcEws: '₹1500/-',
      scStPh: '₹0/-',
      allCategoryFemale: '₹1500/-',
      paymentMode: 'Online Debit/Credit or Internet Banking'
    },
    ageLimit: {
      asOfDate: 'Nov 30, 2026',
      minAge: '21 Years',
      maxAge: '40 Years (Post-wise)',
      relaxationNote: 'Age relaxation is applicable as per central directives (Women: 10 years relaxation).'
    },
    vacancies: [
      { postName: 'Post Graduate Teacher (PGT)', totalPosts: '1,420', eligibility: 'Post Graduation + B.Ed degree in relevant subjects' },
      { postName: 'Trained Graduate Teacher (TGT)', totalPosts: '3,110', eligibility: 'Graduation + B.Ed + CTET qualified status' }
    ],
    howToApply: ['Apply online on the official KVS website: kvsangathan.nic.in.'],
    applyLink: 'https://kvsangathan.nic.in',
    notificationLink: '#download-pdf',
    officialWebsite: 'https://kvsangathan.nic.in'
  },
  {
    id: 'isro-scientist-2026',
    title: 'ISRO Scientist Engineer Recruitment 2026',
    conductingBody: 'Indian Space Research Organisation (ISRO)',
    category: 'engineering',
    categoryLabel: 'Engineering',
    lastDate: 'Jul 20, 2026',
    qualification: 'B.E / B.Tech or equivalent degree with minimum 65% marks.',
    shortDesc: 'Indian Space Research Organisation (ISRO) invites applications for Scientist/Engineer "SC" vacancies.',
    fullDesc: 'ISRO Centralized Recruitment Board (ICRB) has published announcements for launching core aerospace careers. Recruitment of Scientist/Engineer "SC" in Mechanical, Electronics, and Computer Science fields.',
    importantDates: {
      appStart: 'Jun 25, 2026',
      lastDateToApply: 'Jul 20, 2026',
      feePaymentLastDate: 'Jul 21, 2026',
      examDate: 'Sep 2026',
      admitCardRelease: 'Aug 2026'
    },
    applicationFee: {
      generalObcEws: '₹250/-',
      scStPh: '₹0/-',
      allCategoryFemale: '₹0/-',
      paymentMode: 'UPI, Net Banking, credit/debit card'
    },
    ageLimit: {
      asOfDate: 'Jul 20, 2026',
      minAge: '18 Years',
      maxAge: '28 Years',
      relaxationNote: 'Relaxations up to 31/33 years for SC/ST and OBC respectively.'
    },
    vacancies: [
      { postName: 'Scientist / Engineer SC (Electronics)', totalPosts: '85', eligibility: 'B.E / B.Tech in Electronics or Telecom with 65% aggregate' },
      { postName: 'Scientist / Engineer SC (Mechanical)', totalPosts: '110', eligibility: 'B.E / B.Tech in Mechanical Engineering' }
    ],
    howToApply: ['Fill the application at isro.gov.in under career section.'],
    applyLink: 'https://isro.gov.in',
    notificationLink: '#download-pdf',
    officialWebsite: 'https://isro.gov.in'
  },
  {
    id: 'sbi-po-2026',
    title: 'SBI PO Recruitment 2026',
    conductingBody: 'State Bank of India (SBI)',
    category: 'bank',
    categoryLabel: 'Banking',
    lastDate: 'Oct 12, 2026',
    qualification: 'Bachelor Degree in any stream.',
    shortDesc: 'State Bank of India (SBI) has released details for the selection of 2,000 Probationary Officers (PO) across branches.',
    fullDesc: 'State Bank of India invites energetic graduates to enter administrative banking hierarchies. High-status position offering rapid promotions, extensive corporate allowances, and banking administration exposure.',
    importantDates: {
      appStart: 'Sep 18, 2026',
      lastDateToApply: 'Oct 12, 2026',
      feePaymentLastDate: 'Oct 12, 2026',
      examDate: 'Nov 2026 (Prelims)',
      admitCardRelease: 'Nov 2026'
    },
    applicationFee: {
      generalObcEws: '₹750/-',
      scStPh: '₹0/-',
      allCategoryFemale: '₹750/-',
      paymentMode: 'Online transaction'
    },
    ageLimit: {
      asOfDate: 'Apr 01, 2026',
      minAge: '21 Years',
      maxAge: '30 Years',
      relaxationNote: 'Standard category bank age exemptions apply.'
    },
    vacancies: [
      { postName: 'Probationary Officer (PO) General', totalPosts: '810', eligibility: 'Bachelor Degree in any stream from a recognized university' },
      { postName: 'Probationary Officer (PO) Quota (OBC/SC/ST/EWS)', totalPosts: '1,190', eligibility: 'Bachelor Degree in any stream with valid cast records' }
    ],
    howToApply: ['Complete online profiles at sbi.co.in/careers.'],
    applyLink: 'https://sbi.co.in/careers',
    notificationLink: '#download-pdf',
    officialWebsite: 'https://sbi.co.in'
  },
  {
    id: 'barc-oces-2026',
    title: 'BARC OCES / DGFS Scientific Officer 2026',
    conductingBody: 'Bhabha Atomic Research Centre (BARC)',
    category: 'engineering',
    categoryLabel: 'Engineering',
    lastDate: 'Feb 15, 2026',
    qualification: 'B.E / B.Tech or M.Sc in relevant Science/Engineering branches.',
    shortDesc: 'BARC OCES/DGFS 2026 training scheme entry for recruiting Scientific Officers (Group A) inside Department of Atomic Energy.',
    fullDesc: 'Bhabha Atomic Research Centre (BARC) invites engineers and scientists to participate in OCES 2026 and DGFS 2026 postgraduate fellowship courses. Directly matching qualified professionals into high-level Indian atomic research.',
    importantDates: {
      appStart: 'Jan 10, 2026',
      lastDateToApply: 'Feb 15, 2026',
      feePaymentLastDate: 'Feb 15, 2026',
      examDate: 'Mar 2026',
      admitCardRelease: 'Feb 2026'
    },
    applicationFee: {
      generalObcEws: '₹500/-',
      scStPh: '₹0/-',
      allCategoryFemale: '₹0/-',
      paymentMode: 'Online Gateway'
    },
    ageLimit: {
      asOfDate: 'Aug 01, 2026',
      minAge: '18 Years',
      maxAge: '26 Years',
      relaxationNote: 'Relaxable for OBC (29 years) and SC/ST (31 years).'
    },
    vacancies: [
      { postName: 'Scientific Officer - Engineering Entry', totalPosts: '180', eligibility: 'B.E / B.Tech with 60% aggregate and valid GATE 2025/2026 score or online test' },
      { postName: 'Scientific Officer - Science Entry', totalPosts: '60', eligibility: 'M.Sc in Physics, Chemistry, or Bioscience' }
    ],
    howToApply: ['Fill online application on barconlineexam.in.'],
    applyLink: 'https://barconlineexam.in',
    notificationLink: '#download-pdf',
    officialWebsite: 'https://barc.gov.in'
  },
  {
    id: 'state-psc-2026',
    title: 'State PSC Provincial Civil Services 2026',
    conductingBody: 'Public Service Commission (PSC)',
    category: 'upsc',
    categoryLabel: 'Civil Services',
    lastDate: 'Apr 30, 2026',
    qualification: 'Bachelor Degree in any stream.',
    shortDesc: 'State Public Service Commission (PSC) General Administration Civil Services recruitment for Sub-Divisional Magistrate (SDM), DSP, and Tehsildar.',
    fullDesc: 'Public Service Commission invites applications for Provincial Civil Services (PCS) examination. Top-tier state bureaucratic officer recruitment including executive, taxation, and administrative fields.',
    importantDates: {
      appStart: 'Apr 01, 2026',
      lastDateToApply: 'Apr 30, 2026',
      feePaymentLastDate: 'Apr 30, 2026',
      examDate: 'Jun 2026 (PCS Prelims)',
      admitCardRelease: 'May 2026'
    },
    applicationFee: {
      generalObcEws: '₹125/-',
      scStPh: '₹65/-',
      allCategoryFemale: '₹65/-',
      paymentMode: 'Online card/net banking'
    },
    ageLimit: {
      asOfDate: 'Jul 01, 2026',
      minAge: '21 Years',
      maxAge: '40 Years',
      relaxationNote: 'Relaxation up to 45 years for state employees and reserved castes.'
    },
    vacancies: [
      { postName: 'Deputy Collector / SDM / DSP Entry', totalPosts: '120', eligibility: 'Graduation in any stream from a recognized university' },
      { postName: 'Block Development Officer (BDO) / Tehsildar', totalPosts: '240', eligibility: 'Graduation in any stream' }
    ],
    howToApply: ['Apply at State PSC portal online.'],
    applyLink: 'https://state.psc.gov.in',
    notificationLink: '#download-pdf',
    officialWebsite: 'https://state.psc.gov.in'
  }
];

export const initialAdmitCards: AdmitCard[] = [
  {
    id: 'admit-1',
    title: 'SSC CGL 2026 Tier 1 Admit Card',
    organization: 'Staff Selection Commission (SSC)',
    releaseDate: 'May 20, 2026',
    examDate: 'Jun 05-15, 2026',
    downloadLink: 'https://ssc.gov.in/admitcard',
    category: 'SSC'
  },
  {
    id: 'admit-2',
    title: 'SBI Clerk Main Exam Admit Card 2026',
    organization: 'State Bank of India (SBI)',
    releaseDate: 'May 28, 2026',
    examDate: 'Jun 10, 2026',
    downloadLink: 'https://sbi.co.in/careers',
    category: 'Banking'
  },
  {
    id: 'admit-3',
    title: 'UPSC IAS Prelims Admit Card 2026',
    organization: 'Union Public Service Commission (UPSC)',
    releaseDate: 'May 10, 2026',
    examDate: 'May 31, 2026',
    downloadLink: 'https://upsc.gov.in/admit-card',
    category: 'UPSC'
  }
];

export const initialResults: ExamResult[] = [
  {
    id: 'res-1',
    title: 'SSC GD Constable Written Result 2026',
    organization: 'Staff Selection Commission (SSC)',
    declareDate: 'May 25, 2026',
    cutOffInfo: 'Gen: 122.5, OBC: 118, EWS: 115, SC: 105, ST: 98',
    downloadResultLink: 'https://ssc.gov.in/results',
    category: 'SSC'
  },
  {
    id: 'res-2',
    title: 'IBPS Clerk XII Final Selected List',
    organization: 'Institute of Banking Personnel Selection (IBPS)',
    declareDate: 'May 18, 2026',
    cutOffInfo: 'State-wise varying. Selected candidates bank allocation detailed in PDF.',
    downloadResultLink: 'https://ibps.in/results',
    category: 'Banking'
  },
  {
    id: 'res-3',
    title: 'UPSC NDA & NA I 2026 Written Result',
    organization: 'Union Public Service Commission (UPSC)',
    declareDate: 'May 29, 2026',
    cutOffInfo: 'Cut-off released along with final merit roster.',
    downloadResultLink: 'https://upsc.gov.in',
    category: 'Defence'
  }
];

// Map remaining salaries and states to all jobs programmatically
const jobSalariesAndStates: Record<string, { salary: string; state: string }> = {
  'defence-cds-2026': { salary: '₹56,100 - ₹1,77,500/- (Lieutenant Pay)', state: 'HR' },
  'teaching-ctet': { salary: '₹44,900 - ₹1,42,400/- per month', state: 'GJ' },
  'engineering-ssc-je': { salary: '₹35,400 - ₹1,12,400/- (Pay Level 6)', state: 'HP' },
  'rbi-grade-b-2026': { salary: '₹1,08,000/- gross per month', state: 'KA' },
  'ssc-chsl-2026': { salary: '₹19,900 - ₹63,200/- (Post-wise)', state: 'JH' },
  'rrb-je-2026': { salary: '₹35,400 - ₹1,12,400/- per month', state: 'KL' },
  'afcat-2-2026': { salary: '₹56,100 - ₹1,10,700/- + MSP Allowance', state: 'MP' },
  'upsc-nda-2026': { salary: '₹56,100/- (Stipend during Cadet course)', state: 'OD' },
  'kvs-teacher-2026': { salary: '₹44,900 - ₹1,42,400/- (Level 7)', state: 'PB' },
  'isro-scientist-2026': { salary: '₹56,100 - ₹1,77,500/- + HRA benefits', state: 'RJ' },
  'sbi-po-2026': { salary: '₹48,480/- basic pay starting JMGS-I scale. Approx CTC ₹21.97 Lacs', state: 'TN' },
  'barc-oces-2026': { salary: '₹56,100/- Basic + high research allow.', state: 'TS' },
  'state-psc-2026': { salary: '₹56,100 - ₹1,77,500/- (SDM/DSP Grade)', state: 'UK' },
};

const staticJobsDateInfo: Record<string, { year: number; postedDate: string }> = {
  'rrb-group-d-2025': { year: 2025, postedDate: '2025-01-23' },
  'ssc-cgl-2026': { year: 2026, postedDate: '2026-06-10' },
  'ibps-po-xv': { year: 2025, postedDate: '2025-09-01' },
  'upsc-cse-2026': { year: 2026, postedDate: '2026-02-10' },
  'rrb-ntpc': { year: 2026, postedDate: '2026-05-12' },
  'defence-cds-2026': { year: 2026, postedDate: '2026-04-12' },
  'teaching-ctet': { year: 2025, postedDate: '2025-10-14' },
  'engineering-ssc-je': { year: 2024, postedDate: '2024-03-28' },
  'rbi-grade-b-2026': { year: 2026, postedDate: '2026-05-20' },
  'ssc-chsl-2026': { year: 2026, postedDate: '2026-05-10' },
  'rrb-je-2026': { year: 2026, postedDate: '2026-06-02' },
  'afcat-2-2026': { year: 2026, postedDate: '2026-06-01' },
  'upsc-nda-2026': { year: 2026, postedDate: '2026-05-15' },
  'kvs-teacher-2026': { year: 2025, postedDate: '2025-12-01' },
  'isro-scientist-2026': { year: 2026, postedDate: '2026-01-15' },
  'sbi-po-2026': { year: 2026, postedDate: '2026-06-18' },
  'barc-oces-2026': { year: 2024, postedDate: '2024-12-10' },
  'state-psc-2026': { year: 2025, postedDate: '2025-08-11' },
};

initialJobs.forEach(job => {
  if (jobSalariesAndStates[job.id]) {
    job.salary = jobSalariesAndStates[job.id].salary;
    job.state = jobSalariesAndStates[job.id].state;
  } else if (!job.salary) {
    job.salary = '₹35,400 - ₹1,12,400/- per month';
    job.state = 'WB';
  }

  if (staticJobsDateInfo[job.id]) {
    job.year = staticJobsDateInfo[job.id].year;
    job.postedDate = staticJobsDateInfo[job.id].postedDate;
  } else {
    if (job.id.includes('2025')) {
      job.year = 2025;
      job.postedDate = '2025-04-20';
    } else if (job.id.includes('2024')) {
      job.year = 2024;
      job.postedDate = '2024-03-15';
    } else {
      job.year = 2026;
      job.postedDate = '2026-06-01';
    }
  }
});

// Programmatically update sbi-po-2026 to have the precise 1,500 vacancies and dates from official notification
const sbiJob = initialJobs.find(j => j.id === 'sbi-po-2026');
if (sbiJob) {
  sbiJob.lastDate = '08-07-2026';
  sbiJob.qualification = 'Graduation in any discipline';
  sbiJob.shortDesc = 'State Bank of India has released the official notification for SBI PO Recruitment 2026, inviting online applications for 1500 Probationary Officer (PO) vacancies under Advertisement No. CRPD/PO/2026-27/09.';
  sbiJob.importantDates = {
    appStart: '18-06-2026',
    lastDateToApply: '08-07-2026',
    feePaymentLastDate: '08-07-2026',
    examDate: 'August 2026 (Prelims) / September 2026 (Mains)',
    admitCardRelease: 'July 2026'
  };
  sbiJob.applicationFee = {
    generalObcEws: '₹750/-',
    scStPh: '₹0/- (Exempted)',
    allCategoryFemale: '₹750/-',
    paymentMode: 'Online gateway via Debit/Credit Card, Net Banking, or UPI'
  };
  sbiJob.ageLimit = {
    asOfDate: '01-04-2026',
    minAge: '21 Years',
    maxAge: '30 Years',
    relaxationNote: 'OBC (Non-Creamy Layer): 3 years, SC/ST: 5 years, PwBD: 10-15 years, Ex-Servicemen: 5 years.'
  };
  sbiJob.vacancies = [
    { postName: 'Unreserved (UR) - Regular', totalPosts: '588', eligibility: 'Graduation in any discipline from a recognized university' },
    { postName: 'Other Backward Classes (OBC) - Regular', totalPosts: '390', eligibility: 'Graduation in any discipline with valid OBC-NCL certificate' },
    { postName: 'Scheduled Caste (SC) - Regular & Backlog', totalPosts: '234', eligibility: 'Graduation in any discipline + Caste certificate' },
    { postName: 'Scheduled Tribe (ST) - Regular & Backlog', totalPosts: '144', eligibility: 'Graduation in any discipline + Caste certificate' },
    { postName: 'Economically Weaker Section (EWS) - Regular', totalPosts: '144', eligibility: 'Graduation in any discipline + EWS asset certificate' }
  ];
}

// Dynamically expand the job database so each state has at least 5 jobs per major category!
const categoriesToSeed: ('ssc' | 'bank' | 'railway' | 'defence' | 'upsc' | 'teaching' | 'engineering' | 'others')[] = [
  'ssc', 'bank', 'railway', 'defence', 'upsc', 'teaching', 'engineering', 'others'
];

const statesListToSeed = [
  'AP', 'AR', 'AS', 'BR', 'CG', 'DL', 'GA', 'GJ', 'HR', 'HP', 'JK', 'JH', 'KA', 'KL', 'MP', 'MH', 'MN', 'ML', 'MZ', 'NL', 'OD', 'PB', 'RJ', 'SK', 'TN', 'TS', 'TR', 'UP', 'UK', 'WB'
];

// Group initialJobs by category for easy cloning templates
const originalJobsByCategory: Record<string, JobCard[]> = {};
initialJobs.forEach(job => {
  if (!originalJobsByCategory[job.category]) {
    originalJobsByCategory[job.category] = [];
  }
  originalJobsByCategory[job.category].push(job);
});

const defaultTemplatesByCat: Record<string, Partial<JobCard>> = {
  ssc: {
    title: 'SSC Selection Post Phase XIV 2026',
    conductingBody: 'Staff Selection Commission (SSC)',
    qualification: 'Class 10th / 12th / Graduate',
    salary: '₹25,500 - ₹81,100/- per month',
    shortDesc: 'Staff Selection Commission invites online applications for recruitment of various Selection Posts across government ministries.',
    fullDesc: 'The Staff Selection Commission (SSC) conducts the Common Recruitment Process for Selection Posts Phase XIV 2026.'
  },
  bank: {
    title: 'SBI Probationary Officer (PO) Recruitment 2026',
    conductingBody: 'State Bank of India (SBI)',
    qualification: 'Graduate in any discipline',
    salary: '₹48,480 - ₹85,920/- basic pay',
    shortDesc: 'State Bank of India has released official notification for recruitment of 1,500 Probationary Officer vacancies.',
    fullDesc: 'State Bank of India (SBI) invites applications for recruitment to Probationary Officer (PO) positions.'
  },
  railway: {
    title: 'RRB NTPC Graduate & Undergraduate Alerts 2026',
    conductingBody: 'Railway Recruitment Board (RRB)',
    qualification: 'Class 12th / Graduate',
    salary: '₹19,900 - ₹35,400/- per month',
    shortDesc: 'Indian Railways invites applications for Non-Technical Popular Categories (NTPC) vacancies including Clerks, Station Masters and Typists.',
    fullDesc: 'Railway Recruitment Boards (RRB) invites online applications for recruitment under CEN 2026.'
  },
  defence: {
    title: 'Indian Army Agniveer Rally Recruitment 2026',
    conductingBody: 'Indian Army',
    qualification: 'Class 10th / 12th Pass',
    salary: '₹30,000 - ₹40,000/- package',
    shortDesc: 'Indian Army invites online registration for Agniveer General Duty, Technical, and Clerk vacancies under Agnipath Scheme.',
    fullDesc: 'The Indian Army recruitment directorate announces Agniveer physical selection and written test schedules.'
  },
  upsc: {
    title: 'UPSC Civil Services CSE Preliminary 2026',
    conductingBody: 'Union Public Service Commission (UPSC)',
    qualification: 'Bachelor\'s Degree in any stream',
    salary: '₹56,100/- starting basic scale',
    shortDesc: 'Union Public Service Commission invites online forms for IAS, IPS, IFS administrative and police service exams.',
    fullDesc: 'The Civil Services Examination (CSE) is a national competitive exam conducted by UPSC.'
  },
  teaching: {
    title: 'CTET Central Teacher Eligibility Test Paper I & II',
    conductingBody: 'Central Board of Secondary Education (CBSE)',
    qualification: 'Diploma in Education / B.Ed / Graduation',
    salary: '₹35,400 - ₹1,12,400/- per month',
    shortDesc: 'CBSE conducts the Central Teacher Eligibility Test (CTET) 2026 for teaching eligibility in Class I to VIII schools.',
    fullDesc: 'CBSE conducts the national level CTET exam twice a year.'
  },
  engineering: {
    title: 'ISRO Scientific Officer & Engineer Recruitments 2026',
    conductingBody: 'Indian Space Research Organisation (ISRO)',
    qualification: 'B.E. / B.Tech / Diploma in engineering',
    salary: '₹56,100 - ₹1,77,500/- with HRA benefits',
    shortDesc: 'ISRO invites online applications from eligible engineering graduates for scientist and engineer postings.',
    fullDesc: 'The Indian Space Research Organisation (ISRO) is hiring young and passionate engineering graduates.'
  },
  others: {
    title: 'State High Court Clerk & Stenographer Recruitment 2026',
    conductingBody: 'State High Court / Subordinate Judiciary',
    qualification: 'Graduation / Typing certification',
    salary: '₹19,900 - ₹63,200/- per month',
    shortDesc: 'State Judicial Department invites applications for Junior Assistants, Clerks, and Stenographers in District Courts.',
    fullDesc: 'Judicial services of the state invites applications for vacancy fulfillments of clerical cadres.'
  }
};

const stateNamesMap: Record<string, string> = {
  'AP': 'Andhra Pradesh', 'AR': 'Arunachal Pradesh', 'AS': 'Assam', 'BR': 'Bihar', 'CG': 'Chhattisgarh', 'DL': 'Delhi',
  'GA': 'Goa', 'GJ': 'Gujarat', 'HR': 'Haryana', 'HP': 'Himachal Pradesh', 'JK': 'Jammu & Kashmir', 'JH': 'Jharkhand',
  'KA': 'Karnataka', 'KL': 'Kerala', 'MP': 'Madhya Pradesh', 'MH': 'Maharashtra', 'MN': 'Manipur', 'ML': 'Meghalaya',
  'MZ': 'Mizoram', 'NL': 'Nagaland', 'OD': 'Odisha', 'PB': 'Punjab', 'RJ': 'Rajasthan', 'SK': 'Sikkim',
  'TN': 'Tamil Nadu', 'TS': 'Telangana', 'TR': 'Tripura', 'UP': 'Uttar Pradesh', 'UK': 'Uttarakhand', 'WB': 'West Bengal'
};

const getStatePSCAbbr = (stateCode: string): string => {
  const pscMap: Record<string, string> = {
    'AP': 'APPSC', 'BR': 'BPSC', 'UP': 'UPPSC', 'MH': 'MPSC', 'TN': 'TNPSC', 'TS': 'TSPSC', 'WB': 'WBPSC', 'MP': 'MPPSC', 'KA': 'KPSC', 'KL': 'KPSC', 'GJ': 'GPSC', 'RJ': 'RPSC', 'HR': 'HPSC', 'PB': 'PPSC', 'JH': 'JPSC', 'AS': 'APSC', 'JK': 'JKPSC', 'UK': 'UKPSC', 'CG': 'CGPSC', 'HP': 'HPPSC', 'DL': 'DSSSB'
  };
  return pscMap[stateCode] || `${stateCode}PSC`;
};

// Seed loop
statesListToSeed.forEach(state => {
  const stateName = stateNamesMap[state] || state;
  categoriesToSeed.forEach(category => {
    // How many jobs exist for this category AND state?
    const existingCount = initialJobs.filter(j => j.category === category && j.state === state).length;
    const needed = 5 - existingCount;

    for (let i = 0; i < needed; i++) {
      const templates = originalJobsByCategory[category] || [];
      const template = templates[i % templates.length] || defaultTemplatesByCat[category];
      const jobIdx = i + 1;
      const id = `${category}-${state.toLowerCase()}-seeded-${jobIdx}`;

      // Custom title generation depending on state and index
      const jobTitles: Record<string, string[]> = {
        ssc: [
          `${stateName} Public Service Commission (${getStatePSCAbbr(state)}) Junior Assistant 2026`,
          `SSC Combined Higher Secondary (CHSL) Postings in ${stateName}`,
          `SSC Multitasking Staff (MTS) Vacancies for ${stateName} Circle`,
          `SSC Senior Sub-Inspector Exam Alerts (${stateName} Quota)`,
          `SSC Division Clerk & Auditor posts under ${stateName} Directorate`
        ],
        bank: [
          `${stateName} Central Co-operative Bank Clerk & Assistant Recruitment`,
          `State Bank of India (SBI) Junior Associate (${stateName} Circle)`,
          `Punjab National Bank Apprentice & Manager Jobs in ${stateName}`,
          `Bank of Baroda Specialist Officer (SO) Posting - ${stateName} Branch`,
          `Canara Bank Probationary Officer Positions in ${stateName}`
        ],
        railway: [
          `Railway Recruitment Cell (RRC) Apprentice Rally for ${stateName}`,
          `RRB Station Master & Pointsman Vacancy (${stateName} Junctions)`,
          `${stateName} Metro Rail Assistant Manager & Technical Posts`,
          `RRB Goods Guard & Commercial Clerk Positions - ${stateName} Region`,
          `Railway Signal & Telecommunication Assistant Recruitment (${stateName})`
        ],
        defence: [
          `Indian Army Agniveer Physical Selection Rally in ${stateName}`,
          `State Police Constable & Sub-Inspector Openings 2026 (${stateName})`,
          `Indian Air Force Group Y Recruitment Board - ${stateName} Rally`,
          `Sainik School Instructor & Physical Trainer vacancies in ${stateName}`,
          `State Home Guard Civil Security Officer recruitment - ${stateName}`
        ],
        upsc: [
          `${stateName} State Civil Service Commission Executive Officer (PCS)`,
          `UPSC Geological & Statistical Officer Postings in ${stateName}`,
          `UPSC Administrative Cadet Training and Development Center (${stateName})`,
          `UPSC Combined Medical Services General Practitioner in ${stateName}`,
          `State Revenue Inspector Combined Preliminary Exam 2026 (${stateName})`
        ],
        teaching: [
          `${stateName} Teacher Eligibility Test (TET) Paper I & II Online Form`,
          `KVS primary Teacher vacancies across ${stateName} region`,
          `State Education Board PGT/TGT Lecturer & Principal Jobs (${stateName})`,
          `Model School Senior Mathematics & Science Instructor in ${stateName}`,
          `Nursery Teacher Training (NTT) official recruitment of ${stateName}`
        ],
        engineering: [
          `ISRO Research Facility Technician & Junior Engineer in ${stateName}`,
          `BARC Nuclear Science Laboratory Scientific Officer (${stateName} Wing)`,
          `SSC Junior Engineer (JE) Civil/Mechanical - ${stateName} Projects`,
          `State Power Corporation Electrical & Mechanical Junior Engineer (${stateName})`,
          `DRDO Defense Laboratory Research Scientist Entry Scheme (${stateName})`
        ],
        others: [
          `${stateName} High Court Clerk & Typist Recruitment 2026`,
          `State Forest Department Guard & Forester alerts in ${stateName}`,
          `District Courts Stenographer & typist vacancies - ${stateName} Judicial District`,
          `${stateName} State Cooperative Department Sub-Inspector / Auditor`,
          `Municipal Corporation Clerk and Field Staff Recruitment (${stateName})`
        ]
      };

      const titles = jobTitles[category] || [`${template.title} - ${stateName} Circle`];
      let title = titles[i % titles.length];

      // Distribute the years beautifully
      const seededYear = i % 3 === 0 ? 2026 : i % 3 === 1 ? 2025 : 2024;
      title = title.replace(/2026/g, String(seededYear));

      // Construct appropriate postedDate
      let seededDate = '2026-05-15';
      if (seededYear === 2025) {
        seededDate = '2025-06-' + String(10 + (i % 20)).padStart(2, '0');
      } else if (seededYear === 2024) {
        seededDate = '2024-04-' + String(10 + (i % 20)).padStart(2, '0');
      } else {
        seededDate = '2026-05-' + String(10 + (i % 20)).padStart(2, '0');
      }

      // Handle conducting body name change for state PSC junior assistants
      let conductingBody = template.conductingBody || 'Staff Selection Commission (SSC)';
      if (category === 'ssc' && i % titles.length === 0) {
        conductingBody = `${stateName} Public Service Commission (${getStatePSCAbbr(state)})`;
      }

      const newJob: JobCard = {
        ...template,
        id,
        title,
        conductingBody,
        state,
        category: category as any,
        categoryLabel: template.categoryLabel || category.toUpperCase(),
        year: seededYear,
        postedDate: seededDate
      } as JobCard;

      initialJobs.push(newJob);
    }
  });
});

