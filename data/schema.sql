- Create the projects table
CREATE TABLE projects (
    id INT PRIMARY KEY AUTO_INCREMENT,
    project_name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL, -- e.g., 'Drywall', 'Acoustic Ceiling', 'Insulation'
    location VARCHAR(100) NOT NULL,
    area_sqm DECIMAL(10, 2) NOT NULL,
    completion_date DATE,
    status VARCHAR(20) DEFAULT 'Completed'
);

-- Insert sample data for Renass Trockenbau
INSERT INTO projects (project_name, category, location, area_sqm, completion_date, status)
VALUES 
    ('Office Partitioning Center', 'Drywall', 'Hanover', 320.50, '2026-08-15', 'Completed'),
    ('Modern Loft Acoustic Ceiling', 'Acoustic Ceiling', 'Hanover', 145.00, '2026-09-22', 'Completed'),
    ('Commercial Fire Protection Walls', 'Fire Protection', 'Braunschweig', 510.00, '2026-10-10', 'Completed'),
    ('Residential Attic Insulation', 'Insulation', 'Langenhagen', 95.75, '2026-11-05', 'In Progress');

-- Example query to calculate total square meters completed
SELECT category, COUNT(*) AS total_projects, SUM(area_sqm) AS total_area
FROM projects
GROUP BY category;

