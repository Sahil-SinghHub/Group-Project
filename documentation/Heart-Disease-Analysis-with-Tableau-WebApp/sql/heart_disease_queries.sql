-- Select database
USE heart_disease_analysis_project;

-- Check number of rows
SELECT COUNT(*) AS total_records
FROM heart_disease;
SELECT * FROM heart_disease LIMIT 5;
-- View table structure
DESCRIBE heart_disease;

-- Heart disease distribution
SELECT `HeartDisease`, COUNT(*) AS total
FROM heart_disease
GROUP BY `HeartDisease`;

-- Age distribution
SELECT `AgeCategory`, COUNT(*) AS total
FROM heart_disease
GROUP BY `AgeCategory`;

-- Smoking vs heart disease
SELECT Smoking, `HeartDisease`, COUNT(*) AS total
FROM heart_disease
GROUP BY Smoking, `HeartDisease`;

-- Average BMI
SELECT AVG(BMI) AS average_bmi
FROM heart_disease;

-- Stroke distribution
SELECT Stroke, COUNT(*) AS total
FROM heart_disease
GROUP BY Stroke;

-- Diabetic distribution
SELECT Diabetic, COUNT(*) AS total
FROM heart_disease
GROUP BY Diabetic;