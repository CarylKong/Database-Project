-- CREATE TABLES
-- Faculty table:
CREATE TABLE Faculty (
    Faculty_ID INT PRIMARY KEY,
    Faculty_name VARCHAR(50) UNIQUE NOT NULL,
    Faculty_head INT  
);

-- Department table:
CREATE TABLE Department (
    Dept_ID INT PRIMARY KEY,
    Dept_name VARCHAR(50) UNIQUE NOT NULL,
    Faculty_ID INT NOT NULL,

    CONSTRAINT c_fk_dept_faculty FOREIGN KEY (Faculty_ID) REFERENCES Faculty(Faculty_ID)
);

-- Programme table:
CREATE TABLE Programme (
    Prog_ID INT PRIMARY KEY,
    Prog_name VARCHAR(50) UNIQUE NOT NULL,
    Dept_ID INT NOT NULL,
    Study_level VARCHAR(50) NOT NULL,
    Duration INT NOT NULL,
    Total_credit INT NOT NULL, 

    CONSTRAINT c_fk_prog_dept FOREIGN KEY (Dept_ID) REFERENCES Department(Dept_ID),
    CONSTRAINT c_chk_dept_lvl CHECK (Study_level IN ('Diploma', 'Bachelor', 'Master', 'PhD')),
    CONSTRAINT c_chk_dept_dur CHECK (Duration > 0),
    CONSTRAINT c_chk_dept_credit CHECK (Total_credit > 0)
);

-- Student table:
CREATE TABLE Student (
    Student_ID INT PRIMARY KEY,
    Fname VARCHAR(50) NOT NULL,
    Lname VARCHAR(50) NOT NULL,
    Email VARCHAR(50) UNIQUE NOT NULL,
    Phone VARCHAR(15),
    Gender CHAR(1) DEFAULT 'U',
    DOB DATE NOT NULL,
    Admission_date DATE NOT NULL,
    Intake VARCHAR(20) NOT NULL,
    Prog_ID INT NOT NULL,
    Status VARCHAR(15), 

    CONSTRAINT c_chk_stud_gender CHECK (Gender IN ('M', 'F', 'U')),
    CONSTRAINT c_fk_stud_prog FOREIGN KEY (Prog_ID) REFERENCES Programme(Prog_ID),
    CONSTRAINT c_chk_stud_status CHECK (Status IN ('Active', 'Graduated', 'Suspended', 'Withdrawn'))
);

-- Lecturer table:
CREATE TABLE Lecturer (
    Lecturer_ID INT PRIMARY KEY,
    Fname VARCHAR(50) NOT NULL,
    Lname VARCHAR(50) NOT NULL,
    Email VARCHAR(50) UNIQUE NOT NULL,
    Hire_date DATE NOT NULL,
    Dept_ID INT NOT NULL,
    Qualification VARCHAR(50) NOT NULL,
    Academic_rank VARCHAR(30) DEFAULT 'Lecturer',
    Employment_status VARCHAR(20),

    CONSTRAINT c_fk_lec_dept FOREIGN KEY (Dept_ID) REFERENCES Department(Dept_ID),
    CONSTRAINT c_chk_emp_status CHECK (Employment_status IN ('Full-Time', 'Part-Time', 'Contract'))
);

-- Subject table:
CREATE TABLE Subject (
    Subj_ID INT PRIMARY KEY,
    Subj_code VARCHAR(10) UNIQUE NOT NULL,
    Subj_name VARCHAR(50) NOT NULL,
    Credit_hour INT NOT NULL,
    Dept_ID INT NOT NULL,

    CONSTRAINT c_chk_subj_cred_hr CHECK (Credit_hour BETWEEN 1 AND 6),
    CONSTRAINT c_fk_subj_dept FOREIGN KEY (Dept_ID) REFERENCES Department(Dept_ID)
);

-- Prerequisite table:
CREATE TABLE Prerequisite (
    Subj_ID           INT NOT NULL,
    Prerequisite_ID   INT,

    CONSTRAINT c_pk_prerequisite PRIMARY KEY (Subj_ID, Prerequisite_ID),

    CONSTRAINT c_fk_prereq_subj FOREIGN KEY (Subj_ID) 
        REFERENCES Subject(Subj_ID) ON DELETE CASCADE,

    CONSTRAINT c_fk_prereq_required FOREIGN KEY (Prerequisite_ID) 
        REFERENCES Subject(Subj_ID) ON DELETE CASCADE,

    CONSTRAINT c_chk_prereq CHECK (Subj_ID <> Prerequisite_ID)
);

-- Class_Schedule table:
CREATE TABLE Class_Schedule (
    Sched_ID INT PRIMARY KEY,
    Subj_ID INT UNIQUE NOT NULL,
    Lecturer_ID INT,
    Academic_year VARCHAR(9) NOT NULL,
    Semester INT NOT NULL,
    Class_group VARCHAR(10) NOT NULL,
    Day VARCHAR(10) NOT NULL,
    Start_time DATE NOT NULL,
    End_time DATE NOT NULL,
    Venue VARCHAR(30),

    CONSTRAINT c_fk_sched_subj FOREIGN KEY (Subj_ID) REFERENCES Subject(Subj_ID),
    CONSTRAINT c_fk_sched_lect FOREIGN KEY (Lecturer_ID) REFERENCES Lecturer(Lecturer_ID),
    CONSTRAINT c_chk_sched_day CHECK (Day IN ('Monday' , 'Tuesday', 'Wednesday', 
        'Thursday', 'Friday', 'Saturday', 'Sunday')),
    CONSTRAINT c_chk_sched_start CHECK (Start_time < End_time)
);

