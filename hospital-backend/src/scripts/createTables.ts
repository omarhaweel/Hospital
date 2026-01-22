import pool from '../config/database.js';
import { readdirSync, readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Read SQL file for creating admin user table
const sqlFiles = readdirSync(join(__dirname, '../../database/migrations'));
for (const sqlFile of sqlFiles) {
  console.log(sqlFile);
}

async function createTables() {
  console.log('Creating tables...');
  
  for (const sqlFile of sqlFiles) {
    await pool.query(readFileSync(join(__dirname, '../../database/migrations', sqlFile), 'utf-8'));
  }
  console.log('Tables created successfully!');    
}

async function main() {
  await createTables();
  process.exit(0);
}

main();

