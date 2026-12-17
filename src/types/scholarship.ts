export type EducationLevel =
  | 'B.E. - Bachelor of Engineering'
  | 'B.Tech - Bachelor of Technology'
  | 'M.Tech'
  | 'M.E.'
  | 'Diploma'
  | 'SSLC'
  | 'PUC'
  | 'B.Sc'
  | 'B.Com'
  | 'B.A'
  | 'MBA'
  | 'MCA'
  | 'ITI';

export type CasteCategory = 'General' | 'OBC' | 'SC' | 'ST' | 'EWS';

export interface StudentProfile {
  dob: string;
  age: number | null;
  education: EducationLevel | '';
  state: string;
  district: string;
  pinCode: string;
  collegeName: string;
  casteCategory: CasteCategory;
  annualIncome: string;
  previousMarks: string;
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  password: string;
  profile: StudentProfile;
  createdAt: string;
  updatedAt: string;
}

export const EDUCATION_OPTIONS: EducationLevel[] = [
  'SSLC',
  'PUC',
  'Diploma',
  'B.E. - Bachelor of Engineering',
  'B.Tech - Bachelor of Technology',
  'M.Tech',
  'M.E.',
  'B.Sc',
  'B.Com',
  'B.A',
  'MBA',
  'MCA',
  'ITI',
];

export const EDUCATION_AGE_RANGES: Record<EducationLevel, { min: number; max: number }> = {
  'B.E. - Bachelor of Engineering': { min: 17, max: 25 },
  'B.Tech - Bachelor of Technology': { min: 17, max: 25 },
  'M.Tech': { min: 20, max: 30 },
  'M.E.': { min: 20, max: 30 },
  Diploma: { min: 16, max: 24 },
  SSLC: { min: 14, max: 18 },
  PUC: { min: 16, max: 20 },
  'B.Sc': { min: 17, max: 24 },
  'B.Com': { min: 17, max: 24 },
  'B.A': { min: 17, max: 24 },
  MBA: { min: 20, max: 32 },
  MCA: { min: 20, max: 32 },
  ITI: { min: 15, max: 25 },
};

export const EDUCATION_TO_SCHEME_COURSES: Record<EducationLevel, string[]> = {
  'B.E. - Bachelor of Engineering': ['Engineering / B.Tech', 'Undergraduate (UG)'],
  'B.Tech - Bachelor of Technology': ['Engineering / B.Tech', 'Undergraduate (UG)'],
  'M.Tech': ['Engineering / B.Tech', 'Postgraduate (PG)'],
  'M.E.': ['Engineering / B.Tech', 'Postgraduate (PG)'],
  Diploma: ['Diploma'],
  SSLC: ['High School (10th)'],
  PUC: ['Higher Secondary (12th)'],
  'B.Sc': ['Undergraduate (UG)'],
  'B.Com': ['Undergraduate (UG)'],
  'B.A': ['Undergraduate (UG)'],
  MBA: ['Postgraduate (PG)'],
  MCA: ['Postgraduate (PG)'],
  ITI: ['Diploma', 'High School (10th)'],
};

export const CASTE_OPTIONS: CasteCategory[] = ['General', 'OBC', 'SC', 'ST', 'EWS'];

export const KARNATAKA_DISTRICTS: string[] = [
  'Bagalkote',
  'Ballari',
  'Belagavi',
  'Bengaluru Rural',
  'Bengaluru Urban',
  'Bidar',
  'Chamarajanagara',
  'Chikballapur',
  'Chikkamagaluru',
  'Chitradurga',
  'Dakshina Kannada',
  'Davangere',
  'Dharwad',
  'Gadag',
  'Hassan',
  'Haveri',
  'Kalaburagi',
  'Kodagu',
  'Kolar',
  'Koppal',
  'Mandya',
  'Mysuru',
  'Raichur',
  'Ramanagara',
  'Shivamogga',
  'Tumakuru',
  'Udupi',
  'Uttara Kannada',
  'Vijayanagara',
  'Vijayapura',
  'Yadgir',
];

export const KARNATAKA_PIN_PREFIXES: Record<string, string[]> = {
  Bagalkote: ['5871', '5872', '5873'],
  Ballari: ['5831', '5832'],
  Belagavi: ['5900', '5911', '5912', '5913'],
  'Bengaluru Rural': ['5600', '5612', '5621'],
  'Bengaluru Urban': ['5600'],
  Bidar: ['5853', '5854'],
  Chamarajanagara: ['5711', '5713', '5714'],
  Chikballapur: ['5612', '5621', '5631'],
  Chikkamagaluru: ['5771', '5772', '5775'],
  Chitradurga: ['5775', '5776'],
  'Dakshina Kannada': ['5741', '5742', '5750'],
  Davangere: ['5770', '5772', '5775'],
  Dharwad: ['5800', '5811', '5812'],
  Gadag: ['5821', '5822'],
  Hassan: ['5731', '5732'],
  Haveri: ['5811', '5812'],
  Kalaburagi: ['5851', '5852', '5853'],
  Kodagu: ['5712'],
  Kolar: ['5631'],
  Koppal: ['5832'],
  Mandya: ['5714'],
  Mysuru: ['5700'],
  Raichur: ['5841'],
  Ramanagara: ['5621'],
  Shivamogga: ['5772', '5774'],
  Tumakuru: ['5721', '5722'],
  Udupi: ['5761', '5762'],
  'Uttara Kannada': ['5813', '5814'],
  Vijayanagara: ['5831', '5832'],
  Vijayapura: ['5861', '5862'],
  Yadgir: ['5852', '5853'],
};

export const STATE_DISTRICTS: Record<string, string[]> = {
  Karnataka: KARNATAKA_DISTRICTS,
  'Andhra Pradesh': ['Anantapur', 'Chittoor', 'Guntur', 'Krishna', 'Kurnool', 'Visakhapatnam'],
  Delhi: ['Central Delhi', 'East Delhi', 'New Delhi', 'North Delhi', 'South Delhi', 'West Delhi'],
  Gujarat: ['Ahmedabad', 'Gandhinagar', 'Rajkot', 'Surat', 'Vadodara'],
  Kerala: ['Ernakulam', 'Kannur', 'Kochi', 'Kozhikode', 'Thiruvananthapuram', 'Thrissur'],
  'Madhya Pradesh': ['Bhopal', 'Gwalior', 'Indore', 'Jabalpur', 'Ujjain'],
  Maharashtra: ['Aurangabad', 'Mumbai', 'Nagpur', 'Nashik', 'Pune', 'Thane'],
  Rajasthan: ['Ajmer', 'Bikaner', 'Jaipur', 'Jodhpur', 'Kota', 'Udaipur'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Salem', 'Tiruchirappalli', 'Vellore'],
  Telangana: ['Hyderabad', 'Karimnagar', 'Khammam', 'Nizamabad', 'Rangareddy', 'Warangal'],
  'Uttar Pradesh': ['Agra', 'Allahabad', 'Kanpur', 'Lucknow', 'Noida', 'Varanasi'],
  'West Bengal': ['Darjeeling', 'Howrah', 'Kolkata', 'Murshidabad', 'Siliguri'],
};

export const INDIAN_STATES: string[] = [
  'Karnataka',
  'Andhra Pradesh',
  'Delhi',
  'Gujarat',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'West Bengal',
];
