import { Subject } from "@/types";

export const mockSubjects: Subject[] = [
  {
    id: 1,
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "CS",
    description:
      "An introduction to fundamental computer science concepts: algorithms, data structures, basic programming in Python, and problem solving.",
    createdAt : new Date().toISOString()
  },
  {
    id: 2,
    code: "MATH201",
    name: "Linear Algebra",
    department: "Math",
    description:
      "Matrix theory and linear systems, vector spaces, eigenvalues/eigenvectors, and applications to engineering and computer science.",
    createdAt : new Date().toISOString()
  },
  {
    id: 3,
    code: "PHY150",
    name: "Classical Mechanics",
    department: "Physics",
    description:
      "Fundamental principles of mechanics including Newtonian dynamics, conservation laws, oscillations, and introductory rigid-body motion.",
    createdAt : new Date().toISOString()
  },
];

export default mockSubjects;
