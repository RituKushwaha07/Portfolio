import mongoose from "mongoose";
import dotenv from "dotenv";
import Project from "./models/Project.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/portfolio";

const sampleProjects = [
  {
    title: "HRMS — Human Resource Management System",
    description:
      "Web application for employee records, attendance, payroll, and leave management. Built modules for employee management, attendance, payroll processing, and leave management, with a responsive React.js frontend and Java/Spring Boot backend via REST APIs.",
    tech: ["React.js", "HTML", "CSS", "Bootstrap", "JavaScript", "Java", "Spring Boot","PostgreSQL"],
    githubUrl: "https://github.com/RituKushwaha07",
    liveUrl: "",
    featured: true,
    order: 1,
  },
  {
    title: "E-Commerce Web Application",
    description:
      "Full-stack web application for online shopping with authentication and cart management. Built user and admin sections with authentication, product search, filtering, and product management, plus shopping cart and quantity handling via Axios. Deployed on Vercel with MongoDB for data storage.",
    tech: ["React.js", "HTML", "CSS", "Bootstrap", "JavaScript", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/RituKushwaha07",
    liveUrl: "https://e-commerce-frontend-orcin-one.vercel.app/",
    featured: true,
    order: 2,
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    await Project.deleteMany({});
    console.log("Cleared existing projects.");

    await Project.insertMany(sampleProjects);
    console.log(`Inserted ${sampleProjects.length} sample projects.`);

    await mongoose.disconnect();
    console.log("Done. Disconnected.");
  } catch (err) {
    console.error("Seeding error:", err.message);
    process.exit(1);
  }
}

seed();