-- Enrolment table:
CREATE TABLE Enrolment (
    Enrol_ID INT PRIMARY KEY,
    Student_ID INT NOT NULL,
    Sched_ID INT NOT NULL,
    Enrol_date DATE NOT NULL,
    Enrol_status VARCHAR(20) NOT NULL,

    CONSTRAINT c_fk_enrol_stud FOREIGN KEY (Student_ID) REFERENCES Student(Student_ID),
    CONSTRAINT c_fk_enrol_sched FOREIGN KEY (Sched_ID) REFERENCES Class_Schedule(Sched_ID),
    CONSTRAINT c_chk_enrol_status CHECK (Enrol_status IN ('Enrolled', 'Dropped', 'Completed'))
);

-- Attendance table:
CREATE TABLE Attendance (
    Attend_ID INT PRIMARY KEY,
    Enrol_ID INT NOT NULL,
    Attend_date DATE NOT NULL,
    Attend_status VARCHAR(10) NOT NULL,

    CONSTRAINT c_fk_attend_enrol FOREIGN KEY (Enrol_ID) REFERENCES Enrolment(Enrol_ID),
    CONSTRAINT c_chk_attend_status CHECK (Attend_status IN ('Present', 'Late', 'Absent', 'Excused'))
);

-- Results table:
CREATE TABLE Results (
    Result_ID INT PRIMARY KEY,
    Enrol_ID INT NOT NULL,
    CW_mark DECIMAL(5,2),
    Final_assessment DECIMAL(5,2),
    Total_mark DECIMAL(5,2),
    Grade CHAR(2),

    CONSTRAINT c_fk_res_enrol FOREIGN KEY (Enrol_ID) REFERENCES Enrolment(Enrol_ID),
    CONSTRAINT c_chk_res_CW CHECK (CW_mark BETWEEN 0 AND 100),
    CONSTRAINT c_chk_res_FA CHECK (Final_assessment BETWEEN 0 AND 100),
    CONSTRAINT c_chk_res_total CHECK (Total_mark BETWEEN 0 AND 100),
    CONSTRAINT c_chk_res_grade 
        CHECK (Grade IN ('A+', 'A', 'A-', 'B+', 'B', 'B-', 'C', 'C-', 'D', 'F'))
);

-- Fee_Payment table:
CREATE TABLE Fee_Payment (
    Payment_ID INT PRIMARY KEY,
    Student_ID INT NOT NULL,
    Payment_date DATE NOT NULL,
    Amount_paid DECIMAL(8,2) NOT NULL,
    Payment_method VARCHAR(20) NOT NULL,
    Payment_status VARCHAR(20),

    CONSTRAINT c_fk_pay_stud FOREIGN KEY (Student_ID) REFERENCES Student(Student_ID),
    CONSTRAINT c_chk_pay_amt CHECK (Amount_paid > 0),
    CONSTRAINT c_chk_pay_method CHECK 
        (Payment_method IN ('Cash', 'Bank Transfer', 'Credit Card', 'Debit Card', 'Online Payment')),
    CONSTRAINT c_chk_pay_status CHECK (Payment_status IN ('Paid', 'Pending', 'Failed'))
);


-- CREATE SEQUENCES
-- Sequence for Enrol_ID in Enrolment table
CREATE SEQUENCE s_enrol_id
START WITH 1
INCREMENT BY 1;

-- Sequence for Attend_ID in Attendance table
CREATE SEQUENCE s_attend_id
START WITH 1
INCREMENT BY 1;

-- Sequence for Result_ID in Results table
CREATE SEQUENCE s_result_id
START WITH 1
INCREMENT BY 1;

-- Sequence for Payment_ID in Fee_Payment table
CREATE SEQUENCE s_payment_id
START WITH 1
INCREMENT BY 1;

-- Sequence for Sched_ID in Schedule table
CREATE SEQUENCE s_sched_id
START WITH 1
INCREMENT BY 1;



-- INSERT VALUES INTO ALL TABLES
-- Insert values into Faculty table
INSERT INTO Faculty (Faculty_ID, Faculty_name, Faculty_head)
VALUES (1, 'Faculty of Engineering and Technology', 101);

INSERT INTO Faculty (Faculty_ID, Faculty_name, Faculty_head)
VALUES (2, 'Faculty of Medical and Life Sciences', 102);

INSERT INTO Faculty (Faculty_ID, Faculty_name, Faculty_head)
VALUES (3, 'Faculty of Business', 103);

-- Insert values into Department table
INSERT INTO Department (Dept_ID, Dept_name, Faculty_ID)
VALUES (1, 'Smart Computing and Cyber Resilience', 1);

INSERT INTO Department (Dept_ID, Dept_name, Faculty_ID)
VALUES (2, 'Data Science and Artificial Intelligence', 1);

INSERT INTO Department (Dept_ID, Dept_name, Faculty_ID)
VALUES (3, 'Medical Education', 2);

INSERT INTO Department (Dept_ID, Dept_name, Faculty_ID)
VALUES (4, 'Nursing', 2);

INSERT INTO Department (Dept_ID, Dept_name, Faculty_ID)
VALUES (5, 'Accounting and Finance', 3);

