-- Alter shared_files table to match the backend code expectations

-- Make intern_id nullable for global file shares
ALTER TABLE shared_files MODIFY COLUMN intern_id INT NULL;

-- Rename columns to match backend usage
ALTER TABLE shared_files CHANGE COLUMN filename file_name VARCHAR(255) NOT NULL;
ALTER TABLE shared_files CHANGE COLUMN filepath file_path VARCHAR(500) NOT NULL;
ALTER TABLE shared_files CHANGE COLUMN shared_by uploaded_by INT NOT NULL;
