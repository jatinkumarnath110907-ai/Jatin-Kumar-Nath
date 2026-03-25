CREATE TABLE IF NOT EXISTS applicants (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    program_applied VARCHAR(100) NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending',
    application_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    gpa DECIMAL(3,2),
    notes TEXT
);

INSERT INTO applicants (first_name, last_name, email, program_applied, status, gpa, notes) VALUES
('John', 'Doe', 'john.doe@example.com', 'BSc Computer Science', 'Accepted', 3.8, 'Strong math background'),
('Jane', 'Smith', 'jane.smith@example.com', 'MSc Artificial Intelligence', 'Pending', 3.9, 'Excellent recommendations'),
('Alice', 'Johnson', 'alice.j@example.com', 'BBA Business Administration', 'Under Review', 3.5, 'Needs financial aid information'),
('Bob', 'Williams', 'bob.w@example.com', 'BSc Data Science', 'Accepted', 3.7, 'Transfer student'),
('Charlie', 'Brown', 'charlie.b@example.com', 'MSc Cybersecurity', 'Rejected', 2.8, 'Did not meet prerequisites'),
('Diana', 'Prince', 'diana.p@example.com', 'BA Psychology', 'Pending', 4.0, 'Top of class'),
('Evan', 'Wright', 'evan.w@example.com', 'BSc Mechanical Engineering', 'Accepted', 3.6, ''),
('Fiona', 'Gallagher', 'fiona.g@example.com', 'MSc Nursing', 'Under Review', 3.4, 'Missing one transcript'),
('George', 'Martin', 'george.m@example.com', 'BA Creative Writing', 'Pending', 3.2, 'Submitted great portfolio'),
('Hannah', 'Abbott', 'hannah.a@example.com', 'BSc Biology', 'Accepted', 3.9, 'Pre-med track')
ON CONFLICT (email) DO NOTHING;