-- Insert values into Programme table
INSERT INTO Programme (Prog_ID, Prog_name, Dept_ID, Study_level, Duration, Total_credit)
VALUES (1, 'BSc Computer Science', 1, 'Bachelor', 3, 120);

INSERT INTO Programme (Prog_ID, Prog_name, Dept_ID, Study_level, Duration, Total_credit)
VALUES (2, 'BSc Artificial Intelligence', 2, 'Bachelor', 3, 120);

INSERT INTO Programme (Prog_ID, Prog_name, Dept_ID, Study_level, Duration, Total_credit)
VALUES (3, 'Doctor of Philosophy in Medical Science', 3, 'PhD', 3, 70);

INSERT INTO Programme (Prog_ID, Prog_name, Dept_ID, Study_level, Duration, Total_credit)
VALUES (4, 'Diploma in Nursing', 4, 'Diploma', 3, 120);

INSERT INTO Programme (Prog_ID, Prog_name, Dept_ID, Study_level, Duration, Total_credit)
VALUES (5, 'Master of Business Administration', 5, 'Master', 2, 40);

-- Insert values into Student table
INSERT INTO Student (Student_ID, Fname, Lname, Email, Phone, Gender, DOB, Admission_date, Intake, Prog_ID, Status)
VALUES (1001, 'Emily', 'Smith', 'emily@email.com', '011-1230042', 'F', TO_DATE('2005-03-15','YYYY-MM-DD'), TO_DATE('2023-08-01','YYYY-MM-DD'), 'Sept 2023', 1, 'Active');

INSERT INTO Student (Student_ID, Fname, Lname, Email, Phone, Gender, DOB, Admission_date, Intake, Prog_ID, Status)
VALUES (1002, 'Henry', 'Wilson', 'henry@email.com', '019-2009841', 'M', TO_DATE('2001-07-20','YYYY-MM-DD'), TO_DATE('2022-02-03','YYYY-MM-DD'), 'Apr 2022', 2, 'Graduated');

INSERT INTO Student (Student_ID, Fname, Lname, Email, Phone, Gender, DOB, Admission_date, Intake, Prog_ID, Status)
VALUES (1003, 'Charlie', 'Lee', 'charlie@email.com', '015-9384135', 'M', TO_DATE('2000-01-10','YYYY-MM-DD'), TO_DATE('2024-05-16','YYYY-MM-DD'), 'Sept 2024', 3, 'Active');

INSERT INTO Student (Student_ID, Fname, Lname, Email, Phone, Gender, DOB, Admission_date, Intake, Prog_ID, Status)
VALUES (1004, 'Rachel', 'Brown', 'rachel@email.com', '018-3885022', 'F', TO_DATE('2003-05-05','YYYY-MM-DD'), TO_DATE('2025-03-01','YYYY-MM-DD'), 'Apr 2025', 4, 'Active');

INSERT INTO Student (Student_ID, Fname, Lname, Email, Phone, Gender, DOB, Admission_date, Intake, Prog_ID, Status)
VALUES (1005, 'Leo', 'Wang', 'leo@email.com', '012-0999314', 'M', TO_DATE('2002-11-11','YYYY-MM-DD'), TO_DATE('2023-12-03','YYYY-MM-DD'), 'Jan 2025', 5, 'Active');

-- Insert values into Lecturer table
INSERT INTO Lecturer (Lecturer_ID, Fname, Lname, Email, Hire_date, Dept_ID, Qualification, Academic_rank, Employment_status)
VALUES (101, 'Anderson', 'Green', 'anderson@email.com', TO_DATE('2015-08-17','YYYY-MM-DD'), 1, 'PhD', 'Professor', 'Full-Time');

INSERT INTO Lecturer (Lecturer_ID, Fname, Lname, Email, Hire_date, Dept_ID, Qualification, Academic_rank, Employment_status)
VALUES (102, 'Cassandra', 'Jones', 'cassandra@email.com', TO_DATE('2016-02-08','YYYY-MM-DD'), 2, 'PhD', 'Associate Professor', 'Part-Time');

INSERT INTO Lecturer (Lecturer_ID, Fname, Lname, Email, Hire_date, Dept_ID, Qualification, Academic_rank, Employment_status)
VALUES (103, 'Ethan', 'Johnson', 'ethan@email.com', TO_DATE('2018-01-12','YYYY-MM-DD'), 3, 'PhD', 'Lecturer', 'Full-Time');

INSERT INTO Lecturer (Lecturer_ID, Fname, Lname, Email, Hire_date, Dept_ID, Qualification, Academic_rank, Employment_status)
VALUES (104, 'Felicia', 'Tang', 'felicia@email.com', TO_DATE('2019-02-25','YYYY-MM-DD'), 4, 'PhD', 'Lecturer', 'Full-Time');

INSERT INTO Lecturer (Lecturer_ID, Fname, Lname, Email, Hire_date, Dept_ID, Qualification, Academic_rank, Employment_status)
VALUES (105, 'Oliver', 'Lim', 'oliver@email.com', TO_DATE('2017-05-09','YYYY-MM-DD'), 5, 'MBA', 'Senior Lecturer', 'Full-Time');

-- Add foreign key constraint for Faculty_head in Faculty table
ALTER TABLE Faculty ADD CONSTRAINT c_fk_faculty_head 
    FOREIGN KEY (faculty_head) REFERENCES Lecturer(Lecturer_ID);

-- Insert values into Subject table
INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (201, 'CS101', 'Programming Principles', 4, 1);

INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (202, 'AI102', 'Machine Learning Operations', 4, 2);

INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (203, 'AI205', 'Deep Learning', 4, 2);

INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (204, 'NS303', 'Pharmacology', 3, 3);

INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (205, 'MBA103', 'Strategic Management and Analysis', 3, 5);

-- Insert values into Prerequisite table
INSERT INTO Prerequisite (Subj_ID, Prerequisite_ID)
VALUES (203, 202);

-- Insert values into Class_Schedule table
INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year, Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 201, 101, '2025/2026', 1, 'Lecture1', 'Monday', TO_DATE('08:00','HH24:MI'), TO_DATE('10:00','HH24:MI'), 'Lecture Hall 1');

INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year, Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 202, 101, '2025/2026', 2, 'Practical2', 'Wednesday', TO_DATE('09:30','HH24:MI'), TO_DATE('11:30','HH24:MI'), 'Computing Lab 5');

INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year, Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 203, 102, '2025/2026', 1, 'Tutorial3', 'Thursday', TO_DATE('10:00','HH24:MI'), TO_DATE('12:00','HH24:MI'), 'UW-8-9');

INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year, Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 204, 103, '2025/2026', 3, 'Lecture2', 'Friday', TO_DATE('12:00','HH24:MI'), TO_DATE('14:00','HH24:MI'), 'Lecture Theatre 2');

INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year, Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 205, 105, '2025/2026', 2, 'Tutorial2', 'Tuesday', TO_DATE('14:30','HH24:MI'), TO_DATE('16:30','HH24:MI'), 'UE-3-6');

-- Insert values into Enrolment table
INSERT INTO Enrolment (Enrol_ID, Student_ID, Sched_ID, Enrol_date, Enrol_status)
VALUES (s_enrol_id.NEXTVAL, 1001, 1, TO_DATE('2025-08-28','YYYY-MM-DD'), 'Enrolled');

INSERT INTO Enrolment (Enrol_ID, Student_ID, Sched_ID, Enrol_date, Enrol_status)
VALUES (s_enrol_id.NEXTVAL, 1001, 2, TO_DATE('2025-03-02','YYYY-MM-DD'), 'Completed');

INSERT INTO Enrolment (Enrol_ID, Student_ID, Sched_ID, Enrol_date, Enrol_status)
VALUES (s_enrol_id.NEXTVAL, 1003, 1, TO_DATE('2025-08-30','YYYY-MM-DD'), 'Enrolled');

INSERT INTO Enrolment (Enrol_ID, Student_ID, Sched_ID, Enrol_date, Enrol_status)
VALUES (s_enrol_id.NEXTVAL, 1004, 2, TO_DATE('2025-08-27','YYYY-MM-DD'), 'Enrolled');

INSERT INTO Enrolment (Enrol_ID, Student_ID, Sched_ID, Enrol_date, Enrol_status)
VALUES (s_enrol_id.NEXTVAL, 1002, 1, TO_DATE('2025-09-01','YYYY-MM-DD'), 'Enrolled');

-- Insert values into Attendance table
INSERT INTO Attendance (Attend_ID, Enrol_ID, Attend_date, Attend_status)
VALUES (s_attend_id.NEXTVAL, 1, TO_DATE('2025-11-26','YYYY-MM-DD'), 'Present');

INSERT INTO Attendance (Attend_ID, Enrol_ID, Attend_date, Attend_status)
VALUES (s_attend_id.NEXTVAL, 2, TO_DATE('2025-11-29','YYYY-MM-DD'), 'Late');

INSERT INTO Attendance (Attend_ID, Enrol_ID, Attend_date, Attend_status)
VALUES (s_attend_id.NEXTVAL, 3, TO_DATE('2025-12-06','YYYY-MM-DD'), 'Present');

INSERT INTO Attendance (Attend_ID, Enrol_ID, Attend_date, Attend_status)
VALUES (s_attend_id.NEXTVAL, 1, TO_DATE('2025-12-11','YYYY-MM-DD'), 'Excused');

INSERT INTO Attendance (Attend_ID, Enrol_ID, Attend_date, Attend_status)
VALUES (s_attend_id.NEXTVAL, 2, TO_DATE('2025-12-23','YYYY-MM-DD'), 'Absent');

-- Insert values into Results table
INSERT INTO Results (Result_ID, Enrol_ID, CW_mark, Final_assessment, Total_mark, Grade)
VALUES (s_result_id.NEXTVAL, 1, 35, 43.5, 78.5, 'A');

INSERT INTO Results (Result_ID, Enrol_ID, CW_mark, Final_assessment, Total_mark, Grade)
VALUES (s_result_id.NEXTVAL, 2, 40, 31, 71, 'A-');

INSERT INTO Results (Result_ID, Enrol_ID, CW_mark, Final_assessment, Total_mark, Grade)
VALUES (s_result_id.NEXTVAL, 1, 37, 28, 65, 'B+');

INSERT INTO Results (Result_ID, Enrol_ID, CW_mark, Final_assessment, Total_mark, Grade)
VALUES (s_result_id.NEXTVAL, 22, 24, 32, 56, 'B-');

INSERT INTO Results (Result_ID, Enrol_ID, CW_mark, Final_assessment, Total_mark, Grade)
VALUES (s_result_id.NEXTVAL, 21, 45, 47, 92, 'A+');

