// Types
export interface School {
  id: string
  name: string
  district: string
  block: string
  type: "government" | "aided" | "unaided"
  coordinator: string
  studentVolunteers: number
  ecoClubFormed: boolean
  activitiesCompleted: number
  lastActivityDate: string
  rating: number
}

export interface Activity {
  id: string
  schoolId: string
  schoolName: string
  type: ActivityType
  title: string
  description: string
  date: string
  studentsParticipated: number
  photosCount: number
  status: "completed" | "upcoming" | "in-progress"
  report?: string
}

export type ActivityType =
  | "tree-plantation"
  | "waste-segregation"
  | "plastic-free"
  | "water-conservation"
  | "energy-saving"
  | "cleanliness-drive"
  | "biodiversity"
  | "nature-walk"
  | "environmental-day"
  | "composting"

export interface DistrictStats {
  district: string
  totalSchools: number
  activeEcoClubs: number
  activitiesThisMonth: number
  studentParticipation: number
}

export interface MonthlyProgress {
  month: string
  activities: number
  participation: number
}

// Activity type labels and icons
export const activityTypeLabels: Record<ActivityType, string> = {
  "tree-plantation": "Tree Plantation & Nurturing",
  "waste-segregation": "Waste Segregation & Recycling",
  "plastic-free": "Plastic-Free Campus",
  "water-conservation": "Water Conservation",
  "energy-saving": "Energy Saving Practices",
  "cleanliness-drive": "Cleanliness Drive",
  "biodiversity": "Biodiversity Awareness",
  "nature-walk": "Nature Walk / Eco-Trail",
  "environmental-day": "Environmental Day Celebration",
  "composting": "Composting / Kitchen Garden",
}

// Mock data for demonstration
export const mockSchools: School[] = [
  {
    id: "SCH001",
    name: "Shivaji Vidyalaya, Pune",
    district: "Pune",
    block: "Haveli",
    type: "government",
    coordinator: "Mrs. Anjali Patil",
    studentVolunteers: 45,
    ecoClubFormed: true,
    activitiesCompleted: 8,
    lastActivityDate: "2026-02-15",
    rating: 4.5,
  },
  {
    id: "SCH002",
    name: "Dr. Ambedkar High School, Nagpur",
    district: "Nagpur",
    block: "Nagpur City",
    type: "aided",
    coordinator: "Mr. Ravi Kumar",
    studentVolunteers: 32,
    ecoClubFormed: true,
    activitiesCompleted: 6,
    lastActivityDate: "2026-02-10",
    rating: 4.0,
  },
  {
    id: "SCH003",
    name: "Modern English School, Mumbai",
    district: "Mumbai",
    block: "Andheri",
    type: "unaided",
    coordinator: "Ms. Priya Shah",
    studentVolunteers: 60,
    ecoClubFormed: true,
    activitiesCompleted: 10,
    lastActivityDate: "2026-02-20",
    rating: 5.0,
  },
  {
    id: "SCH004",
    name: "Zilla Parishad School, Aurangabad",
    district: "Aurangabad",
    block: "Paithan",
    type: "government",
    coordinator: "Mr. Suresh Jadhav",
    studentVolunteers: 28,
    ecoClubFormed: true,
    activitiesCompleted: 5,
    lastActivityDate: "2026-01-28",
    rating: 3.5,
  },
  {
    id: "SCH005",
    name: "Saraswati Vidya Mandir, Nashik",
    district: "Nashik",
    block: "Nashik City",
    type: "aided",
    coordinator: "Mrs. Meena Deshmukh",
    studentVolunteers: 38,
    ecoClubFormed: true,
    activitiesCompleted: 7,
    lastActivityDate: "2026-02-18",
    rating: 4.2,
  },
  {
    id: "SCH006",
    name: "St. Xavier's School, Kolhapur",
    district: "Kolhapur",
    block: "Karveer",
    type: "unaided",
    coordinator: "Fr. Thomas D'Souza",
    studentVolunteers: 55,
    ecoClubFormed: true,
    activitiesCompleted: 9,
    lastActivityDate: "2026-02-22",
    rating: 4.8,
  },
  {
    id: "SCH007",
    name: "Mahatma Gandhi Vidyalaya, Solapur",
    district: "Solapur",
    block: "North Solapur",
    type: "government",
    coordinator: "Mr. Anil Gaikwad",
    studentVolunteers: 22,
    ecoClubFormed: false,
    activitiesCompleted: 2,
    lastActivityDate: "2026-01-10",
    rating: 2.0,
  },
  {
    id: "SCH008",
    name: "Jnana Prabodhini, Thane",
    district: "Thane",
    block: "Thane City",
    type: "unaided",
    coordinator: "Dr. Neha Joshi",
    studentVolunteers: 48,
    ecoClubFormed: true,
    activitiesCompleted: 11,
    lastActivityDate: "2026-02-25",
    rating: 5.0,
  },
]

