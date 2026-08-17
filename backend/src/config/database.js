import Database from "better-sqlite3";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbDirectory = path.join(__dirname, "../db");

fs.mkdirSync(dbDirectory, { recursive: true });

const dbPath = path.join(dbDirectory, "ultra.db");

const db = new Database(dbPath);

db.pragma("foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    subject TEXT NOT NULL,
    grade TEXT NOT NULL,
    price REAL NOT NULL,
    teacher_name TEXT NOT NULL,
    teacher_rating REAL NOT NULL,
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);
const courseCount = db
  .prepare("SELECT COUNT(*) AS count FROM courses")
  .get();

if (courseCount.count === 0) {
  const insertCourse = db.prepare(`
    INSERT INTO courses (
      name,
      subject,
      grade,
      price,
      teacher_name,
      teacher_rating,
      description
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const courses = [
    [
      "Mathematics Fundamentals",
      "Mathematics",
      "Grade 6",
      799,
      "Priya Sharma",
      4.8,
      "Build strong mathematical foundations through practical lessons."
    ],
    [
      "Advanced Mathematics",
      "Mathematics",
      "Grade 8",
      1299,
      "Rahul Mehta",
      4.9,
      "Learn algebra, geometry and advanced problem-solving techniques."
    ],
    [
      "Physics Basics",
      "Physics",
      "Grade 8",
      999,
      "Arjun Rao",
      4.7,
      "Understand core physics concepts with simple explanations."
    ],
    [
      "Introduction to Biology",
      "Biology",
      "Grade 7",
      699,
      "Sneha Patel",
      4.6,
      "Explore cells, organisms and the basics of life sciences."
    ],
    [
      "English Communication",
      "English",
      "Grade 6",
      599,
      "Ananya Kapoor",
      4.8,
      "Improve grammar, vocabulary and everyday communication skills."
    ],
    [
      "Creative Writing",
      "English",
      "Grade 9",
      899,
      "Vikram Singh",
      4.5,
      "Develop storytelling, writing and creative expression skills."
    ],
    [
      "Chemistry Essentials",
      "Chemistry",
      "Grade 9",
      1199,
      "Neha Verma",
      4.9,
      "Learn fundamental chemistry concepts through examples."
    ],
    [
      "Coding for Beginners",
      "Computer Science",
      "Grade 7",
      1499,
      "Karan Gupta",
      4.9,
      "Learn programming fundamentals through beginner-friendly projects."
    ],
    [
      "Web Development Basics",
      "Computer Science",
      "Grade 10",
      1799,
      "Aditya Kumar",
      4.7,
      "Learn HTML, CSS and JavaScript by building practical projects."
    ],
    [
      "Environmental Science",
      "Science",
      "Grade 6",
      749,
      "Meera Joshi",
      4.4,
      "Understand ecosystems, climate and environmental responsibility."
    ],
    [
      "History of India",
      "History",
      "Grade 8",
      649,
      "Rohit Nair",
      4.6,
      "Explore important events and people from Indian history."
    ],
    [
      "Geography Fundamentals",
      "Geography",
      "Grade 7",
      699,
      "Pooja Iyer",
      4.5,
      "Learn about maps, climate, resources and physical geography."
    ]
  ];

  const insertMany = db.transaction((courses) => {
    for (const course of courses) {
      insertCourse.run(...course);
    }
  });

  insertMany(courses);
}
export default db;