-- Insert values into Fee_Payment table
INSERT INTO Fee_Payment (Payment_ID, Student_ID, Payment_date, Amount_paid, Payment_method, Payment_status)
VALUES (s_payment_id.NEXTVAL, 1001, TO_DATE('2025-08-02','YYYY-MM-DD'), 1000, 'Cash', 'Paid');

INSERT INTO Fee_Payment (Payment_ID, Student_ID, Payment_date, Amount_paid, Payment_method, Payment_status)
VALUES (s_payment_id.NEXTVAL, 1002, TO_DATE('2025-07-18','YYYY-MM-DD'), 11350, 'Credit Card', 'Paid');

INSERT INTO Fee_Payment (Payment_ID, Student_ID, Payment_date, Amount_paid, Payment_method, Payment_status)
VALUES (s_payment_id.NEXTVAL, 1003, TO_DATE('2025-09-28','YYYY-MM-DD'), 7600, 'Bank Transfer', 'Pending');

INSERT INTO Fee_Payment (Payment_ID, Student_ID, Payment_date, Amount_paid, Payment_method, Payment_status)
VALUES (s_payment_id.NEXTVAL, 1004, TO_DATE('2024-12-09','YYYY-MM-DD'), 1300, 'Online Payment', 'Paid');

INSERT INTO Fee_Payment (Payment_ID, Student_ID, Payment_date, Amount_paid, Payment_method, Payment_status)
VALUES (s_payment_id.NEXTVAL, 1005, TO_DATE('2024-05-16','YYYY-MM-DD'), 6250, 'Credit Card', 'Failed');



-- CREATE TRIGGERS FOR INTEGRITY CONTROL
-- TRIGGER 1: To prevent enrolment if prerequisite not completed
CREATE OR REPLACE TRIGGER trg_chk_prereq
BEFORE INSERT ON Enrolment
FOR EACH ROW
DECLARE 
    v_count NUMBER;
BEGIN
    -- Count unmet prerequisites
    SELECT COUNT(*) INTO v_count
    FROM Prerequisite p
    WHERE p.Subj_ID = (
        SELECT cs.Subj_ID
        FROM Class_Schedule cs
        WHERE cs.Sched_ID = :NEW.Sched_ID
    )
    AND NOT EXISTS (
        SELECT 1 
        FROM Enrolment e
        JOIN Results r ON e.Enrol_ID = r.Enrol_ID
        WHERE e.Student_ID = :NEW.Student_ID
            AND r.Grade <> 'F'
            AND e.Sched_ID IN (
                SELECT cs2.Sched_ID
                FROM Class_Schedule cs2
                WHERE cs2.Subj_ID = p.Prerequisite_ID 
            )
    );

    -- Prevent enrolment if any prerequisite is not met
    IF v_count > 0 THEN
        RAISE_APPLICATION_ERROR (-20101, 'Prerequisite subject(s) not completed. Enrolment is not allowed.');
    END IF;
END;
/

-- To show subjects that have prerequisite 
SELECT s.Subj_ID, s.Subj_name AS Subject, 
    p.Prerequisite_ID, ps.Subj_name AS Prerequisite_Subject
FROM Subject s, Prerequisite p, Subject ps
WHERE s.Subj_ID = p.Subj_ID
AND p.Prerequisite_ID = ps.Subj_ID;

-- In this scenario, Subject with ID = 203 requires Prerequisite Subject with ID = 202
-- Test case 1: Student has not completed prerequisite (should FAIL)
INSERT INTO Enrolment (Enrol_ID, Student_ID, Sched_ID, Enrol_date, Enrol_status)
VALUES (s_enrol_id.NEXTVAL, 1002, 22, SYSDATE, 'Enrolled');


-- Test case 2: Student completed prerequisite (should PASS)
-- The student has enrolled in and passed the prerequisite subject previously
INSERT INTO Enrolment (Enrol_ID, Student_ID, Sched_ID, Enrol_date, Enrol_status)
VALUES (s_enrol_id.NEXTVAL, 1002, 21, SYSDATE, 'Completed');

INSERT INTO Results (Result_ID, Enrol_ID, CW_mark, Final_assessment, Grade)
VALUES (s_result_id.NEXTVAL, 43, 30, 38, 'B+');

-- The student wants to enrol in the subject with prerequisite
INSERT INTO Enrolment (Enrol_ID, Student_ID, Sched_ID, Enrol_date, Enrol_status)
VALUES (s_enrol_id.NEXTVAL, 1002, 22, SYSDATE, 'Enrolled');

-- To show the results of successful subject enrolment for Test case 2
SELECT e.Student_ID, s.Subj_ID, s.Subj_name AS Subject, p.Prerequisite_ID,
    ps.Subj_name AS Prerequisite_Subject
FROM Enrolment e, Prerequisite p, Subject s, Class_Schedule cs, Subject ps
WHERE e.Sched_ID = cs.Sched_ID
AND cs.Subj_ID = s.Subj_ID
AND s.Subj_ID = p.Subj_ID
AND p.Prerequisite_ID = ps.Subj_ID


-- Test case 3: Student enrols in subject with no prerequisite (should PASS)
INSERT INTO Enrolment (Enrol_ID, Student_ID, Sched_ID, Enrol_date, Enrol_status)
VALUES (s_enrol_id.NEXTVAL, 1005, 23, SYSDATE, 'Enrolled');



