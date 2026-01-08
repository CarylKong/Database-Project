-- ACCESS CONTROL: AUTHENTICATION AND AUTHORIZATION
-- Authentication (who can access the database)
-- In this case, we focus on 3 roles: Lecturer, Finance Staff, Registrar

Create users and grant create session privilege to the users
--Lecturer user
CREATE USER Lecturer_user
IDENTIFIED BY lectpwd;
GRANT CREATE SESSION TO Lecturer_user;

--Finance staff user
CREATE USER Finance_user
IDENTIFIED BY finpwd;
GRANT CREATE SESSION TO Finance_user;

--Registrar (Academic Staff) user
CREATE USER Registrar_user
IDENTIFIED BY regpwd;
GRANT CREATE SESSION TO Registrar_user;



-- Authorization (what can the users do)
-- Instead of granting privileges directly to users, roles are used for efficient management. 

-- Create roles 
CREATE ROLE Lecturer;
CREATE ROLE Finance_staff;
CREATE ROLE Registrar;

-- Grant table privileges to roles
GRANT SELECT ON Class_Schedule TO Lecturer;
GRANT INSERT, UPDATE ON Attendance TO Lecturer;
GRANT INSERT, UPDATE ON Results TO Lecturer;

GRANT INSERT, UPDATE, SELECT ON Fee_Payment TO Finance_staff;

GRANT SELECT, INSERT, UPDATE ON Programme TO Registrar;
GRANT SELECT, INSERT, UPDATE ON Subject TO Registrar;
GRANT SELECT, INSERT, UPDATE ON Class_Schedule TO Registrar;
GRANT SELECT, INSERT, UPDATE ON Enrolment TO Registrar;



-- Create views to reduce data disclosure
-- Views ensure users only see what they are supposed to see

-- Create a student minimal view for basic details only
CREATE VIEW v_student_basic AS
SELECT s.Student_ID, s.Fname, s.Lname, s.Prog_ID, 
    p.Prog_name, s.Intake, s.Status
FROM Students s
JOIN Programme p ON s.Prog_ID = p.Prog_ID;

-- Grant select privilege on the view to all three roles 
GRANT SELECT ON v_student_basic TO Lecturer, Finance_staff, Registrar;

-- Create a public synonym for the view, accessible to all three roles
CREATE PUBLIC SYNONYM v_student_basic FOR SYSTEM.v_student_basic;


-- Create lecturer view – student results 
CREATE VIEW v_lecturer_results AS
SELECT s.Student_ID, s.Fname, s.Lname,
    sub.Subj_name, r.Total_mark, r.Grade
FROM Students s
JOIN Enrolment e ON s.Student_ID = e.Student_ID
JOIN Results r ON e.Enrol_ID = r.Enrol_ID
JOIN Class_Schedule cs ON e.Sched_ID = cs.Sched_ID
JOIN Subject sub ON cs.Subj_ID = sub.Subj_ID;

-- Grant select privilege on the view to lecturer role
GRANT SELECT ON v_lecturer_results TO Lecturer;

-- Create synonym for the view 
CREATE SYNONYM Lecturer_user.v_lecturer_results
FOR SYSTEM.v_lecturer_results;


-- Create finance view – student payment summary
CREATE VIEW v_finance_payments AS
SELECT s.Student_ID, s.Fname, s.Lname, f.Payment_date, 
    f.Amount_paid, f.Payment_method, f.Payment_status
FROM Students s
JOIN Fee_Payment f ON s.Student_ID = f.Student_ID;

-- Grant select privilege on the view to finance staff role
GRANT SELECT ON v_finance_payments TO Finance_staff;

-- Create synonym for the view 
CREATE SYNONYM Finance_user.v_finance_payments
FOR SYSTEM.v_finance_payments;


-- Create registrar view – enrolment overview
CREATE VIEW v_registrar_enrolment AS
SELECT s.Student_ID, s.Fname, s.Lname, p.Prog_name,
    cs.Academic_year, cs.Semester, sub.Subj_name, e.Enrol_status
FROM Students s
JOIN Programme p ON s.Prog_ID = p.Prog_ID
JOIN Enrolment e ON s.Student_ID = e.Student_ID
JOIN Class_Schedule cs ON e.Sched_ID = cs.Sched_ID
JOIN Subject sub ON cs.Subj_ID = sub.Subj_ID;

-- Grant select privilege on the view to registrar role
GRANT SELECT ON v_registrar_enrolment TO Registrar;

-- Create synonym for the view 
CREATE SYNONYM Registrar_user.v_registrar_enrolment
FOR SYSTEM.v_registrar_enrolment;


-- Assign roles to the respective users
GRANT Lecturer TO Lecturer_user;
GRANT Finance_staff TO Finance_user;
GRANT Registrar TO Registrar_user;


-- TESTING FOR ACCESS CONTROL
-- Login as Lecturer
CONNECT Lecturer_user/lectpwd;

-- Attempt to view records in the granted views (Allowed)
SELECT * FROM v_student_basic;
SELECT * FROM v_lecturer_results;

-- Attempt to view records in the Fee_Payment table (Denied)
SELECT * FROM Fee_Payment; 


-- Login as Finance_staff
CONNECT Finance_user/finpwd;

-- Attempt to view records in the granted views (Allowed)
SELECT * FROM v_student_basic; 
SELECT * FROM v_finance_payments;

-- Attempt to view records in the Results table and v_lecturer_results view (Denied)
SELECT * FROM Results; 
SELECT * FROM v_lecturer_results;


-- Login as Registrar
CONNECT Registrar_user/regpwd;

-- Attempt to view records in the granted views (Allowed)
SELECT * FROM v_student_basic;
SELECT * FROM v_registrar_enrolment; 

-- Attempt to view records in the Lecturer table (Denied)
SELECT * FROM Lecturer; 

--Attempt to insert a new record in the Fee_Payment table (Denied)
INSERT INTO Fee_Payment (Payment_ID, Student_ID, Payment_date, Amount_paid, Payment_method, Payment_status)
VALUES (100, 1001, TO_DATE('2025-10-12','YYYY-MM-DD'), 1000, 'Cash', 'Paid');