import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import dotenv from 'dotenv';

dotenv.config();

export const initDb = async () => {
  const db = await open({
    filename: process.env.DB_FILE || 'database.sqlite',
    driver: sqlite3.Database
  });

  // Create users table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    )
  `);

  // Create samples table for public APIs
  await db.exec(`
    CREATE TABLE IF NOT EXISTS samples (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      type TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create secret_samples table for protected APIs
  await db.exec(`
    CREATE TABLE IF NOT EXISTS secret_samples (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT,
      owner_id INTEGER,
      FOREIGN KEY (owner_id) REFERENCES users (id)
    )
  `);

  return db;
};

export const getDb = async () => {
  return await open({
    filename: process.env.DB_FILE || 'database.sqlite',
    driver: sqlite3.Database
  });
};