-- TRIGGER 2: To prevent enrolment if credit hour overload
-- For this scenario, the assumed maximum credit hour per semester is 20
CREATE OR REPLACE TRIGGER trg_chk_crdit_hr
BEFORE INSERT ON Enrolment
FOR EACH ROW
DECLARE 
    v_current_credit NUMBER := 0;
    v_new_subj_credit NUMBER;
    v_max_credit CONSTANT NUMBER := 20;
BEGIN
    -- Get credit hours of the subject being enrolled
    SELECT s.Credit_hour INTO v_new_subj_credit
    FROM Subject s
    JOIN Class_Schedule cs ON s.Subj_ID = cs.Subj_ID
    WHERE cs.Sched_ID = :NEW.Sched_ID;

    -- Calculate current enrolled credit hours for the same semester
    SELECT NVL(SUM(s.Credit_hour), 0) INTO v_current_credit
    FROM Enrolment e
    JOIN Class_Schedule cs ON e.Sched_ID = cs.Sched_ID 
    JOIN Subject s ON cs.Subj_ID = s.Subj_ID
    WHERE e.Student_ID = :NEW.Student_ID
        AND e.Enrol_status = 'Enrolled'
        AND cs.Semester = (
            SELECT Semester
            FROM Class_Schedule
            WHERE Sched_ID = :NEW.Sched_ID
        )
        AND cs.Academic_year = (
            SELECT Academic_year
            FROM Class_Schedule
            WHERE Sched_ID = :NEW.Sched_ID
        );

    -- Check credit hour limit
    -- If total credit hours exceed maximum credit hours then raise error
    IF (v_current_credit + v_new_subj_credit) > v_max_credit THEN
        RAISE_APPLICATION_ERROR (
            -20102, 'Credit hour limit exceeded. Enrolment is not allowed.'
        );
    END IF;
END;
/

-- Insert new subject records for Academic_year 2025/2026 Semester 1 to test scenario
INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (206, 'CS202', 'System Analysis and Design', 4, 1);

-- Insert a new record for the new subject added above
INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year, Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 206, 101, '2025/2026', 1, 'Lecture3', 'Monday', TO_DATE('12:00','HH24:MI'), TO_DATE('14:00','HH24:MI'), 'Lecture Hall 3');

-- Current credit hour of Student (ID = 1005) is 4, so new enrolment should be PASS
INSERT INTO Enrolment (Enrol_ID, Student_ID, Sched_ID, Enrol_date, Enrol_status)
VALUES (s_enrol_id.NEXTVAL, 1001, 24, TO_DATE('2025-12-02','YYYY-MM-DD'), 'Enrolled');


-- Test case 2: Exceed credit hour limit (should FAIL)
-- Insert new subject records for Academic_year 2025/2026 Semester 1 to test scenario
INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (207, 'CS203', 'Networking Principles', 4, 1);

INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (208, 'CS204', 'Communication Skills', 4, 1);

INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (209, 'CS205', 'Object-Oriented Programming', 5, 1);

-- Insert new records in Class_Schedule for the new subject added above
INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year, Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 207, 101, '2025/2026', 1, 'Tutorial3', 'Tuesday', TO_DATE('16:00','HH24:MI'), TO_DATE('18:00','HH24:MI'), 'UE-5-1');

INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year, Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 208, 101, '2025/2026', 1, 'Lecture1', 'Friday', TO_DATE('09:00','HH24:MI'), TO_DATE('11:00','HH24:MI'), 'Lecture Hall 1');

INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year, Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 209, 101, '2025/2026', 1, 'Practical2', 'Wednesday', TO_DATE('15:00','HH24:MI'), TO_DATE('17:00','HH24:MI'), 'Lab 6');

-- Insert new records in Enrolment for Student (ID = 1001) for test case 2
-- Previous enrolled subjects for this semester already have 8 credit hours
-- Adding this enrolment results in total credit hours = 12
INSERT INTO Enrolment (Enrol_ID, Student_ID, Sched_ID, Enrol_date, Enrol_status)
VALUES (s_enrol_id.NEXTVAL, 1001, 25, TO_DATE('2025-12-02','YYYY-MM-DD'), 'Enrolled');

-- Adding this enrolment results in total credit hours = 16
INSERT INTO Enrolment (Enrol_ID, Student_ID, Sched_ID, Enrol_date, Enrol_status)
VALUES (s_enrol_id.NEXTVAL, 1001, 44, TO_DATE('2025-12-02','YYYY-MM-DD'), 'Enrolled');

-- Adding this enrolment results in total credit hours = 21 (exceed limit - should FAIL)
INSERT INTO Enrolment (Enrol_ID, Student_ID, Sched_ID, Enrol_date, Enrol_status)
VALUES (s_enrol_id.NEXTVAL, 1001, 45, TO_DATE('2025-12-02','YYYY-MM-DD'), 'Enrolled');



-- TRIGGER 3: To prevent lecturer scheduling conflict
CREATE OR REPLACE TRIGGER trg_chk_lec_sched
BEFORE INSERT OR UPDATE ON Class_Schedule
FOR EACH ROW
DECLARE 
    v_conflict_count NUMBER;
BEGIN
    SELECT COUNT(*) INTO v_conflict_count
    FROM Class_Schedule cs
    WHERE cs.Lecturer_ID = :NEW.Lecturer_ID
    AND cs.Academic_year = :NEW.Academic_year
    AND cs.Semester = :NEW.Semester
    AND cs.Day = :NEW.Day
    AND (:NEW.Start_time < cs.End_time)
    AND (:NEW.End_time > cs.Start_time);

    IF v_conflict_count > 0 THEN
        RAISE_APPLICATION_ERROR (
            -20103, 'Scheduling conflict: Lecturer already has a class at this time.'
        );
    END IF;
