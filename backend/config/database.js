import mysql from 'mysql2';
import dotenv from 'dotenv';

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'google_login_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Create users table if it doesn't exist (matches your schema)
const createUsersTable = () => {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      google_id VARCHAR(255) UNIQUE NOT NULL,
      name VARCHAR(100),
      email VARCHAR(100) UNIQUE,
      phone VARCHAR(20),
      role ENUM('Intern', 'Admin') DEFAULT 'Intern',
      picture VARCHAR(255),
      internship_start DATE NULL,
      internship_end DATE NULL,
      internship_duration INT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  
  pool.execute(createTableQuery, (err, results) => {
    if (err) {
      console.error('❌ Error creating users table:', err);
    } else {
      console.log('✅ Users table ready');
    }
  });
};

// Create additional tables for the internship system
const createAdditionalTables = () => {
  const tables = [
    // Tasks table
    `CREATE TABLE IF NOT EXISTS tasks (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      deadline DATETIME NOT NULL,
      assigned_to INT NULL,
      created_by INT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
    )`,
    
    // Task submissions table
    `CREATE TABLE IF NOT EXISTS task_submissions (
      id INT AUTO_INCREMENT PRIMARY KEY,
      task_id INT NOT NULL,
      submitted_by INT NOT NULL,
      submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      file_path VARCHAR(255),
      is_late BOOLEAN DEFAULT FALSE,
      FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
      FOREIGN KEY (submitted_by) REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE KEY unique_submission (task_id, submitted_by)
    )`,
    
    // Meetings table
    `CREATE TABLE IF NOT EXISTS meetings (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      meeting_link TEXT NOT NULL,
      date_time DATETIME NOT NULL,
      description TEXT,
      created_by INT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
    )`,
    
    // Messages table (if not exists)
    `CREATE TABLE IF NOT EXISTS messages (
      id INT AUTO_INCREMENT PRIMARY KEY,
      sender_id INT NOT NULL,
      content TEXT NOT NULL,
      receiver_id INT NULL,
      target_role ENUM('Intern', 'Admin') DEFAULT 'Intern',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE SET NULL
    )`,

    // Internship durations table
    `CREATE TABLE IF NOT EXISTS internship_durations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      intern_id INT NOT NULL,
      duration_months INT NOT NULL,
      start_date DATE NOT NULL,
      end_date DATE NOT NULL,
      set_by INT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (intern_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (set_by) REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE KEY unique_intern_duration (intern_id)
    )`,

    // Shared files table
    `CREATE TABLE IF NOT EXISTS shared_files (
      id INT AUTO_INCREMENT PRIMARY KEY,
      intern_id INT NULL,
      file_name VARCHAR(255) NOT NULL,
      file_path VARCHAR(500) NOT NULL,
      uploaded_by INT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (intern_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE CASCADE
    )`
  ];
  
  tables.forEach((tableQuery, index) => {
    pool.execute(tableQuery, (err, results) => {
      if (err) {
        console.error(`❌ Error creating table ${index + 1}:`, err);
      } else {
        console.log(`✅ Table ${index + 1} ready`);
      }
    });
  });
};

// Initialize database
createUsersTable();
createAdditionalTables();

const promisePool = pool.promise();

export default promisePool;
