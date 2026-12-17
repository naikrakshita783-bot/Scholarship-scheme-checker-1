export type SchemeProvider = 'Central' | 'Karnataka State' | 'Private' | 'State Government';

export type SchemeCategoryGroup =
  | 'Central'
  | 'Private'
  | 'State';

export interface SchemeEligibility {
  minMarks: number;
  maxIncome: number;
  castes: string[];
  genders: string[];
  courses: string[];
  domicile: string;
}

export interface ScholarshipScheme {
  id: string;
  name: string;
  provider: SchemeProvider;
  categoryGroup: SchemeCategoryGroup;
  states: string[];
  officialWebsite: string;
  amount: string;
  numericAmount: number;
  description: string;
  eligibility: SchemeEligibility;
  lastDate: string;
  documentsRequired: string[];
  disabilityRequired?: boolean;
}

export interface EligibilityFilterInput {
  state: string;
  caste: string;
  income: number;
  marks: number;
  gender: string;
  course: string;
  disability?: boolean;
}

export const ALL_INDIAN_STATES_AND_UTS: string[] = [
  // 28 States
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  // 8 Union Territories
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry'
];

export const REAL_SCHEMES: ScholarshipScheme[] = [
  // =========================================================================
  // 1. CENTRAL SCHEMES (15) — states: ["All India"]
  // =========================================================================
  {
    id: 'central-nsp-post-matric-sc',
    name: 'Post-Matric Scholarship for SC Students (NSP)',
    provider: 'Central',
    categoryGroup: 'Central',
    states: ['All India'],
    officialWebsite: 'https://scholarships.gov.in/',
    amount: 'Rs. 7,000 - Rs. 13,500/year',
    numericAmount: 13500,
    description: 'Ministry of Social Justice & Empowerment scheme supporting Scheduled Caste students in post-matriculation and higher education across India.',
    eligibility: {
      minMarks: 50,
      maxIncome: 250000,
      castes: ['SC'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS', 'PhD / Research'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'SC Caste Certificate', 'Income Certificate', 'Marks Card', 'Bank Passbook']
  },
  {
    id: 'central-nsp-post-matric-obc',
    name: 'PM-YASASVI Post-Matric Scholarship for OBC Students (NSP)',
    provider: 'Central',
    categoryGroup: 'Central',
    states: ['All India'],
    officialWebsite: 'https://scholarships.gov.in/',
    amount: 'Rs. 5,000 - Rs. 20,000/year',
    numericAmount: 20000,
    description: 'Central assistance for OBC, EBC, and DNT students pursuing Class 11 onwards up to doctoral studies.',
    eligibility: {
      minMarks: 50,
      maxIncome: 250000,
      castes: ['OBC'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS', 'PhD / Research'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'OBC Non-Creamy Layer Certificate', 'Income Certificate', 'Marks Card', 'Fee Receipt']
  },
  {
    id: 'central-nsp-post-matric-st',
    name: 'Post-Matric Scholarship Scheme for ST Students (NSP)',
    provider: 'Central',
    categoryGroup: 'Central',
    states: ['All India'],
    officialWebsite: 'https://scholarships.gov.in/',
    amount: 'Rs. 7,000 - Rs. 12,000/year',
    numericAmount: 12000,
    description: 'Ministry of Tribal Affairs scholarship providing tuition reimbursement and maintenance stipend for Scheduled Tribe students.',
    eligibility: {
      minMarks: 45,
      maxIncome: 250000,
      castes: ['ST'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS', 'PhD / Research'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'ST Tribe Certificate', 'Income Certificate', 'Marks Card', 'Bonafide Certificate']
  },
  {
    id: 'central-nsp-merit-cum-means',
    name: 'Merit-cum-Means Scholarship for Professional & Technical Courses',
    provider: 'Central',
    categoryGroup: 'Central',
    states: ['All India'],
    officialWebsite: 'https://scholarships.gov.in/',
    amount: 'Rs. 20,000/year + Course Fee',
    numericAmount: 20000,
    description: 'Supports meritorious Minority community students pursuing professional and technical undergraduate or postgraduate degrees.',
    eligibility: {
      minMarks: 50,
      maxIncome: 250000,
      castes: ['Minority'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Engineering / B.Tech', 'Medical / MBBS', 'Undergraduate (UG)', 'Postgraduate (PG)'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Minority Community Certificate', 'Income Certificate', 'Marks Card (min 50%)', 'Institute Verification']
  },
  {
    id: 'central-nsp-pre-matric',
    name: 'Pre-Matric Scholarship Scheme (Classes 9 & 10)',
    provider: 'Central',
    categoryGroup: 'Central',
    states: ['All India'],
    officialWebsite: 'https://scholarships.gov.in/',
    amount: 'Rs. 3,500 - Rs. 7,000/year',
    numericAmount: 7000,
    description: 'Central government pre-matric financial aid for SC, ST, OBC, and Minority school students across India.',
    eligibility: {
      minMarks: 50,
      maxIncome: 250000,
      castes: ['SC', 'ST', 'OBC', 'Minority'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['High School (10th)'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Caste Certificate', 'Income Certificate', 'Previous Marks Sheet', 'School Bonafide']
  },
  {
    id: 'central-nsp-top-class-sc',
    name: 'Top Class Education Scheme for SC Students',
    provider: 'Central',
    categoryGroup: 'Central',
    states: ['All India'],
    officialWebsite: 'https://scholarships.gov.in/',
    amount: 'Up to Rs. 2,00,000/year',
    numericAmount: 200000,
    description: 'Covers full tuition fee, living allowance, and laptop grant for SC students admitted to IITs, IIMs, NITs, AIIMS, and premier institutes.',
    eligibility: {
      minMarks: 60,
      maxIncome: 800000,
      castes: ['SC'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Undergraduate (UG)', 'Engineering / B.Tech', 'Medical / MBBS', 'Postgraduate (PG)'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'SC Caste Certificate', 'Income Certificate', 'Admission Proof', 'Fee Receipt']
  },
  {
    id: 'central-nsp-nmms',
    name: 'National Means-cum-Merit Scholarship (NMMS)',
    provider: 'Central',
    categoryGroup: 'Central',
    states: ['All India'],
    officialWebsite: 'https://scholarships.gov.in/',
    amount: 'Rs. 12,000/year',
    numericAmount: 12000,
    description: 'Department of School Education & Literacy scholarship for meritorious students from economically weaker families in Classes 9 to 12.',
    eligibility: {
      minMarks: 55,
      maxIncome: 350000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['High School (10th)', 'Higher Secondary (12th)'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'NMMS Rank Card', 'Income Certificate', 'Marks Card (min 55%)', 'Bank Passbook']
  },
  {
    id: 'central-nsp-pmss-capf',
    name: "Prime Minister's Scholarship Scheme (PMSS) for CAPF & Ex-Servicemen",
    provider: 'Central',
    categoryGroup: 'Central',
    states: ['All India'],
    officialWebsite: 'https://scholarships.gov.in/',
    amount: 'Rs. 30,000 - Rs. 36,000/year',
    numericAmount: 36000,
    description: 'Scholarship for dependent wards and widows of CAPF, Assam Rifles, Ex-Servicemen (KSB), and State Police personnel in professional courses.',
    eligibility: {
      minMarks: 60,
      maxIncome: 1500000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Undergraduate (UG)', 'Engineering / B.Tech', 'Medical / MBBS', 'Postgraduate (PG)'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Service / Discharge Certificate', 'Qualifying Marks Card (min 60%)', 'Bonafide Certificate']
  },
  {
    id: 'central-nsp-csss',
    name: 'Central Sector Scheme of Scholarships for College and University Students',
    provider: 'Central',
    categoryGroup: 'Central',
    states: ['All India'],
    officialWebsite: 'https://scholarships.gov.in/',
    amount: 'Rs. 12,000 - Rs. 20,000/year',
    numericAmount: 20000,
    description: 'Ministry of Education merit scholarship for top 80th percentile Class 12 graduates pursuing regular UG and PG degrees.',
    eligibility: {
      minMarks: 80,
      maxIncome: 450000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Class 12 Marks Card', 'Income Certificate', 'College Admission Receipt', 'Bank Passbook']
  },
  {
    id: 'central-nsp-begum-hazrat-mahal',
    name: 'Begum Hazrat Mahal National Scholarship (Girls)',
    provider: 'Central',
    categoryGroup: 'Central',
    states: ['All India'],
    officialWebsite: 'https://scholarships.gov.in/',
    amount: 'Rs. 5,000 - Rs. 6,000/year',
    numericAmount: 6000,
    description: 'Maulana Azad Education Foundation scholarship for meritorious minority girl students studying in Classes 9 to 12.',
    eligibility: {
      minMarks: 50,
      maxIncome: 200000,
      castes: ['Minority'],
      genders: ['Female'],
      courses: ['High School (10th)', 'Higher Secondary (12th)'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Minority Certificate', 'Income Certificate', 'Previous Marks Card', 'School Verification']
  },
  {
    id: 'central-inspire-she',
    name: 'INSPIRE Scholarship for Higher Education (SHE) — DST',
    provider: 'Central',
    categoryGroup: 'Central',
    states: ['All India'],
    officialWebsite: 'https://online-inspire.gov.in/',
    amount: 'Rs. 80,000/year',
    numericAmount: 80000,
    description: 'Department of Science & Technology scholarship for top 1% Class 12 science students pursuing B.Sc. or M.Sc. in Natural Sciences.',
    eligibility: {
      minMarks: 85,
      maxIncome: 1500000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Undergraduate (UG)', 'Postgraduate (PG)'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Class 12 Marks Card / Rank Letter', 'College Endorsement Certificate', 'Bank Passbook']
  },
  {
    id: 'central-aicte-pragati',
    name: 'AICTE Pragati Scholarship for Girl Students (Technical)',
    provider: 'Central',
    categoryGroup: 'Central',
    states: ['All India'],
    officialWebsite: 'https://www.aicte-india.org/schemes/students-development-schemes/Pragati',
    amount: 'Rs. 50,000/year',
    numericAmount: 50000,
    description: 'AICTE scheme supporting girl students enrolled in first year of AICTE-approved Technical Degree or Diploma courses.',
    eligibility: {
      minMarks: 50,
      maxIncome: 800000,
      castes: ['All'],
      genders: ['Female'],
      courses: ['Diploma', 'Engineering / B.Tech'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Class 10/12 Marks Card', 'Income Certificate (<= Rs. 8L)', 'AICTE College Admission Letter']
  },
  {
    id: 'central-aicte-saksham',
    name: 'AICTE Saksham Scholarship for Specially-Abled Students',
    provider: 'Central',
    categoryGroup: 'Central',
    states: ['All India'],
    officialWebsite: 'https://www.aicte-india.org/schemes/students-development-schemes/Saksham',
    amount: 'Rs. 50,000/year',
    numericAmount: 50000,
    description: 'AICTE grant providing Rs. 50,000/year to students with >=40% disability pursuing Technical Degree or Diploma education.',
    eligibility: {
      minMarks: 45,
      maxIncome: 800000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Diploma', 'Engineering / B.Tech'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'UDID / Disability Certificate (>= 40%)', 'Income Certificate', 'Marks Card & Admission Proof'],
    disabilityRequired: true
  },
  {
    id: 'central-ugc-single-girl-child',
    name: 'PG Indira Gandhi Scholarship for Single Girl Child (UGC)',
    provider: 'Central',
    categoryGroup: 'Central',
    states: ['All India'],
    officialWebsite: 'https://scholarships.gov.in/',
    amount: 'Rs. 36,200/year',
    numericAmount: 36200,
    description: 'UGC merit scholarship for single girl children pursuing full-time first-year Postgraduate degrees across recognized universities.',
    eligibility: {
      minMarks: 55,
      maxIncome: 1500000,
      castes: ['All'],
      genders: ['Female'],
      courses: ['Postgraduate (PG)'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Single Girl Child Affidavit', 'UG Degree Marks Card', 'PG Admission Proof']
  },
  {
    id: 'central-vidya-lakshmi-csis',
    name: 'Vidya Lakshmi / Central Sector Interest Subsidy (CSIS)',
    provider: 'Central',
    categoryGroup: 'Central',
    states: ['All India'],
    officialWebsite: 'https://www.vidyalakshmi.co.in/',
    amount: '100% Moratorium Interest Subsidy',
    numericAmount: 40000,
    description: 'Ministry of Education interest subsidy during moratorium on educational loans up to Rs. 10 Lakhs for economically weaker students.',
    eligibility: {
      minMarks: 50,
      maxIncome: 450000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Income Certificate (<= Rs. 4.5L)', 'Marks Card', 'Admission Letter', 'Vidya Lakshmi Portal Form']
  },
  {
    id: 'central-aicte-swanath',
    name: 'AICTE Swanath Scholarship Scheme (B.E. / B.Tech / Diploma)',
    provider: 'Central',
    categoryGroup: 'Central',
    states: ['All India'],
    officialWebsite: 'https://www.aicte-india.org/schemes/students-development-schemes/Swanath',
    amount: 'Rs. 50,000/year',
    numericAmount: 50000,
    description: 'AICTE technical education scholarship providing Rs. 50,000/year for eligible B.E., B.Tech, and Engineering Diploma students.',
    eligibility: {
      minMarks: 45,
      maxIncome: 800000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Engineering / B.Tech', 'Diploma'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'AICTE Institution Bonafide', 'Income Certificate (<= Rs. 8L)', 'Marks Card']
  },
  {
    id: 'private-ffe-engineering',
    name: 'Foundation For Excellence (FFE) Engineering Scholarship',
    provider: 'Private',
    categoryGroup: 'Private',
    states: ['All India'],
    officialWebsite: 'https://ffe.org/scholarships/',
    amount: 'Rs. 50,000/year',
    numericAmount: 50000,
    description: 'Merit-cum-means scholarship specifically for bright students pursuing B.E. or B.Tech engineering degrees across India.',
    eligibility: {
      minMarks: 70,
      maxIncome: 300000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Engineering / B.Tech'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Class 12 Marks Card (min 70%)', 'Family Income Certificate (<= Rs. 3L)', 'B.E./B.Tech Admission Letter']
  },
  {
    id: 'private-nsf-engineering',
    name: 'North South Foundation (NSF) Engineering Scholarship',
    provider: 'Private',
    categoryGroup: 'Private',
    states: ['All India'],
    officialWebsite: 'https://www.northsouth.org/public/IndiaScholarships/CollegeScholarships',
    amount: 'Rs. 30,000/year',
    numericAmount: 30000,
    description: 'Need-based merit scholarship supporting undergraduate engineering (B.E. / B.Tech) students from low-income families.',
    eligibility: {
      minMarks: 75,
      maxIncome: 250000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Engineering / B.Tech'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Class 12 Marks Card', 'Income Certificate', 'Engineering College Admission Receipt']
  },

  // =========================================================================
  // 2. PRIVATE SCHEMES (10) — states: ["All India"]
  // =========================================================================
  {
    id: 'private-sitaram-jindal',
    name: 'Sitaram Jindal Foundation Scholarship Scheme',
    provider: 'Private',
    categoryGroup: 'Private',
    states: ['All India'],
    officialWebsite: 'https://www.sitaramjindalfoundation.org/scholarships-for-students-in-india.php',
    amount: 'Rs. 6,000 - Rs. 38,400/year',
    numericAmount: 38400,
    description: 'Nationwide philanthropic scholarship for meritorious students in Class 11/12, ITI, Diploma, UG, PG, Engineering, and Medicine.',
    eligibility: {
      minMarks: 60,
      maxIncome: 400000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Marks Card', 'Family Income Certificate', 'Principal Recommendation', 'Fee Certificate']
  },
  {
    id: 'private-reliance-foundation',
    name: 'Reliance Foundation Undergraduate Scholarship',
    provider: 'Private',
    categoryGroup: 'Private',
    states: ['All India'],
    officialWebsite: 'https://www.scholarships.reliancefoundation.org/',
    amount: 'Up to Rs. 2,00,000 (Total UG Grant)',
    numericAmount: 50000,
    description: 'Merit-cum-means scholarship supporting 5,000 bright first-year undergraduate students across all streams in India.',
    eligibility: {
      minMarks: 60,
      maxIncome: 1500000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Undergraduate (UG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Class 12 Marks Card (min 60%)', 'Family Income Proof', 'College Enrollment Proof']
  },
  {
    id: 'private-hdfc-parivartan',
    name: "HDFC Bank Parivartan's ECSS Programme",
    provider: 'Private',
    categoryGroup: 'Private',
    states: ['All India'],
    officialWebsite: 'https://www.hdfcbank.com/personal/about-us/corporate-social-responsibility/parivartan',
    amount: 'Rs. 15,000 - Rs. 75,000/year',
    numericAmount: 75000,
    description: 'Educational Crisis Scholarship Support for school, diploma, UG, and PG students across India facing financial crisis.',
    eligibility: {
      minMarks: 55,
      maxIncome: 250000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['High School (10th)', 'Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Previous Marks Card (min 55%)', 'Income Proof', 'Admission / Fee Receipt']
  },
  {
    id: 'private-tata-trusts',
    name: 'Tata Trusts Means Grant & College Scholarship',
    provider: 'Private',
    categoryGroup: 'Private',
    states: ['All India'],
    officialWebsite: 'https://www.tatatrusts.org/our-work/individual-grants-programme/education-grants',
    amount: 'Up to Rs. 50,000/year',
    numericAmount: 50000,
    description: 'Tata Trusts higher education grant supporting Indian undergraduate and postgraduate students in medical, engineering, and sciences.',
    eligibility: {
      minMarks: 60,
      maxIncome: 400000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Marks Card', 'Family Income Proof', 'Fee Receipt & Bank Details']
  },
  {
    id: 'private-loreal-women-science',
    name: "L'Oréal India For Young Women in Science Scholarship",
    provider: 'Private',
    categoryGroup: 'Private',
    states: ['All India'],
    officialWebsite: 'https://www.loreal.com/en/india/',
    amount: 'Up to Rs. 2,50,000 (Graduation)',
    numericAmount: 62500,
    description: 'Supports Class 12 science girl graduates across India pursuing higher studies in Science, Engineering, or Medical fields.',
    eligibility: {
      minMarks: 85,
      maxIncome: 600000,
      castes: ['All'],
      genders: ['Female'],
      courses: ['Undergraduate (UG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Class 12 Science Marks Card (min 85%)', 'Income Certificate', 'College Admission Proof']
  },
  {
    id: 'private-santoor-scholarship',
    name: 'Santoor Scholarship Programme (Wipro)',
    provider: 'Private',
    categoryGroup: 'Private',
    states: ['All India'],
    officialWebsite: 'https://www.santoorscholarships.com/',
    amount: 'Rs. 24,000/year',
    numericAmount: 24000,
    description: 'Wipro Consumer Care CSR initiative empowering young women from underprivileged backgrounds pursuing undergraduate degrees.',
    eligibility: {
      minMarks: 50,
      maxIncome: 300000,
      castes: ['All'],
      genders: ['Female'],
      courses: ['Undergraduate (UG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Class 10 & 12 Marks Cards', 'Income Proof', 'UG College Admission Letter']
  },
  {
    id: 'private-colgate-smile',
    name: 'Colgate Keep India Smiling Foundational Scholarship',
    provider: 'Private',
    categoryGroup: 'Private',
    states: ['All India'],
    officialWebsite: 'https://www.colgate.com/en-in/keep-india-smiling',
    amount: 'Rs. 20,000 - Rs. 30,000/year',
    numericAmount: 30000,
    description: 'Colgate-Palmolive India scholarship supporting deserving students across India in Class 11/12, Graduation, Diploma, and BDS.',
    eligibility: {
      minMarks: 60,
      maxIncome: 500000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Medical / MBBS'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Previous Board Marks Card (min 60%)', 'Family Income Certificate', 'Admission Proof']
  },
  {
    id: 'private-byjus-bnat',
    name: "BYJU'S National Scholarship Test (BNAT) / Education for All",
    provider: 'Private',
    categoryGroup: 'Private',
    states: ['All India'],
    officialWebsite: 'https://byjus.com/bnat/',
    amount: 'Up to 100% Tuition Scholarship',
    numericAmount: 25000,
    description: 'Merit-based nationwide scholarship test offering up to 100% tuition fee waiver for Classes 4 to 12 students.',
    eligibility: {
      minMarks: 50,
      maxIncome: 800000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['High School (10th)', 'Higher Secondary (12th)'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card / School ID', 'Previous Class Marks Card', 'BNAT Scorecard']
  },
  {
    id: 'private-kotak-kanya',
    name: 'Kotak Kanya Scholarship',
    provider: 'Private',
    categoryGroup: 'Private',
    states: ['All India'],
    officialWebsite: 'https://www.kotakeducationfoundation.org/kotak-kanya-scholarship/',
    amount: 'Up to Rs. 1,50,000/year',
    numericAmount: 150000,
    description: 'Kotak Education Foundation CSR scholarship for meritorious girl students pursuing professional degrees like Engineering and MBBS.',
    eligibility: {
      minMarks: 75,
      maxIncome: 600000,
      castes: ['All'],
      genders: ['Female'],
      courses: ['Engineering / B.Tech', 'Medical / MBBS', 'Undergraduate (UG)'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Class 12 Marks Card (min 75%)', 'Income Certificate', 'Institute Admission Proof']
  },
  {
    id: 'private-azim-premji',
    name: 'Azim Premji Foundation Scholarship',
    provider: 'Private',
    categoryGroup: 'Private',
    states: ['All India'],
    officialWebsite: 'https://azimpremjifoundation.org/what-we-do/education/azim-premji-scholarship/',
    amount: 'Rs. 30,000/year',
    numericAmount: 30000,
    description: 'Annual tuition and living support for girl students from government schools pursuing undergraduate degrees or diplomas.',
    eligibility: {
      minMarks: 50,
      maxIncome: 400000,
      castes: ['All'],
      genders: ['Female'],
      courses: ['Diploma', 'Undergraduate (UG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'All India'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Class 10 & 12 Govt School Marks Card', 'Admission Fee Receipt', 'Bank Passbook']
  },

  // =========================================================================
  // 3. KARNATAKA SCHEMES (10) — states: ["Karnataka"] (ssp.karnataka.gov.in)
  // =========================================================================
  {
    id: 'ka-ssp-vidyasiri',
    name: 'Vidyasiri Food and Accommodation Assistance Scheme',
    provider: 'Karnataka State',
    categoryGroup: 'State',
    states: ['Karnataka'],
    officialWebsite: 'https://ssp.postmatric.karnataka.gov.in/',
    amount: 'Rs. 15,000/year',
    numericAmount: 15000,
    description: 'Karnataka Backward Classes Welfare Department scheme providing Rs. 1,500/month food and hostel maintenance via SSP.',
    eligibility: {
      minMarks: 50,
      maxIncome: 250000,
      castes: ['OBC', 'SC', 'ST', 'Minority'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Karnataka'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Karnataka Caste & Income Certificate (RD)', 'Marks Card', 'SSP ID']
  },
  {
    id: 'ka-ssp-post-matric',
    name: 'Karnataka SSP Post-Matric Scholarship',
    provider: 'Karnataka State',
    categoryGroup: 'State',
    states: ['Karnataka'],
    officialWebsite: 'https://ssp.postmatric.karnataka.gov.in/',
    amount: 'Rs. 5,000 - Rs. 25,000/year',
    numericAmount: 25000,
    description: 'Karnataka State Scholarship Portal flagship post-matric maintenance and fee reimbursement for SC, ST, OBC, and Minority students.',
    eligibility: {
      minMarks: 45,
      maxIncome: 250000,
      castes: ['SC', 'ST', 'OBC', 'Minority'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS', 'PhD / Research'],
      domicile: 'Karnataka'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Caste & Income Certificate (RD)', 'Marks Card', 'College Registration Number']
  },
  {
    id: 'ka-ssp-pre-matric',
    name: 'Karnataka SSP Pre-Matric Scholarship',
    provider: 'Karnataka State',
    categoryGroup: 'State',
    states: ['Karnataka'],
    officialWebsite: 'https://ssp.karnataka.gov.in/',
    amount: 'Rs. 1,500 - Rs. 4,000/year',
    numericAmount: 4000,
    description: 'Karnataka SSP pre-matric assistance for Classes 1 to 10 students from SC, ST, OBC, and Minority families.',
    eligibility: {
      minMarks: 40,
      maxIncome: 200000,
      castes: ['SC', 'ST', 'OBC', 'Minority'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['High School (10th)'],
      domicile: 'Karnataka'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['SATS ID', 'Aadhaar Card', 'Caste & Income Certificate', 'Bank Passbook']
  },
  {
    id: 'ka-ssp-fee-concession',
    name: 'Karnataka Fee Concession & Reimbursement Scheme',
    provider: 'Karnataka State',
    categoryGroup: 'State',
    states: ['Karnataka'],
    officialWebsite: 'https://ssp.postmatric.karnataka.gov.in/',
    amount: 'Full / Partial Tuition Fee Reimbursement',
    numericAmount: 30000,
    description: 'Statutory tuition, lab, and examination fee reimbursement for Karnataka Cat-1, 2A, 3A, 3B, SC, and ST students.',
    eligibility: {
      minMarks: 50,
      maxIncome: 250000,
      castes: ['OBC', 'SC', 'ST'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Karnataka'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Caste & Income Certificate', 'College Fee Receipt', 'Marks Card']
  },
  {
    id: 'ka-ssp-vidya-samunnathi',
    name: 'Karnataka Vidya Samunnathi / Unnathi Scheme',
    provider: 'Karnataka State',
    categoryGroup: 'State',
    states: ['Karnataka'],
    officialWebsite: 'https://ssp.postmatric.karnataka.gov.in/',
    amount: 'Rs. 10,000 - Rs. 25,000/year',
    numericAmount: 25000,
    description: 'Financial assistance for meritorious economically weaker and backward class Karnataka students in higher and professional courses.',
    eligibility: {
      minMarks: 60,
      maxIncome: 350000,
      castes: ['General', 'EWS', 'OBC'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Karnataka'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Karnataka Income / EWS Certificate', 'Marks Card', 'Admission Proof']
  },
  {
    id: 'ka-ssp-minority',
    name: 'Karnataka Minority Post-Matric & Merit-cum-Means Scholarship',
    provider: 'Karnataka State',
    categoryGroup: 'State',
    states: ['Karnataka'],
    officialWebsite: 'https://ssp.postmatric.karnataka.gov.in/',
    amount: 'Rs. 5,000 - Rs. 25,000/year',
    numericAmount: 25000,
    description: 'Directorate of Minorities Karnataka scholarship for Minority students pursuing post-matric and professional degrees.',
    eligibility: {
      minMarks: 50,
      maxIncome: 250000,
      castes: ['Minority'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Karnataka'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Minority Certificate', 'Income Certificate (RD)', 'Marks Card', 'Fee Receipt']
  },
  {
    id: 'ka-ssp-sslc-puc-incentive',
    name: 'Karnataka Prize Money / Incentive for SSLC & PUC Toppers',
    provider: 'Karnataka State',
    categoryGroup: 'State',
    states: ['Karnataka'],
    officialWebsite: 'https://ssp.postmatric.karnataka.gov.in/',
    amount: 'Rs. 20,000 - Rs. 35,000 one-time',
    numericAmount: 35000,
    description: 'Karnataka Social Welfare & Tribal Welfare prize money for SC/ST students scoring 60%+ / 75%+ first class in SSLC, PUC, and Degree.',
    eligibility: {
      minMarks: 60,
      maxIncome: 600000,
      castes: ['SC', 'ST'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['High School (10th)', 'Higher Secondary (12th)', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Karnataka'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'SC/ST Caste Certificate', 'Attested SSLC/PUC/Degree Marks Card', 'Bank Passbook']
  },
  {
    id: 'ka-labour-welfare-board',
    name: 'Karnataka Labour Welfare Board Educational Assistance',
    provider: 'Karnataka State',
    categoryGroup: 'State',
    states: ['Karnataka'],
    officialWebsite: 'https://klwbapps.karnataka.gov.in/',
    amount: 'Rs. 3,000 - Rs. 15,000/year',
    numericAmount: 15000,
    description: 'Scholarship for children of Karnataka organized-sector workers registered with the Labour Welfare Board.',
    eligibility: {
      minMarks: 50,
      maxIncome: 420000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['High School (10th)', 'Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Karnataka'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Employer Labour Welfare Certificate', 'Marks Card (min 50%)', 'Fee Receipt']
  },
  {
    id: 'ka-raitha-vidya-nidhi',
    name: 'Mukhyamantri Raitha Vidya Nidhi (Farmer Children Scholarship)',
    provider: 'Karnataka State',
    categoryGroup: 'State',
    states: ['Karnataka'],
    officialWebsite: 'https://ssp.postmatric.karnataka.gov.in/',
    amount: 'Rs. 2,500 - Rs. 11,000/year',
    numericAmount: 11000,
    description: 'Karnataka Agriculture Department direct cash scholarship for children of farmers with FRUITS land ID from Class 8 to PG.',
    eligibility: {
      minMarks: 40,
      maxIncome: 800000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['High School (10th)', 'Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Karnataka'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'FRUITS Farmer ID / RTC', 'Student Marks Card', 'SSP ID']
  },
  {
    id: 'ka-arivu-loan',
    name: 'Arivu Education Loan & Interest Subsidy Scheme (Karnataka)',
    provider: 'Karnataka State',
    categoryGroup: 'State',
    states: ['Karnataka'],
    officialWebsite: 'https://kmdc.karnataka.gov.in/',
    amount: 'Up to Rs. 1,00,000/year Loan at 2%',
    numericAmount: 100000,
    description: 'KMDC / Devaraj Urs Corporation subsidized educational loan scheme for Karnataka CET/NEET professional students.',
    eligibility: {
      minMarks: 55,
      maxIncome: 800000,
      castes: ['OBC', 'Minority'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Engineering / B.Tech', 'Medical / MBBS', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)'],
      domicile: 'Karnataka'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Caste & Income Certificate', 'CET/NEET Allotment Order', 'College Fee Structure']
  },

  // =========================================================================
  // 4. MAHARASHTRA SCHEMES (5) — states: ["Maharashtra"] (mahadbt.maharashtra.gov.in)
  // =========================================================================
  {
    id: 'mh-mahadbt-post-matric',
    name: 'MahaDBT Post-Matric Scholarship Scheme (SC/ST/OBC/VJNT)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Maharashtra'],
    officialWebsite: 'https://mahadbt.maharashtra.gov.in/',
    amount: 'Full Tuition Fee + Rs. 5,000 - Rs. 15,000/year',
    numericAmount: 25000,
    description: 'MahaDBT flagship post-matric scholarship covering tuition fees, exam fees, and maintenance allowance for SC, ST, OBC, VJNT, and SBC students.',
    eligibility: {
      minMarks: 45,
      maxIncome: 250000,
      castes: ['SC', 'ST', 'OBC'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS', 'PhD / Research'],
      domicile: 'Maharashtra'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Maharashtra Domicile Certificate', 'Caste & Non-Creamy Layer / Income Certificate', 'Marks Card', 'CAP Allotment Letter']
  },
  {
    id: 'mh-rajarshi-shahu-maharaj',
    name: 'Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavritti',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Maharashtra'],
    officialWebsite: 'https://mahadbt.maharashtra.gov.in/',
    amount: '50% - 100% Tuition & Exam Fee Reimbursement',
    numericAmount: 50000,
    description: 'Directorate of Higher & Technical Education Maharashtra scheme reimbursing 50% to 100% tuition fees for EBC/SEBC/General CAP-round students.',
    eligibility: {
      minMarks: 50,
      maxIncome: 800000,
      castes: ['General', 'EWS'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Maharashtra'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Maharashtra Domicile', 'Annual Income Certificate (<= Rs. 8L)', 'CAP Round Admission Proof', 'Marks Card']
  },
  {
    id: 'mh-panjabrao-deshmukh-hostel',
    name: 'Dr. Panjabrao Deshmukh Vastigruh Nirvah Bhatta Yojna (Hostel)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Maharashtra'],
    officialWebsite: 'https://mahadbt.maharashtra.gov.in/',
    amount: 'Up to Rs. 30,000/year Hostel Allowance',
    numericAmount: 30000,
    description: 'Maharashtra hostel maintenance allowance for children of registered marginal farmers/labourers and EBC students studying away from home.',
    eligibility: {
      minMarks: 50,
      maxIncome: 800000,
      castes: ['General', 'EWS', 'OBC'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Maharashtra'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Domicile Certificate', 'Income Certificate', 'Hostel / Rent Receipt', 'Alpahubhudharak / Labour Certificate']
  },
  {
    id: 'mh-ebc-scholarship',
    name: 'Maharashtra Economically Backward Class (EBC) Scholarship',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Maharashtra'],
    officialWebsite: 'https://mahadbt.maharashtra.gov.in/',
    amount: 'Up to Rs. 25,000/year Fee Concession',
    numericAmount: 25000,
    description: 'MahaDBT tuition fee support for economically backward open-category students pursuing HSC, Diploma, UG, and PG courses in Maharashtra.',
    eligibility: {
      minMarks: 50,
      maxIncome: 250000,
      castes: ['General', 'EWS'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech'],
      domicile: 'Maharashtra'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Domicile Certificate', 'Tahsildar Income Certificate', 'Previous Marks Card']
  },
  {
    id: 'mh-minority-scholarship',
    name: 'Maharashtra State Minority Scholarship (Technical & Higher Ed)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Maharashtra'],
    officialWebsite: 'https://mahadbt.maharashtra.gov.in/',
    amount: 'Up to Rs. 25,000/year (or Course Fee)',
    numericAmount: 25000,
    description: 'Minorities Development Department Maharashtra scholarship for Muslim, Buddhist, Christian, Sikh, Parsi, and Jain students in Technical/Arts/Science.',
    eligibility: {
      minMarks: 50,
      maxIncome: 800000,
      castes: ['Minority'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Maharashtra'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Maharashtra Domicile', 'Minority Declaration', 'Income Certificate (<= Rs. 8L)', 'Marks Card']
  },

  // =========================================================================
  // 5. TAMIL NADU SCHEMES (5) — states: ["Tamil Nadu"] (tn.gov.in / ssp.tn.gov.in)
  // =========================================================================
  {
    id: 'tn-post-matric',
    name: 'Tamil Nadu Post-Matric Scholarship Scheme (BC / MBC / SC / ST)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Tamil Nadu'],
    officialWebsite: 'https://ssp.tn.gov.in/',
    amount: 'Rs. 6,000 - Rs. 20,000/year + Fee Waiver',
    numericAmount: 20000,
    description: 'Tamil Nadu State Scholarship Portal post-matric maintenance and tuition fee support for BC, MBC/DNC, SC, ST, and Minority students.',
    eligibility: {
      minMarks: 45,
      maxIncome: 250000,
      castes: ['OBC', 'SC', 'ST', 'Minority'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Tamil Nadu'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'TN Community & Income Certificate', 'Nativity Certificate', 'Marks Card', 'Bonafide Certificate']
  },
  {
    id: 'tn-cm-merit',
    name: 'Tamil Nadu Chief Minister Merit / First Graduate Concession',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Tamil Nadu'],
    officialWebsite: 'https://www.tn.gov.in/',
    amount: 'Rs. 25,000 - Rs. 27,500/year Fee Waiver',
    numericAmount: 27500,
    description: 'Tamil Nadu Higher Education tuition fee waiver and merit scholarship for First Graduates and top Class 12 achievers.',
    eligibility: {
      minMarks: 75,
      maxIncome: 600000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Engineering / B.Tech', 'Medical / MBBS', 'Undergraduate (UG)'],
      domicile: 'Tamil Nadu'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'First Graduate Certificate (Tahsildar)', 'Class 12 Marks Sheet', 'Counselling Allotment Order']
  },
  {
    id: 'tn-moovalur-ramamirtham',
    name: 'Moovalur Ramamirtham Ammaiyar Higher Education (Pudhumai Penn)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Tamil Nadu'],
    officialWebsite: 'https://www.tn.gov.in/',
    amount: 'Rs. 12,000/year (Rs. 1,000/month)',
    numericAmount: 12000,
    description: 'Tamil Nadu flagship scheme providing Rs. 1,000/month directly to girl students who studied Classes 6–12 in TN Govt schools until graduation.',
    eligibility: {
      minMarks: 40,
      maxIncome: 1500000,
      castes: ['All'],
      genders: ['Female'],
      courses: ['Diploma', 'Undergraduate (UG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Tamil Nadu'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'TN Government School Study Certificate (6th–12th)', 'EMIS ID', 'College Bonafide & Bank Passbook']
  },
  {
    id: 'tn-adi-dravidar-welfare',
    name: 'Tamil Nadu Adi Dravidar & Tribal Welfare Higher Ed Scholarship',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Tamil Nadu'],
    officialWebsite: 'https://www.tn.gov.in/',
    amount: 'Rs. 10,000 - Rs. 35,000/year',
    numericAmount: 35000,
    description: 'Special higher education, hostel, and PhD research grant administered by the Adi Dravidar and Tribal Welfare Dept, Tamil Nadu.',
    eligibility: {
      minMarks: 50,
      maxIncome: 250000,
      castes: ['SC', 'ST'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS', 'PhD / Research'],
      domicile: 'Tamil Nadu'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'SC/ST Community Certificate', 'Income Certificate', 'Marks Card', 'Hostel / College Verification']
  },
  {
    id: 'tn-farmers-uzhavar',
    name: 'Tamil Nadu Farmers Social Security (Uzhavar) Education Aid',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Tamil Nadu'],
    officialWebsite: 'https://www.tn.gov.in/',
    amount: 'Rs. 2,500 - Rs. 10,000/year',
    numericAmount: 10000,
    description: 'Tamil Nadu Agricultural Farmers Social Security Scheme scholarship for children of registered Uzhavar cardholder farmers.',
    eligibility: {
      minMarks: 40,
      maxIncome: 500000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['High School (10th)', 'Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech'],
      domicile: 'Tamil Nadu'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Uzhavar Farmer Registration Card', 'Marks Card', 'Institution Bonafide']
  },

  // =========================================================================
  // 6. UTTAR PRADESH SCHEMES (5) — states: ["Uttar Pradesh"] (scholarship.up.gov.in)
  // =========================================================================
  {
    id: 'up-scholarship-general-obc-sc',
    name: 'UP Scholarship (Post-Matric General / OBC / SC / ST)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Uttar Pradesh'],
    officialWebsite: 'https://scholarship.up.gov.in/',
    amount: 'Rs. 6,000 - Rs. 20,000/year + Fee Reimbursement',
    numericAmount: 20000,
    description: 'Uttar Pradesh Social Welfare / Backward Class Welfare post-matric scholarship & fee reimbursement via scholarship.up.gov.in.',
    eligibility: {
      minMarks: 45,
      maxIncome: 250000,
      castes: ['General', 'EWS', 'OBC', 'SC', 'ST'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Uttar Pradesh'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'UP Domicile (Niwas Praman Patra)', 'Income & Caste Certificate', 'Fee Receipt & Marks Card']
  },
  {
    id: 'up-dashmottar-scholarship',
    name: 'UP Dashmottar Scholarship (Other Than Intermediate)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Uttar Pradesh'],
    officialWebsite: 'https://scholarship.up.gov.in/',
    amount: 'Up to Rs. 50,000/year Fee + Stipend',
    numericAmount: 50000,
    description: 'Uttar Pradesh higher & professional degree scholarship covering college fee reimbursement and maintenance for UG, PG, and B.Tech students.',
    eligibility: {
      minMarks: 50,
      maxIncome: 250000,
      castes: ['General', 'EWS', 'OBC', 'SC', 'ST'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS', 'PhD / Research'],
      domicile: 'Uttar Pradesh'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'UP Income Certificate (<= Rs. 2.5L)', 'Caste Certificate', 'University Registration Number', 'Fee Receipt']
  },
  {
    id: 'up-pre-matric',
    name: 'UP Pre-Matric Scholarship Scheme (Classes 9 & 10)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Uttar Pradesh'],
    officialWebsite: 'https://scholarship.up.gov.in/',
    amount: 'Rs. 3,000 - Rs. 4,500/year',
    numericAmount: 4500,
    description: 'Uttar Pradesh pre-matric scholarship supporting Classes 9 and 10 students from SC, ST, OBC, and General families.',
    eligibility: {
      minMarks: 40,
      maxIncome: 200000,
      castes: ['General', 'EWS', 'OBC', 'SC', 'ST'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['High School (10th)'],
      domicile: 'Uttar Pradesh'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Income Certificate', 'Caste Certificate', 'Class 8/9 Marks Card', 'School Bonafide']
  },
  {
    id: 'up-minority-scholarship',
    name: 'UP Minority Post-Matric & Dashmottar Scholarship',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Uttar Pradesh'],
    officialWebsite: 'https://scholarship.up.gov.in/',
    amount: 'Rs. 5,000 - Rs. 20,000/year',
    numericAmount: 20000,
    description: 'Minority Welfare Department UP scholarship for Muslim, Sikh, Christian, Buddhist, Jain, and Parsi students in Classes 11 to PG.',
    eligibility: {
      minMarks: 50,
      maxIncome: 200000,
      castes: ['Minority'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech'],
      domicile: 'Uttar Pradesh'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'UP Domicile', 'Minority Self-Declaration', 'Income Certificate', 'Marks Card']
  },
  {
    id: 'up-kanya-vidya-dhan',
    name: 'UP Kanya Vidya Dhan / Balika Shiksha Protsahan',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Uttar Pradesh'],
    officialWebsite: 'https://scholarship.up.gov.in/',
    amount: 'Rs. 30,000 one-time grant',
    numericAmount: 30000,
    description: 'Uttar Pradesh merit incentive supporting meritorious Class 12 pass-out girl students pursuing higher university and technical education.',
    eligibility: {
      minMarks: 75,
      maxIncome: 300000,
      castes: ['All'],
      genders: ['Female'],
      courses: ['Higher Secondary (12th)', 'Undergraduate (UG)', 'Engineering / B.Tech'],
      domicile: 'Uttar Pradesh'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'UP Board / Class 12 Merit Marks Sheet', 'UP Domicile & Income Certificate', 'Bank Passbook']
  },

  // =========================================================================
  // 7. DELHI SCHEMES (3) — states: ["Delhi"] (edistrict.delhigovt.nic.in)
  // =========================================================================
  {
    id: 'dl-merit-cum-means',
    name: 'Delhi Merit-cum-Means Linked Financial Assistance Scheme',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Delhi'],
    officialWebsite: 'https://edistrict.delhigovt.nic.in/',
    amount: '25% - 100% Tuition Fee Reimbursement',
    numericAmount: 60000,
    description: 'Delhi Higher Education & Training Support Scheme providing up to 100% tuition fee waiver for students in Delhi State Universities.',
    eligibility: {
      minMarks: 60,
      maxIncome: 600000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Undergraduate (UG)', 'Engineering / B.Tech', 'Medical / MBBS', 'Postgraduate (PG)'],
      domicile: 'Delhi'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Delhi Ration Card / Income Certificate', 'Marks Card (min 60%)', 'University Fee Receipt']
  },
  {
    id: 'dl-post-matric-sc',
    name: 'Delhi Post-Matric Scholarship for SC / OBC Students',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Delhi'],
    officialWebsite: 'https://edistrict.delhigovt.nic.in/',
    amount: 'Rs. 7,000 - Rs. 20,000/year',
    numericAmount: 20000,
    description: 'Department for Welfare of SC/ST/OBC Delhi scholarship via e-District portal for post-matric and technical education.',
    eligibility: {
      minMarks: 45,
      maxIncome: 250000,
      castes: ['SC', 'OBC'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Delhi'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Delhi Caste Certificate', 'Income Certificate', 'Marks Card & Fee Receipt']
  },
  {
    id: 'dl-tuition-fee-reimbursement',
    name: 'Delhi Tuition Fee Reimbursement Scheme for SC/ST/OBC/Minorities',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Delhi'],
    officialWebsite: 'https://edistrict.delhigovt.nic.in/',
    amount: 'Up to 100% School Tuition Fee Reimbursement',
    numericAmount: 24000,
    description: 'Reimbursement of school tuition, lab, and library fees for Classes 1 to 12 SC/ST/OBC/Minority students in recognized Delhi public schools.',
    eligibility: {
      minMarks: 50,
      maxIncome: 300000,
      castes: ['SC', 'ST', 'OBC', 'Minority'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['High School (10th)', 'Higher Secondary (12th)'],
      domicile: 'Delhi'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Delhi Domicile Proof (3 years)', 'Caste / Minority Certificate', 'School Fee Receipt']
  },

  // =========================================================================
  // 8. KERALA SCHEMES (3) — states: ["Kerala"] (egrantz.kerala.gov.in / dcescholarship.kerala.gov.in)
  // =========================================================================
  {
    id: 'kl-egrantz-post-matric',
    name: 'Kerala e-Grantz Post-Matric Scholarship Scheme',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Kerala'],
    officialWebsite: 'https://egrantz.kerala.gov.in/',
    amount: 'Full Tuition + Rs. 6,000 - Rs. 15,000/year',
    numericAmount: 18000,
    description: 'Kerala State integrated e-Grantz educational assistance for SC, ST, OBC, and OEC students from Plus Two to PhD.',
    eligibility: {
      minMarks: 45,
      maxIncome: 250000,
      castes: ['SC', 'ST', 'OBC', 'General'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS', 'PhD / Research'],
      domicile: 'Kerala'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Kerala Nativity & Community Certificate', 'Income Certificate', 'Marks Card', 'Admission Proof']
  },
  {
    id: 'kl-ch-muhammed-koya',
    name: 'CH Muhammed Koya Scholarship (Kerala Minority Welfare)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Kerala'],
    officialWebsite: 'https://dcescholarship.kerala.gov.in/',
    amount: 'Rs. 5,000 - Rs. 7,000/year (+ Hostel Stipend)',
    numericAmount: 13000,
    description: 'Directorate of Minority Welfare Kerala scholarship for female students from Muslim, Latin Christian, and Converted Christian communities in UG/PG.',
    eligibility: {
      minMarks: 50,
      maxIncome: 800000,
      castes: ['Minority'],
      genders: ['Female'],
      courses: ['Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Kerala'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Kerala Nativity', 'Minority Community Certificate', 'Income Certificate (<= Rs. 8L)', 'Marks Card']
  },
  {
    id: 'kl-suvarna-jubilee-merit',
    name: 'Kerala Suvarna Jubilee Merit Scholarship (DCE)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Kerala'],
    officialWebsite: 'https://dcescholarship.kerala.gov.in/',
    amount: 'Rs. 10,000/year',
    numericAmount: 10000,
    description: 'Department of Collegiate Education Kerala scholarship for BPL family first-year UG and PG degree students scoring 50%+.',
    eligibility: {
      minMarks: 50,
      maxIncome: 150000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Undergraduate (UG)', 'Postgraduate (PG)'],
      domicile: 'Kerala'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'BPL Certificate / Ration Card', 'Qualifying Exam Marks Card (min 50%)', 'College Bonafide']
  },

  // =========================================================================
  // 9. ANDHRA PRADESH SCHEMES (3) — states: ["Andhra Pradesh"] (jnanabhumi.ap.gov.in)
  // =========================================================================
  {
    id: 'ap-jnanabhumi-vidya-deevena',
    name: 'Andhra Pradesh Jnanabhumi Post-Matric Tuition Fee (Vidya Deevena)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Andhra Pradesh'],
    officialWebsite: 'https://jnanabhumi.ap.gov.in/',
    amount: '100% Tuition & College Fee Reimbursement',
    numericAmount: 35000,
    description: 'AP Social Welfare / Jnanabhumi full tuition fee reimbursement for ITI, Polytechnic, Degree, Engineering, and PG students.',
    eligibility: {
      minMarks: 45,
      maxIncome: 250000,
      castes: ['SC', 'ST', 'OBC', 'EWS', 'Minority'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Andhra Pradesh'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Rice Card / Income Certificate (<= Rs. 2.5L)', 'Caste Certificate', 'CET Allotment / Marks Card']
  },
  {
    id: 'ap-jnanabhumi-vasathi-deevena',
    name: 'Andhra Pradesh Vasathi Deevena (Hostel & Mess Assistance)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Andhra Pradesh'],
    officialWebsite: 'https://jnanabhumi.ap.gov.in/',
    amount: 'Rs. 10,000 - Rs. 20,000/year',
    numericAmount: 20000,
    description: 'Annual boarding and lodging financial grant deposited directly via Jnanabhumi for AP ITI (Rs. 10k), Polytechnic (Rs. 15k), and Degree/Engg (Rs. 20k) students.',
    eligibility: {
      minMarks: 45,
      maxIncome: 250000,
      castes: ['SC', 'ST', 'OBC', 'EWS', 'Minority'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Andhra Pradesh'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', '75% Attendance Record', 'Income / Rice Card', 'Caste Certificate', 'Mother Bank Account']
  },
  {
    id: 'ap-jnanabhumi-pre-matric',
    name: 'Andhra Pradesh Jnanabhumi Pre-Matric Scholarship (SC/ST/BC)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Andhra Pradesh'],
    officialWebsite: 'https://jnanabhumi.ap.gov.in/',
    amount: 'Rs. 3,000 - Rs. 6,000/year',
    numericAmount: 6000,
    description: 'Jnanabhumi pre-matric scholarship supporting Classes 5 to 10 SC, ST, BC, and Disabled students in Andhra Pradesh.',
    eligibility: {
      minMarks: 40,
      maxIncome: 200000,
      castes: ['SC', 'ST', 'OBC'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['High School (10th)'],
      domicile: 'Andhra Pradesh'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'AP Caste & Income Certificate', 'School Enrollment Proof', 'Bank Passbook']
  },

  // =========================================================================
  // 10. TELANGANA SCHEMES (3) — states: ["Telangana"] (telanganaepass.cgg.gov.in)
  // =========================================================================
  {
    id: 'ts-epass-post-matric',
    name: 'Telangana ePASS Post-Matric Scholarship (RTF & MTF)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Telangana'],
    officialWebsite: 'https://telanganaepass.cgg.gov.in/',
    amount: 'Rs. 5,500 - Rs. 20,000/year + Full Fee Reimbursement',
    numericAmount: 30000,
    description: 'Telangana Electronic Payment & Application System (ePASS) reimbursement of tuition fee (RTF) and mess charges (MTF).',
    eligibility: {
      minMarks: 45,
      maxIncome: 200000,
      castes: ['SC', 'ST', 'OBC', 'EWS', 'Minority'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Telangana'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'MeeSeva Caste & Income Certificate', 'Study Certificates (7 years)', 'CET Allotment & Marks Card']
  },
  {
    id: 'ts-epass-pre-matric',
    name: 'Telangana ePASS Pre-Matric Scholarship (SC/ST/BC/Minorities)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Telangana'],
    officialWebsite: 'https://telanganaepass.cgg.gov.in/',
    amount: 'Rs. 2,500 - Rs. 5,000/year',
    numericAmount: 5000,
    description: 'Telangana ePASS pre-matric financial assistance for SC, ST, BC, and Minority students in Classes 5 to 10.',
    eligibility: {
      minMarks: 40,
      maxIncome: 200000,
      castes: ['SC', 'ST', 'OBC', 'Minority'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['High School (10th)'],
      domicile: 'Telangana'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'MeeSeva Caste & Income Certificate', 'Previous Class Marks Card', 'Bonafide Certificate']
  },
  {
    id: 'ts-ambedkar-overseas',
    name: 'Telangana Ambedkar & Mahatma Jyotiba Phule Overseas Vidya Nidhi',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Telangana'],
    officialWebsite: 'https://telanganaepass.cgg.gov.in/',
    amount: 'Up to Rs. 20,00,000 Grant (PG / PhD)',
    numericAmount: 200000,
    description: 'Telangana ePASS grant for SC, ST, BC, EBC, and Minority graduates pursuing Masters or PhD at top accredited universities.',
    eligibility: {
      minMarks: 60,
      maxIncome: 500000,
      castes: ['SC', 'ST', 'OBC', 'EWS', 'Minority'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Postgraduate (PG)', 'PhD / Research'],
      domicile: 'Telangana'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card & Passport', 'MeeSeva Caste & Income Certificate (<= Rs. 5L)', 'UG Degree Marks Card (min 60%)', 'Offer Letter']
  },

  // =========================================================================
  // 11. WEST BENGAL SCHEMES (3) — states: ["West Bengal"]
  // =========================================================================
  {
    id: 'wb-svmcm-scholarship',
    name: 'Swami Vivekananda Merit-cum-Means Scholarship (SVMCM)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['West Bengal'],
    officialWebsite: 'https://svmcm.wbhed.gov.in/',
    amount: 'Rs. 12,000 - Rs. 60,000/year',
    numericAmount: 60000,
    description: 'West Bengal Higher Education Department flagship merit scholarship for HS, Diploma, UG, PG, Engineering, and Medical students.',
    eligibility: {
      minMarks: 60,
      maxIncome: 250000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'West Bengal'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'WB Domicile Proof', 'Family Income Certificate (<= Rs. 2.5L)', 'Marks Card (min 60%)', 'Admission Receipt']
  },
  {
    id: 'wb-kanyashree-prakalpa',
    name: 'Kanyashree Prakalpa Scholarship Scheme (West Bengal)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['West Bengal'],
    officialWebsite: 'https://www.wbkanyashree.gov.in/',
    amount: 'Rs. 1,000/year (K1) / Rs. 25,000 one-time (K2)',
    numericAmount: 25000,
    description: 'Government of West Bengal conditional cash transfer empowering unmarried girl students aged 13–19 in school, college, or vocational training.',
    eligibility: {
      minMarks: 40,
      maxIncome: 120000,
      castes: ['All'],
      genders: ['Female'],
      courses: ['High School (10th)', 'Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)'],
      domicile: 'West Bengal'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Age / Birth Certificate', 'Income Declaration', 'Unmarried Status & School/College Verification']
  },
  {
    id: 'wb-oasis-post-matric',
    name: 'West Bengal OASIS Post-Matric Scholarship (SC/ST/OBC)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['West Bengal'],
    officialWebsite: 'https://oasis.gov.in/',
    amount: 'Rs. 4,000 - Rs. 15,000/year',
    numericAmount: 15000,
    description: 'Backward Classes Welfare Department West Bengal online portal (OASIS) scholarship for SC, ST, and OBC students.',
    eligibility: {
      minMarks: 45,
      maxIncome: 250000,
      castes: ['SC', 'ST', 'OBC'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['High School (10th)', 'Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'West Bengal'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Digital WB Caste Certificate', 'Income Certificate', 'Marks Card', 'Fee Receipt']
  },

  // =========================================================================
  // 12. GUJARAT SCHEMES (3) — states: ["Gujarat"] (digitalgujarat.gov.in / mysy.guj.nic.in)
  // =========================================================================
  {
    id: 'gj-digital-gujarat-post-matric',
    name: 'Digital Gujarat Post-Matric Scholarship (SC/ST/SEBC)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Gujarat'],
    officialWebsite: 'https://www.digitalgujarat.gov.in/',
    amount: 'Rs. 6,000 - Rs. 25,000/year + Fee Waiver',
    numericAmount: 25000,
    description: 'Digital Gujarat portal post-matric scholarship covering tuition fees and maintenance stipend for SC, ST, and SEBC/OBC students.',
    eligibility: {
      minMarks: 45,
      maxIncome: 250000,
      castes: ['SC', 'ST', 'OBC'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Gujarat'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Gujarat Domicile & Caste Certificate', 'Income Certificate', 'Marks Card', 'Fee Receipt']
  },
  {
    id: 'gj-mysy-scholarship',
    name: 'Mukhyamantri Yuva Swavalamban Yojana (MYSY Gujarat)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Gujarat'],
    officialWebsite: 'https://mysy.guj.nic.in/',
    amount: '50% Tuition Fee (Up to Rs. 2,00,000/year) + Hostel Grant',
    numericAmount: 50000,
    description: 'Gujarat Knowledge Consortium flagship scholarship for students scoring 80+ percentile in Class 10/12 pursuing Diploma, Engineering, Medical, and UG degrees.',
    eligibility: {
      minMarks: 80,
      maxIncome: 600000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Diploma', 'Undergraduate (UG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Gujarat'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Class 10/12 Marks Sheet (>= 80 PR)', 'Income Certificate (<= Rs. 6L)', 'Admission Letter & Fee Receipt']
  },
  {
    id: 'gj-food-bill-assistance',
    name: 'Gujarat Food Bill Assistance & Instrumental Aid (Digital Gujarat)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Gujarat'],
    officialWebsite: 'https://www.digitalgujarat.gov.in/',
    amount: 'Rs. 15,000/year Food & Equipment Grant',
    numericAmount: 15000,
    description: 'Digital Gujarat scheme providing hostel mess food bill assistance and technical equipment grants to SEBC, SC, and ST medical/engineering students.',
    eligibility: {
      minMarks: 50,
      maxIncome: 250000,
      castes: ['SC', 'ST', 'OBC'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Engineering / B.Tech', 'Medical / MBBS', 'Diploma'],
      domicile: 'Gujarat'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Aadhaar Card', 'Caste & Income Certificate', 'Hostel Residence Proof', 'College Bonafide']
  },

  // =========================================================================
  // 13. RAJASTHAN SCHEMES (3) — states: ["Rajasthan"] (sje.rajasthan.gov.in / hte.rajasthan.gov.in)
  // =========================================================================
  {
    id: 'rj-uttar-matric-scholarship',
    name: 'Rajasthan Uttar Matric Scholarship (SJE Portal)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Rajasthan'],
    officialWebsite: 'https://sje.rajasthan.gov.in/',
    amount: 'Rs. 5,000 - Rs. 20,000/year + Fee Reimbursement',
    numericAmount: 20000,
    description: 'Social Justice & Empowerment Department Rajasthan post-matric scholarship for SC, ST, OBC, EBC, and SBC students via Jan Aadhaar.',
    eligibility: {
      minMarks: 45,
      maxIncome: 250000,
      castes: ['SC', 'ST', 'OBC', 'EWS'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Rajasthan'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Jan Aadhaar / Aadhaar Card', 'Rajasthan Bonafide Residence', 'Caste & Income Certificate', 'Fee Receipt & Marks Card']
  },
  {
    id: 'rj-cm-higher-education',
    name: "Rajasthan Chief Minister's Higher Education Scholarship (CMHES)",
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Rajasthan'],
    officialWebsite: 'https://hte.rajasthan.gov.in/',
    amount: 'Rs. 5,000/year',
    numericAmount: 5000,
    description: 'Department of College Education Rajasthan scholarship for meritorious Class 12 pass-out students scoring 60%+ from low-income families.',
    eligibility: {
      minMarks: 60,
      maxIncome: 250000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Undergraduate (UG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Rajasthan'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Jan Aadhaar / Aadhaar Card', 'RBSE Class 12 Marks Card (min 60%)', 'Income Certificate (<= Rs. 2.5L)', 'College Admission Proof']
  },
  {
    id: 'rj-kalibai-bheel-scooty',
    name: 'Kalibai Bheel Medhavi Chhatra Scooty & Scholarship Scheme',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Rajasthan'],
    officialWebsite: 'https://hte.rajasthan.gov.in/',
    amount: 'Scooty / Rs. 40,000 Equivalent Incentive',
    numericAmount: 40000,
    description: 'Rajasthan Higher Education incentive empowering meritorious girl students scoring 65%+ (RBSE) / 75%+ (CBSE) pursuing college degrees.',
    eligibility: {
      minMarks: 65,
      maxIncome: 250000,
      castes: ['All'],
      genders: ['Female'],
      courses: ['Undergraduate (UG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Rajasthan'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Jan Aadhaar / Aadhaar Card', 'Class 12 Marks Card', 'Income Certificate (<= Rs. 2.5L)', 'Regular College Admission Proof']
  },

  // =========================================================================
  // 14. MADHYA PRADESH SCHEMES (3) — states: ["Madhya Pradesh"] (scholarshipportal.mp.nic.in)
  // =========================================================================
  {
    id: 'mp-post-matric-scholarship',
    name: 'MP Post-Matric Scholarship Scheme (SC / ST / OBC)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Madhya Pradesh'],
    officialWebsite: 'https://scholarshipportal.mp.nic.in/',
    amount: 'Rs. 6,000 - Rs. 20,000/year + Fee Reimbursement',
    numericAmount: 20000,
    description: 'Madhya Pradesh State Scholarship Portal post-matric maintenance and fee reimbursement for SC, ST, and OBC students.',
    eligibility: {
      minMarks: 45,
      maxIncome: 300000,
      castes: ['SC', 'ST', 'OBC'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Higher Secondary (12th)', 'Diploma', 'Undergraduate (UG)', 'Postgraduate (PG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Madhya Pradesh'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Samagra ID & Aadhaar Card', 'MP Domicile Certificate', 'Caste & Income Certificate', 'Previous Marks Card']
  },
  {
    id: 'mp-mmvy-medhavi-vidyarthi',
    name: 'Mukhyamantri Medhavi Vidyarthi Yojana (MMVY Madhya Pradesh)',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Madhya Pradesh'],
    officialWebsite: 'https://scholarshipportal.mp.nic.in/',
    amount: '100% Tuition Fee Waiver (Engineering / Medical / UG)',
    numericAmount: 100000,
    description: 'MP Higher Education flagship scheme covering full tuition fees for MP Board (70%+) or CBSE (85%+) students admitted to Engineering, MBBS, Law, and UG.',
    eligibility: {
      minMarks: 70,
      maxIncome: 600000,
      castes: ['All'],
      genders: ['Male', 'Female', 'Other'],
      courses: ['Engineering / B.Tech', 'Medical / MBBS', 'Undergraduate (UG)'],
      domicile: 'Madhya Pradesh'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Samagra ID & Aadhaar Card', 'MP Domicile', 'Class 12 Marks Card (70%+ MP / 85%+ CBSE)', 'Income Certificate (<= Rs. 6L)', 'Admission Proof']
  },
  {
    id: 'mp-gaon-ki-beti',
    name: 'MP Gaon Ki Beti & Pratibha Kiran Yojana',
    provider: 'State Government',
    categoryGroup: 'State',
    states: ['Madhya Pradesh'],
    officialWebsite: 'https://scholarshipportal.mp.nic.in/',
    amount: 'Rs. 5,000 - Rs. 7,500/year',
    numericAmount: 7500,
    description: 'Madhya Pradesh Higher Education incentive for rural (Gaon Ki Beti) and urban BPL (Pratibha Kiran) girl students scoring 60%+ in Class 12.',
    eligibility: {
      minMarks: 60,
      maxIncome: 250000,
      castes: ['All'],
      genders: ['Female'],
      courses: ['Undergraduate (UG)', 'Engineering / B.Tech', 'Medical / MBBS'],
      domicile: 'Madhya Pradesh'
    },
    lastDate: 'Check official portal',
    documentsRequired: ['Samagra ID & Aadhaar Card', 'Class 12 First Division Marks Card (60%+)', 'Gaon Ki Beti / BPL Certificate', 'College Bonafide']
  }
];

export function filterByState(schemes: ScholarshipScheme[], selectedState: string): {
  matchingSchemes: ScholarshipScheme[];
  stateSpecificCount: number;
} {
  const normState = (selectedState || '').trim().toLowerCase();
  const matchingSchemes: ScholarshipScheme[] = [];
  let stateSpecificCount = 0;

  for (const s of schemes) {
    const schemeStates = (s.states && s.states.length ? s.states : [s.eligibility.domicile || 'All India']).map((x) =>
      x.toLowerCase()
    );
    const isAllIndia = schemeStates.includes('all india');
    const isStateMatch = Boolean(normState && schemeStates.includes(normState));
    if (isAllIndia || isStateMatch) {
      matchingSchemes.push(s);
      if (isStateMatch && !isAllIndia) {
        stateSpecificCount++;
      }
    }
  }

  return { matchingSchemes, stateSpecificCount };
}

export function filterEligibleSchemes(
  schemes: ScholarshipScheme[],
  input: EligibilityFilterInput
): {
  totalFound: number;
  stateCount: number;
  stateSpecificCount: number;
  eligible: ScholarshipScheme[];
  notEligible: Array<{ scheme: ScholarshipScheme; reasons: string[] }>;
} {
  const { matchingSchemes, stateSpecificCount } = filterByState(schemes, input.state);
  const eligible: ScholarshipScheme[] = [];
  const notEligible: Array<{ scheme: ScholarshipScheme; reasons: string[] }> = [];

  const normCaste = (input.caste || 'General').trim().toLowerCase();
  const normGender = (input.gender || 'Male').trim().toLowerCase();
  const normCourse = (input.course || '').trim().toLowerCase();

  for (const scheme of matchingSchemes) {
    const el = scheme.eligibility;
    const reasons: string[] = [];

    const casteMatch = el.castes.some((c) => {
      const lc = c.toLowerCase();
      return lc === 'all' || lc === normCaste;
    });
    if (!casteMatch) {
      reasons.push(`Restricted to ${el.castes.join(' / ')}`);
    }

    if (input.income > el.maxIncome) {
      reasons.push(`Income exceeds limit of Rs. ${el.maxIncome.toLocaleString('en-IN')}`);
    }

    if (input.marks < el.minMarks) {
      reasons.push(`Requires minimum ${el.minMarks}% marks`);
    }

    const genderMatch = el.genders.some((g) => g.toLowerCase() === 'all' || g.toLowerCase() === normGender);
    if (!genderMatch) {
      reasons.push(`Restricted to ${el.genders.join(' / ')} students`);
    }

    const courseMatch = !normCourse || el.courses.some((c) => c.toLowerCase() === 'all' || c.toLowerCase() === normCourse);
    if (!courseMatch) {
      reasons.push(`Only for ${el.courses.join(', ')}`);
    }

    if (scheme.disabilityRequired && !input.disability) {
      reasons.push('Requires certified disability (PwD)');
    }

    if (reasons.length === 0) {
      eligible.push(scheme);
    } else {
      notEligible.push({ scheme, reasons });
    }
  }

  return {
    totalFound: schemes.length,
    stateCount: matchingSchemes.length,
    stateSpecificCount,
    eligible,
    notEligible
  };
}