END;
/

-- Test case 1: No conflict (should PASS)
-- using Lecturer (ID = 105) for this case
-- existing schedule is Tuesday (14:30 - 16:30)
INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (210, 'MA212', 'Business Research Methods', 4, 5);

INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year,
    Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 210, 105, '2025/2026', 2, 'Lecture1', 'Friday', 
    TO_DATE('08:00','HH24:MI'), TO_DATE('10:00','HH24:MI'), 'Online');


-- Test case 2: Overlapping time (should FAIL)
-- New class schedule is added for lecturer (ID = 105) above (Friday, 08:00-10:00)
-- this case attempts to insert a new record with a time conflict (Friday, 08:30-10:30)
INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (211, 'MA215', 'People and Organisations', 4, 5);

INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year,
    Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 211, 105, '2025/2026', 2, 'Lecture1', 'Friday', 
    TO_DATE('08:30','HH24:MI'), TO_DATE('10:30','HH24:MI'), 'Online');



-- TRIGGER 4: To automatically calculate total mark when new result is inserted or updated
-- then automatically assign the grade based on the total mark calculated
-- Total_mark = CW_mark + Final_assessment 
-- (Assuming this simple calculation is used in this scenario)
CREATE OR REPLACE TRIGGER trg_calc_total_mark
BEFORE INSERT OR UPDATE ON Results
FOR EACH ROW
BEGIN
    -- Calculate total mark automatically
    :NEW.Total_mark := NVL(:NEW.CW_mark, 0) + NVL(:NEW.Final_assessment, 0);

    -- Assign grade based on the total mark calculated
    IF :NEW.Total_mark >= 80 THEN :NEW.Grade := 'A+';
    ELSIF :NEW.Total_mark >= 75 THEN :NEW.Grade := 'A';
    ELSIF :NEW.Total_mark >= 70 THEN :NEW.Grade := 'A-';
    ELSIF :NEW.Total_mark >= 65 THEN :NEW.Grade := 'B+';
    ELSIF :NEW.Total_mark >= 60 THEN :NEW.Grade := 'B';
    ELSIF :NEW.Total_mark >= 55 THEN :NEW.Grade := 'B-';
    ELSIF :NEW.Total_mark >= 50 THEN :NEW.Grade := 'C';
    ELSIF :NEW.Total_mark >= 45 THEN :NEW.Grade := 'C-';
    ELSIF :NEW.Total_mark >= 40 THEN :NEW.Grade := 'D';
    ELSE :NEW.Grade := 'F';
    END IF;
END;
/

-- Test case 1: Insert result (should calculate total mark and assign grade automatically)
INSERT INTO Results (Result_ID, Enrol_ID, CW_mark, Final_assessment)
VALUES (s_result_id.NEXTVAL, 43, 35, 45);

-- Show the record inserted above in the Results table
SELECT * FROM Results WHERE Enrol_ID = 43;


-- Test case 2: Update result (should recalculate total mark and reassign grade if needed)
UPDATE Results
SET CW_mark = 40.5, Final_assessment = 35
WHERE Enrol_ID = 43;

-- Show the record updated above in the Results table
SELECT * FROM Results WHERE Enrol_ID = 43;


-- Test case 3: Low score (Fail)
INSERT INTO Results (Result_ID, Enrol_ID, CW_mark, Final_assessment)
VALUES (s_result_id.NEXTVAL, 29, 22, 15);

-- Show the record inserted above in the Results table
SELECT * FROM Results WHERE Enrol_ID = 29;


-- TRIGGER 5: To prevent attendance entry before enrolment date
CREATE OR REPLACE TRIGGER trg_chk_attend_date
BEFORE INSERT OR UPDATE ON Attendance
FOR EACH ROW
DECLARE
    v_enrol_date DATE;
BEGIN
    -- Get enrolment date of the subject
    SELECT Enrol_date INTO v_enrol_date
    FROM Enrolment
    WHERE Enrol_ID = :NEW.Enrol_ID;

    -- Check attendance date
    IF :NEW.Attend_date < v_enrol_date THEN
        RAISE_APPLICATION_ERROR (
            -20104, 'Attendance date cannot be earlier than enrolment date.'
        );
    END IF;
END;
/

-- Test case 1: Valid attendance date (should PASS)
-- To show the enrolment date for the record with Enrol_ID = 29
SELECT * FROM Enrolment WHERE Enrol_ID = 29;

-- Enrolment date = 12/2/2025, this insertion attendance record should PASS
INSERT INTO Attendance (Attend_ID, Enrol_ID, Attend_date, Attend_status)
VALUES (s_attend_id.NEXTVAL, 29, TO_DATE('2025-12-24','YYYY-MM-DD'), 'Present');


-- Test case 2: Attendance before enrolment (should FAIL)
-- using the same Enrol_ID as above, Enrol_date = 12/2/2025
INSERT INTO Attendance (Attend_ID, Enrol_ID, Attend_date, Attend_status)
VALUES (s_attend_id.NEXTVAL, 29, TO_DATE('2025-11-24','YYYY-MM-DD'), 'Late');



-- TRIGGER 6: To prevent venue conflicts 
-- Cannot assign a venue to more than one class at the same time
CREATE OR REPLACE TRIGGER trg_chk_venue_conflict
BEFORE INSERT OR UPDATE ON Class_Schedule
FOR EACH ROW
DECLARE
    v_conflict_count NUMBER;