export const mockActivities: Activity[] = [
  {
    id: "ACT001",
    schoolId: "SCH001",
    schoolName: "Shivaji Vidyalaya, Pune",
    type: "tree-plantation",
    title: "World Environment Day Tree Plantation",
    description: "Planted 50 native trees in and around the school campus with help from local community.",
    date: "2026-02-15",
    studentsParticipated: 120,
    photosCount: 15,
    status: "completed",
    report: "Successfully planted neem, banyan, and peepal trees.",
  },
  {
    id: "ACT002",
    schoolId: "SCH003",
    schoolName: "Modern English School, Mumbai",
    type: "waste-segregation",
    title: "Zero Waste Week Campaign",
    description: "Week-long campaign to educate students on waste segregation and recycling practices.",
    date: "2026-02-20",
    studentsParticipated: 300,
    photosCount: 22,
    status: "completed",
    report: "Reduced school waste by 40% during the campaign week.",
  },
  {
    id: "ACT003",
    schoolId: "SCH002",
    schoolName: "Dr. Ambedkar High School, Nagpur",
    type: "plastic-free",
    title: "Plastic-Free Campus Drive",
    description: "Initiated a plastic-free campus policy with cloth bag distribution.",
    date: "2026-02-10",
    studentsParticipated: 200,
    photosCount: 10,
    status: "completed",
  },
  {
    id: "ACT004",
    schoolId: "SCH005",
    schoolName: "Saraswati Vidya Mandir, Nashik",
    type: "water-conservation",
    title: "Rainwater Harvesting Setup",
    description: "Installed rainwater harvesting system in school campus.",
    date: "2026-02-18",
    studentsParticipated: 80,
    photosCount: 8,
    status: "completed",
  },
  {
    id: "ACT005",
    schoolId: "SCH006",
    schoolName: "St. Xavier's School, Kolhapur",
    type: "composting",
    title: "School Kitchen Garden Launch",
    description: "Started a composting unit and organic kitchen garden.",
    date: "2026-02-22",
    studentsParticipated: 150,
    photosCount: 18,
    status: "completed",
  },
  {
    id: "ACT006",
    schoolId: "SCH008",
    schoolName: "Jnana Prabodhini, Thane",
    type: "biodiversity",
    title: "Biodiversity Survey of School Surroundings",
    description: "Students documented local flora and fauna species around the school.",
    date: "2026-02-25",
    studentsParticipated: 60,
    photosCount: 30,
    status: "completed",
  },
  {
    id: "ACT007",
    schoolId: "SCH001",
    schoolName: "Shivaji Vidyalaya, Pune",
    type: "nature-walk",
    title: "Nature Trail at Sinhagad",
    description: "Guided nature walk to Sinhagad fort region to study local ecosystem.",
    date: "2026-03-05",
    studentsParticipated: 45,
    photosCount: 0,
    status: "upcoming",
  },
  {
    id: "ACT008",
    schoolId: "SCH003",
    schoolName: "Modern English School, Mumbai",
    type: "environmental-day",
    title: "World Water Day Celebration",
    description: "Inter-school competitions and awareness activities for World Water Day.",
    date: "2026-03-22",
    studentsParticipated: 0,
    photosCount: 0,
    status: "upcoming",
  },
]

export const mockDistrictStats: DistrictStats[] = [
  { district: "Pune", totalSchools: 1250, activeEcoClubs: 980, activitiesThisMonth: 342, studentParticipation: 28500 },
  { district: "Mumbai", totalSchools: 2100, activeEcoClubs: 1650, activitiesThisMonth: 520, studentParticipation: 45200 },
  { district: "Nagpur", totalSchools: 890, activeEcoClubs: 620, activitiesThisMonth: 198, studentParticipation: 15800 },
  { district: "Nashik", totalSchools: 780, activeEcoClubs: 540, activitiesThisMonth: 175, studentParticipation: 12300 },
  { district: "Aurangabad", totalSchools: 650, activeEcoClubs: 380, activitiesThisMonth: 110, studentParticipation: 8900 },
  { district: "Kolhapur", totalSchools: 520, activeEcoClubs: 420, activitiesThisMonth: 145, studentParticipation: 10200 },
  { district: "Thane", totalSchools: 1100, activeEcoClubs: 850, activitiesThisMonth: 290, studentParticipation: 22100 },
  { district: "Solapur", totalSchools: 480, activeEcoClubs: 250, activitiesThisMonth: 78, studentParticipation: 5600 },
]

export const mockMonthlyProgress: MonthlyProgress[] = [
  { month: "Sep 2025", activities: 1200, participation: 45000 },
  { month: "Oct 2025", activities: 1580, participation: 62000 },
  { month: "Nov 2025", activities: 1350, participation: 54000 },
  { month: "Dec 2025", activities: 980, participation: 38000 },
  { month: "Jan 2026", activities: 1650, participation: 68000 },
  { month: "Feb 2026", activities: 1858, participation: 148600 },
]

export function getTotalStats() {
  const totalSchools = mockDistrictStats.reduce((sum, d) => sum + d.totalSchools, 0)
  const activeClubs = mockDistrictStats.reduce((sum, d) => sum + d.activeEcoClubs, 0)
  const totalActivities = mockDistrictStats.reduce((sum, d) => sum + d.activitiesThisMonth, 0)
  const totalParticipation = mockDistrictStats.reduce((sum, d) => sum + d.studentParticipation, 0)
  return { totalSchools, activeClubs, totalActivities, totalParticipation }
}
