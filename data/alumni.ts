export type AlumniStatus =
  | "Employed"
  | "Higher Studies"
  | "Entrepreneur"
  | "Freelancing"
  | "Seeking Opportunities";

export type AlumniSector =
  | "Hospitality"
  | "Tourism"
  | "Aviation"
  | "IT"
  | "Management"
  | "Education"
  | "Corporate / Events"
  | "Entrepreneurship"
  | "Other";

export interface AlumniBaseRecord {
  id: string;
  name: string;
  passingYear: string; // e.g., "2018" .. "2025", or "Unlisted"
  batch: string; // e.g., "2015–2018", or "Unlisted"
}

export interface AlumniProfileUpdate {
  photoUrl?: string;
  headline?: string;
  currentStatus?: AlumniStatus;
  designation?: string;
  organization?: string;
  previousExperience?: string;
  sector?: AlumniSector;
  location?: string;
  country?: string;
  higherStudiesCourse?: string;
  university?: string;
  higherStudiesYear?: string;
  businessName?: string;
  businessWebsite?: string;
  businessDescription?: string;
  skills?: string[];
  languages?: string[];
  achievements?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  portfolioUrl?: string;
  publicEmail?: string;
  openToMentoring?: boolean;
  openToHiring?: boolean;
  bio?: string;
  updatedAt: string;
}

export interface AlumniRecord extends AlumniBaseRecord {
  profile?: AlumniProfileUpdate;
  isAddedByUser?: boolean;
}

export const ALUMNI_STATUSES: AlumniStatus[] = [
  "Employed",
  "Higher Studies",
  "Entrepreneur",
  "Freelancing",
  "Seeking Opportunities",
];

export const ALUMNI_SECTORS: AlumniSector[] = [
  "Hospitality",
  "Tourism",
  "Aviation",
  "Management",
  "IT",
  "Education",
  "Corporate / Events",
  "Entrepreneurship",
  "Other",
];

export const PASSING_YEARS = [
  "2025",
  "2024",
  "2023",
  "2022",
  "2021",
  "2020",
  "2019",
  "2018",
  "Unlisted",
];