BEGIN
    SELECT COUNT(*) INTO v_conflict_count
    FROM Class_Schedule cs
    WHERE cs.Venue = :NEW.Venue
    AND cs.Academic_year = :NEW.Academic_year
    AND cs.Semester = :NEW.Semester
    AND cs.Day = :NEW.Day
    AND (:NEW.Start_time < cs.End_time)
    AND (:NEW.End_time > cs.Start_time)
    AND cs.Sched_ID <> NVL(:NEW.Sched_ID, -1); -- prevent false conflict during update

    IF v_conflict_count > 0 THEN
        RAISE_APPLICATION_ERROR (
            -20105, 
            'Venue conflict: The venue has been allocated for use by another class at this time.'
        );
    END IF;
END;
/

-- Test case 1: No conflict (should PASS)
INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (212, 'AI122', 'Statistics for Data Analytics', 4, 2);

INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year,
    Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 212, 102, '2025/2026', 3, 'Lecture1', 'Monday', 
    TO_DATE('08:00','HH24:MI'), TO_DATE('10:00','HH24:MI'), 'Lecture Hall 9');


-- Test case 2: Venue conflict - 2 classes use the same venue (should FAIL)
INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (213, 'AI315', 'Computer Vision', 4, 2);

INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year,
    Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 213, 102, '2025/2026', 3, 'Lecture1', 'Monday', 
    TO_DATE('08:00','HH24:MI'), TO_DATE('10:00','HH24:MI'), 'Lecture Hall 9');



-- TRIGGER 7: To prevent lecturer workload overload
-- Assuming the maximum number of classes per semester is 4
CREATE OR REPLACE TRIGGER trg_chk_lec_class
BEFORE INSERT OR UPDATE ON Class_Schedule
FOR EACH ROW
DECLARE
    v_class_count NUMBER;
    v_max_class CONSTANT NUMBER :=4;
BEGIN
    -- Count existing classes for the lecturer in the same semester and year
    SELECT COUNT(*) INTO v_class_count
    FROM Class_Schedule 
    WHERE Lecturer_ID = :NEW.Lecturer_ID
    AND Academic_year = :NEW.Academic_year
    AND Semester = :NEW.Semester;

    -- Check workload limit
    -- Prevent new class assignment if already reaching the maximum allowed
    IF v_class_count >= v_max_class THEN
        RAISE_APPLICATION_ERROR (
            -20106, 'Lecturer workload limit exceeded for this semester.'
        );
    END IF;
END;
/

-- To show existing classes assigned to each lecturer for 2025/2026 Semester 3
SELECT l.Lecturer_ID, COUNT(l.Lecturer_id) AS Number_of_Classes
FROM Class_Schedule cs
JOIN Lecturer l on cs.Lecturer_ID = l.Lecturer_ID
WHERE cs.Academic_year = '2025/2026'
AND cs.Semester = 3
GROUP BY l.Lecturer_ID;


-- Test case 1: Within workload limit (should PASS)
-- using Lecturer_ID = 103 (currently assigned with 1 class)
INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (214, 'NS280', 'Emergency and Critical Care', 4, 4);

INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year,
    Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 214, 103, '2025/2026', 3, 'Lecture1', 'Tuesday', 
    TO_DATE('11:00','HH24:MI'), TO_DATE('13:00','HH24:MI'), 'Lecture Hall 5');


-- Test 2: Exceed workload limit (should FAIL)
-- Lecturer_ID = 103 has been assigned 2 classes
-- To test this scenario, need to add another 2 classes to the lecturer
INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (215, 'NS281', 'Psychology and Sociology', 4, 4);

INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year,
    Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 215, 103, '2025/2026', 3, 'Tutorial4', 'Thursday', 
    TO_DATE('13:00','HH24:MI'), TO_DATE('15:00','HH24:MI'), 'UW-6-2');

INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (216, 'NS286', 'Communicable Disease Nursing', 4, 4);

INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year,
    Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 216, 103, '2025/2026', 3, 'Tutorial2', 'Monday', 
    TO_DATE('13:00','HH24:MI'), TO_DATE('15:00','HH24:MI'), 'UW-4-1');

-- Now, the lecturer (ID = 103) already has 4 classes assigned
-- Attempt to add another class schedule for the lecturer (should FAIL)
SELECT l.Lecturer_ID, COUNT(l.Lecturer_id) AS Number_of_Classes
FROM Class_Schedule cs
JOIN Lecturer l on cs.Lecturer_ID = l.Lecturer_ID
WHERE cs.Academic_year = '2025/2026'
AND cs.Semester = 3
AND cs.Lecturer_ID = 103
GROUP BY l.Lecturer_ID;


INSERT INTO Subject (Subj_ID, Subj_code, Subj_name, Credit_hour, Dept_ID)
VALUES (217, 'NS289', 'Laws and Ethics in Nursing', 4, 4);

INSERT INTO Class_Schedule (Sched_ID, Subj_ID, Lecturer_ID, Academic_year,
    Semester, Class_group, Day, Start_time, End_time, Venue)
VALUES (s_sched_id.NEXTVAL, 217, 103, '2025/2026', 3, 'Tutorial2', 'Wednesday', 
    TO_DATE('08:00','HH24:MI'), TO_DATE('10:00','HH24:MI'), 'UW-4-8');
