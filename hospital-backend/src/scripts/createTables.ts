import pool from '../config/database.js';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Read SQL file for creating admin user table
const sqlFile = readFileSync(
  join(__dirname, '../../database/migrations/001_create_admin_user_and_normal_user_tables.sql'),
  'utf-8'
);

async function createUsersTable() {
  try {
    console.log('Creating users table...');
    
    await pool.query(sqlFile);
    
    console.log('users table created successfully!');
    
    const result = await pool.query(`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'users'
      ORDER BY ordinal_position;
    `);
    
    result.rows.forEach((row: { column_name: string; data_type: string }) => {
      console.log(`- ${row.column_name}: ${row.data_type}`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating table:', error);
    process.exit(1);
  }
}

async function main() {
  await createUsersTable();
}

main();

