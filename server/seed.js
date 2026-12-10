import mongoose from "mongoose";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

import Project from "./models/Project.js";

// ✅ Explicit .env path — chahe kahin se chalao, .env load hoga
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, ".env") });

// ✅ .env se URI, warna default local
const MONGO_URI = "mongodb+srv://Ritu:Ritu859525@cluster0.opjvb9s.mongodb.net/Portfolio?retryWrites=true&w=majority&appName=Cluster0";

// 🔍 Debug — confirm karne ke liye ki kaunsi URI use ho rahi hai
console.log("🔍 Using MONGO_URI:", MONGO_URI.replace(/:\/\/.*@/, "://***@"));

const sampleProjects = [
  {
    title: "HRMS — Human Resource Management System",
    description:
      "Web application for employee records, attendance, payroll, and leave management. Built modules for employee management, attendance, payroll processing, and leave management, with a responsive React.js frontend and Java/Spring Boot backend via REST APIs.",
    tech: [
      "React.js",
      "HTML",
      "CSS",
      "Bootstrap",
      "JavaScript",
      "Java",
      "Spring Boot",
      "PostgreSQL",
    ],
    githubUrl: "https://github.com/RituKushwaha07",
    liveUrl: "",
    featured: true,
    order: 1,
  },
  {
    title: "E-Commerce Web Application",
    description:
      "Full-stack web application for online shopping with authentication and cart management. Built user and admin sections with authentication, product search, filtering, and product management, plus shopping cart and quantity handling via Axios. Deployed on Vercel with MongoDB for data storage.",
    tech: [
      "React.js",
      "HTML",
      "CSS",
      "Bootstrap",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    githubUrl: "https://github.com/RituKushwaha07",
    liveUrl: "https://e-commerce-frontend-orcin-one.vercel.app/",
    featured: true,
    order: 2,
  },
  {
    title: "Multi-Restaurant Table Booking",
    description:
      "Multi-restaurant table booking platform where users can register, browse restaurants, choose a date and time slot, pay online, and receive an email confirmation, with a booking history section. Includes an owner dashboard and an admin panel to manage restaurants, tables, and reservations. Deployed on Vercel.",
    tech: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Bootstrap",
      "Git",
      "GitHub",
      "Vercel",
    ],
    githubUrl: "https://github.com/RituKushwaha07",
    liveUrl: "https://multi-restaurant-table-booking-s781.vercel.app/",
    featured: true,
    order: 3,
  },
];

async function seed() {
  try {
    console.log("⏳ Connecting to MongoDB...");
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB for seeding...");
    console.log(`📦 Database: ${mongoose.connection.name}`);

    await Project.deleteMany({});
    console.log("🗑️  Cleared existing projects.");

    const inserted = await Project.insertMany(sampleProjects);
    console.log(`✅ Inserted ${inserted.length} sample projects.`);

    await mongoose.disconnect();
    console.log("🔌 Done. Disconnected.");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding error:", err.message);
    process.exit(1);
  }
}

seed();