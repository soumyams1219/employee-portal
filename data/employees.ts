export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  location: string;
  joinedDate: string;
  bio: string;
}

export const employees: Employee[] = [
  {
    id: "1",
    name: "Aarav Sharma",
    role: "Frontend Engineer",
    department: "Engineering",
    email: "aarav.sharma@company.com",
    location: "Bengaluru, India",
    joinedDate: "March 2023",
    bio: "Specializes in React, Next.js, and accessible design systems for internal web applications.",
  },
  {
    id: "2",
    name: "Maya Patel",
    role: "Product Designer",
    department: "Design",
    email: "maya.patel@company.com",
    location: "Mumbai, India",
    joinedDate: "July 2022",
    bio: "Leads user research and interface design across employee productivity tools.",
  },
  {
    id: "3",
    name: "Rohan Verma",
    role: "Backend Engineer",
    department: "Engineering",
    email: "rohan.verma@company.com",
    location: "Hyderabad, India",
    joinedDate: "January 2024",
    bio: "Builds scalable APIs, authentication services, and database integrations.",
  },
  {
    id: "4",
    name: "Neha Kulkarni",
    role: "People Operations Lead",
    department: "Human Resources",
    email: "neha.kulkarni@company.com",
    location: "Pune, India",
    joinedDate: "October 2021",
    bio: "Oversees onboarding, employee engagement programs, and workplace operations.",
  },
  {
    id: "5",
    name: "Kabir Nair",
    role: "QA Automation Engineer",
    department: "Quality Assurance",
    email: "kabir.nair@company.com",
    location: "Chennai, India",
    joinedDate: "May 2023",
    bio: "Maintains end-to-end test suites and release quality gates for web and API services.",
  },
];

export function getEmployeeById(id: string): Employee | undefined {
  return employees.find((employee) => employee.id === id);
}