export function getInitials(name: string): string {
  const parts = name
    .replace(/\./g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "AL";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Public B.Voc HTM Alumni Roster (Name & Passing Year ONLY).
// All private contact numbers, guardian names, and internal remarks were intentionally excluded.
// Hidden M.Voc sheet (MVOC HTM 2016 - 2019) was excluded from this B.Voc HTM portal.
export const BASE_ALUMNI: AlumniBaseRecord[] = [
  // Batch 2015–2018 (Passing Year: 2018) — 28 alumni
  { id: "al-2018-01", name: "Abhishek Kumar Dubey", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-02", name: "Abhay Kumar Yadav", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-03", name: "Abhinav Gaur", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-04", name: "Ajay Kumar Gupta", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-05", name: "Anurag Jaiswal", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-06", name: "Avinash Kumar Gond", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-07", name: "Brijesh Pathak", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-08", name: "Gopal Krishna Shivanandu", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-09", name: "Himani Verma", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-10", name: "Kashinath", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-11", name: "Neelam Sharma", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-12", name: "Nikhil Jaiswal", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-13", name: "Mayank Tripathi", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-14", name: "Md. Mubarak Ansari", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-15", name: "Pavandep", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-16", name: "Pankaj Gupta", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-17", name: "Prashant Kumar Mishra", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-18", name: "Raja Singh", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-19", name: "Satya Veer Singh", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-20", name: "Saurabh Mishra", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-21", name: "Sunil Yadav", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-22", name: "Suman Maurya", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-23", name: "Suneel Kumar Jaiswal", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-24", name: "Swati Kumari", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-25", name: "Vikash Pandey", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-26", name: "Ashish Patwa", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-27", name: "Rohit Dwivedi", passingYear: "2018", batch: "2015–2018" },
  { id: "al-2018-28", name: "Vishal Verma", passingYear: "2018", batch: "2015–2018" },

  // Batch 2016–2019 (Passing Year: 2019) — 27 alumni
  { id: "al-2019-01", name: "Abhinav Jaiswal", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-02", name: "Abhiuday Kumar", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-03", name: "Anand Mohan Singh", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-04", name: "Anil Kumar Gond", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-05", name: "Anuj Bhardwas", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-06", name: "Chandrakanti Tiwari", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-07", name: "Govind Somaru Pal", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-08", name: "Himashu Rai", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-09", name: "Imran Ahmed", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-10", name: "Kishna Kumar", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-11", name: "KM Subhash Singh", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-12", name: "Mithilesh Kumar Singh", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-13", name: "Nihal Mishra", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-14", name: "Nilkamal Gupta", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-15", name: "Nishtha", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-16", name: "Pawan Kumar", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-17", name: "Rahu Kumar Pal", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-18", name: "Rajesh Kumar", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-19", name: "Ranjan Kumar", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-20", name: "Ritika Raj", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-21", name: "Subham Jaiswal", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-22", name: "Shubham Kumar Gaurav", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-23", name: "Sparsh Srivastav", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-24", name: "Shubhi Rai", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-25", name: "Vineet Tiwari", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-26", name: "Pranav Kumar", passingYear: "2019", batch: "2016–2019" },
  { id: "al-2019-27", name: "Richa Singh", passingYear: "2019", batch: "2016–2019" },

  // Batch 2017–2020 (Passing Year: 2020) — 44 alumni
  { id: "al-2020-01", name: "Abhishek Goyal", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-02", name: "Abhishek Rai", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-03", name: "Abhinav Singh", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-04", name: "Anand Maurya", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-05", name: "Anil Kumar", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-06", name: "Ankit Kumar Ojha", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-07", name: "Ankur", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-08", name: "Harisabh Rai", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-09", name: "Abhishek Kumar Dubey", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-10", name: "Arya Anand", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-11", name: "Ashish Prajapati", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-12", name: "Brijesh Kumar Tiwari", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-13", name: "Chandan Kumar", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-14", name: "Chandraket Singh Rathor", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-15", name: "Dolly", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-16", name: "Harish Kumar", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-17", name: "Kaushal Singh", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-18", name: "Kumar Akanksha Maurya", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-19", name: "Kushagra Upadhyay", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-20", name: "Manish Kumar", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-21", name: "Manish Kumar", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-22", name: "Navneet Kumar", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-23", name: "Akhil Kumar", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-24", name: "Phungkha Narjary", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-25", name: "Pirut Hasanu", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-26", name: "Prachi Singh", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-27", name: "Prasanto Panda", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-28", name: "Pratham Gupta", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-29", name: "Ravish Kumar", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-30", name: "Ritu Raj Anand", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-31", name: "Rohit Jha", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-32", name: "Shaif Pasneem", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-33", name: "Sandhya Chauhan", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-34", name: "Shivam", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-35", name: "Shivam Tripathi", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-36", name: "Subham Diwedi", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-37", name: "Shubham Kumari", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-38", name: "Silky Kumari", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-39", name: "Tilak Kafle", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-40", name: "Ujjwal Kumar", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-41", name: "Vedansh Bhushan Mishra", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-42", name: "Vijay Narayan Gupta", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-43", name: "Vikash Kumar", passingYear: "2020", batch: "2017–2020" },
  { id: "al-2020-44", name: "Yashvi", passingYear: "2020", batch: "2017–2020" },

  // Batch 2018–2021 (Passing Year: 2021) — 44 alumni
  { id: "al-2021-01", name: "Akansha Deep", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-02", name: "Akash Lal", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-03", name: "Amarjeet Gaur", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-04", name: "Anant Kumar", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-05", name: "Anurag", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-06", name: "Ayush Jaiswal", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-07", name: "Chandan Das", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-08", name: "Chetan Prakash Sharma", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-09", name: "Diwakar Kumar", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-10", name: "Gopal Hansda", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-11", name: "Gonjan Yadav", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-12", name: "Himanshu Pal", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-13", name: "Kajal Singh", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-14", name: "Krishna Mohan", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-15", name: "Lalit Kumar Bhagat", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-16", name: "Mahesh Kumar Dubey", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-17", name: "Manasvi Mishra", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-18", name: "Manjay Verma", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-19", name: "Nancy Verma", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-20", name: "Naresh Tirkey", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-21", name: "Naveen Kumar Ram", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-22", name: "Nishant Kumar", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-23", name: "Nitish Kumar", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-24", name: "Piyush Kumar", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-25", name: "Raj Gupta", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-26", name: "Ravi Maurya", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-27", name: "Ravi Ranjan Prasad", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-28", name: "Riya Bharti", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-29", name: "Rohit Kumar Singh", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-30", name: "Roshan Sinchury", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-31", name: "Sachin Kumar", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-32", name: "Sada Bahar", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-33", name: "Samita Yadav", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-34", name: "Satyajeet Singh", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-35", name: "Shakshi Srivastava", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-36", name: "Shreeyansh Rawat", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-37", name: "Shubham Kumar", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-38", name: "Sudhanshu Shekhar", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-39", name: "Suman Kumar", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-40", name: "Sushobhi Ojha", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-41", name: "Syed Sameer Khan", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-42", name: "Uday Kumar", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-43", name: "Vishal Kumar Gupta", passingYear: "2021", batch: "2018–2021" },
  { id: "al-2021-44", name: "Sudhanshu Ranjan", passingYear: "2021", batch: "2018–2021" },

  // Batch 2019–2022 (Passing Year: 2022) — 50 alumni
  { id: "al-2022-01", name: "Piyoosh Verma", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-02", name: "Ankit Sharma", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-03", name: "Ankajit Tripathi", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-04", name: "Saurav Kumar", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-05", name: "Pushpa Kumari", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-06", name: "Samriddhi Ratan", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-07", name: "Mohhamad Alfahad", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-08", name: "Sourav Paul", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-09", name: "Shubham", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-10", name: "Nakul Kumar Hembram", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-11", name: "Rishav Suverna", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-12", name: "Sujeet Paswan", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-13", name: "Abhishek Kumar", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-14", name: "Anshumala Bhattarcharya", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-15", name: "Akash Singh", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-16", name: "Priyanshu Jaiswal", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-17", name: "Sudhanshu Shekhar Mishra", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-18", name: "Palak", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-19", name: "Akshay Kumar", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-20", name: "Vaishnavi Gupta", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-21", name: "Lalu Kumar", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-22", name: "Pratyush Kumar", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-23", name: "Sawan Raj", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-24", name: "Pankaj Kumar", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-25", name: "Aman Kumar", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-26", name: "Vishal Kumar", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-27", name: "Shubham Kumar Mandal", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-28", name: "Pushpraj Kumar", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-29", name: "Sachin Mishra", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-30", name: "Divesh Tiwari", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-31", name: "Abhishek Kumar", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-32", name: "Krishna Kant Tripathi", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-33", name: "Harsh Mishra", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-34", name: "Akshat Shukla", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-35", name: "Pranjal Kumar", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-36", name: "Roshan Kumar", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-37", name: "Vishal Khanna", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-38", name: "Pratibha Pal", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-39", name: "Akansha Singh", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-40", name: "Gaurav Kumar", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-41", name: "Jay Ram Singh", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-42", name: "Muskan Kumari", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-43", name: "Nandani Raj", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-44", name: "Gaurav Kumar", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-45", name: "Pratikshit Kishan", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-46", name: "Aman Kumar", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-47", name: "Vivek Kumar", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-48", name: "Amalendu Bhattarchejee", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-49", name: "Rahul Yadav", passingYear: "2022", batch: "2019–2022" },
  { id: "al-2022-50", name: "Bhanu Prakash Singh", passingYear: "2022", batch: "2019–2022" },

  // Batch 2020–2023 (Passing Year: 2023) — 34 alumni
  { id: "al-2023-01", name: "Nirnayak Atulya Jha", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-02", name: "Sumit Raj", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-03", name: "Shubham Kumar", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-04", name: "Randhir Kunar", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-05", name: "Shivam Gupta", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-06", name: "Satish Sahani", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-07", name: "Tushar Kumar", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-08", name: "Shivam Raj", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-09", name: "Anuj Kumar Pandey", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-10", name: "Neetu Kumar", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-11", name: "Satyam Rathour", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-12", name: "Rahul Maurya", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-13", name: "Sumit Kumar", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-14", name: "Chitranjan Kumar", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-15", name: "Rishikesh Ujjawal", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-16", name: "Arnav Maurya", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-17", name: "Mansa Prajapati", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-18", name: "Rishika Panchariya", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-19", name: "Shraddha Suman", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-20", name: "Shruti Pandey", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-21", name: "Shruti Kumari", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-22", name: "Mitali Singh", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-23", name: "Vikash Kumar", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-24", name: "Lokesh Mishra", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-25", name: "Karan Singh", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-26", name: "Ajit Kumar", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-27", name: "Surbhi Tiwari", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-28", name: "Mausami", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-29", name: "Jyoti Kumari", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-30", name: "Charanpreet Kaur", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-31", name: "Sarvesh Kumar Patel", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-32", name: "Raghav Yadav", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-33", name: "Shivam Kashyap", passingYear: "2023", batch: "2020–2023" },
  { id: "al-2023-34", name: "Rijwan Khan", passingYear: "2023", batch: "2020–2023" },

  // Batch 2021–2024 (Passing Year: 2024) — 26 alumni
  { id: "al-2024-01", name: "Ankita Kumari", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-02", name: "Sonam Gupta", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-03", name: "Vaishnavi", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-04", name: "Abhishek Kumar", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-05", name: "Sneha Yadav", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-06", name: "Abhishek Mishra", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-07", name: "Prajakta Srivastava", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-08", name: "Ramesh Chandra Mishra", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-09", name: "Vimal Singh", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-10", name: "Rishu Singh", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-11", name: "Brijesh Chaubey", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-12", name: "Govinda Yadav", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-13", name: "Aman", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-14", name: "Sanjeev Rai", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-15", name: "Ratnakar Chaubey", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-16", name: "Sanjeevan Kumar Kanujiya", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-17", name: "Anand Yadav", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-18", name: "Mahir Kaunain", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-19", name: "Vivek Pandey", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-20", name: "Naitik Tripathi", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-21", name: "Neetu Chaubey", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-22", name: "Sweta Prajapati", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-23", name: "Mishra Khushi Shyam", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-24", name: "Vishakha Singh", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-25", name: "Madhu Yadav", passingYear: "2024", batch: "2021–2024" },
  { id: "al-2024-26", name: "Garima", passingYear: "2024", batch: "2021–2024" },

  // Batch 2022–2025 (Passing Year: 2025) — 15 alumni
  { id: "al-2025-01", name: "Shourya Sagar", passingYear: "2025", batch: "2022–2025" },
  { id: "al-2025-02", name: "Divesh Diwedi", passingYear: "2025", batch: "2022–2025" },
  { id: "al-2025-03", name: "Abhishek Upadhyaye", passingYear: "2025", batch: "2022–2025" },
  { id: "al-2025-04", name: "Shubham Kumar", passingYear: "2025", batch: "2022–2025" },
  { id: "al-2025-05", name: "Kapil Shroti", passingYear: "2025", batch: "2022–2025" },
  { id: "al-2025-06", name: "Deepanshu Sharma", passingYear: "2025", batch: "2022–2025" },
  { id: "al-2025-07", name: "Risabh Raj", passingYear: "2025", batch: "2022–2025" },
  { id: "al-2025-08", name: "Manish Kumawat", passingYear: "2025", batch: "2022–2025" },
  { id: "al-2025-09", name: "Abhishek Kumar", passingYear: "2025", batch: "2022–2025" },
  { id: "al-2025-10", name: "Pawan Sharma", passingYear: "2025", batch: "2022–2025" },
  { id: "al-2025-11", name: "Aman Singh", passingYear: "2025", batch: "2022–2025" },
  { id: "al-2025-12", name: "Kashika Singh", passingYear: "2025", batch: "2022–2025" },
  { id: "al-2025-13", name: "Tamanna Azmi", passingYear: "2025", batch: "2022–2025" },
  { id: "al-2025-14", name: "Nandani Gupta", passingYear: "2025", batch: "2022–2025" },
  { id: "al-2025-15", name: "Devrishi", passingYear: "2025", batch: "2022–2025" },

  // Batch Unlisted (from HTM Non sheet) — 14 alumni
  { id: "al-unlisted-01", name: "Shivangi Singh", passingYear: "Unlisted", batch: "Unlisted" },
  { id: "al-unlisted-02", name: "Ayush Kumar Vishwakarma", passingYear: "Unlisted", batch: "Unlisted" },
  { id: "al-unlisted-03", name: "Suraj Kumar Jha", passingYear: "Unlisted", batch: "Unlisted" },
  { id: "al-unlisted-04", name: "Abhay Kumar", passingYear: "Unlisted", batch: "Unlisted" },
  { id: "al-unlisted-05", name: "Satya Prakash Dubey", passingYear: "Unlisted", batch: "Unlisted" },
  { id: "al-unlisted-06", name: "Pooja Vishwakarma", passingYear: "Unlisted", batch: "Unlisted" },
  { id: "al-unlisted-07", name: "Muskan Gupta", passingYear: "Unlisted", batch: "Unlisted" },
  { id: "al-unlisted-08", name: "Abhishek Singh", passingYear: "Unlisted", batch: "Unlisted" },
  { id: "al-unlisted-09", name: "Ankit Kumar Singh", passingYear: "Unlisted", batch: "Unlisted" },
  { id: "al-unlisted-10", name: "Karan Kumar", passingYear: "Unlisted", batch: "Unlisted" },
  { id: "al-unlisted-11", name: "Rohit Teotia", passingYear: "Unlisted", batch: "Unlisted" },
  { id: "al-unlisted-12", name: "Shruti Kumari", passingYear: "Unlisted", batch: "Unlisted" },
  { id: "al-unlisted-13", name: "Govind Raj", passingYear: "Unlisted", batch: "Unlisted" },
  { id: "al-unlisted-14", name: "Hari Prakash", passingYear: "Unlisted", batch: "Unlisted" },
];
