import pg from 'pg';
import dotenv from 'dotenv';

// Load .env file - this makes DATABASE_URL from .env available via process.env
dotenv.config();

const { Pool } = pg;

// Database connection pool
// connectionString reads DATABASE_URL from .env file (loaded above)
// In production, DATABASE_URL comes from environment variables (Render dashboard)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL, // Reads from .env file
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

// Test database connection
pool.on('connect', () => {
  console.log('Connected to PostgreSQL database');
});

pool.on('error', (err: Error) => {
  console.error('Database connection error:', err);
});

// Helper function to test connection
export const testConnection = async (): Promise<boolean> => {
  try {
    const result = await pool.query('SELECT NOW()');
    console.log('Database connection test successful:', result.rows[0].now);
    return true;
  } catch (error) {
    console.error('Database connection test failed:', error);
    return false;
  }
};

export default pool;
