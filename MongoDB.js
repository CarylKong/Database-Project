// Create tables with integrity constraints 
// Create database 
use university_system1


// Faculty Collection
db.createCollection("faculty", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["faculty_id", "faculty_name"],
      properties: {
        faculty_id: { bsonType: "int" },
        faculty_name: { bsonType: "string" },
        faculty_head: { bsonType: "int" }
      }
    }
  }
})

// Department Collection
db.createCollection("department", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["dept_id", "dept_name", "faculty_id"],
      properties: {
        dept_id: { bsonType: "int" },
        dept_name: { bsonType: "string" },
        faculty_id: { bsonType: "int" }
      }
    }
  }
})


// Programme Collection
db.createCollection("programme", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["prog_id", "prog_name", "dept_id", "study_level", "duration", "total_credit"],
      properties: {
        prog_id: { bsonType: "int" },
        prog_name: { bsonType: "string" },
        dept_id: { bsonType: "int" },
        study_level: {
          enum: ["Diploma", "Bachelor", "Master", "PhD"]
        },
        duration: { bsonType: "int", minimum: 1 },
        total_credit: { bsonType: "int", minimum: 1 }
      }
    }
  }
})


// Student Collection
db.createCollection("student", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["student_id", "fname", "lname", "email", "dob", "admission_date", "intake", "prog_id"],
      properties: {
        student_is: { bsonType: "int" },
        fname: { bsonType: "string" },
        lname: { bsonType: "string" },
        email: { bsonType: "string" },
        phone: { bsonType: "string" },
        gender: {
          enum: ["M", "F", "U"]
        },
        dob: { bsonType: "date" },
        admission_date: { bsonType: "date" },
        intake: { bsonType: "string" },
        prog_id: { bsonType: "int" },
        status: {
          enum: ["Active", "Graduated", "Suspended", "Withdrawn"]
        }
      }
    }
  }
})


// Lecturer Collection 
db.createCollection("lecturer", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["lecturer_id", "fname", "lname", "email", "hire_date", "dept_id", "qualification"],
      properties: {
        lecturer_id: { bsonType: "int" },
        fname: { bsonType: "string" },
        lname: { bsonType: "string" },
        email: { bsonType: "string" },
        hire_date: { bsonType: "date" },
        dept_id: { bsonType: "int" },
        qualification: { bsonType: "string" },
        academic_rank: { bsonType: "string" },
        employment_status: {
          enum: ["Full-Time", "Part-Time", "Contract"]
        }
      }
    }
  }
})


// Subject Collection
db.createCollection("subject", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["subj_id", "subj_code", "subj_name", "credit_hour", "dept_id"],
      properties: {
        subj_id: { bsonType: "int" },
        subj_code: { bsonType: "string" },
        subj_name: { bsonType: "string" },
        credit_hour: { bsonType: "int", minimum: 1, maximum: 6 },
        dept_id: { bsonType: "int" }
      }
    }
  }
})


// Prerequisite Collection 
db.createCollection("prerequisite", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["subj_id", "prerequisite_id"],
      properties: {
        subj_id: { bsonType: "int" },
        prerequisite_id: { bsonType: "int" }
      }
    }
  }
})


// Class Schedule Collection 
db.createCollection("class_schedule", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["sched_id", "subj_id", "academic_year", "semester", "class_group", "day", "start_time", "end_time"],
      properties: {
        sched_id: { bsonType: "int" },
        subj_id: { bsonType: "int" },
        lecturer_id: { bsonType: "int" },
        academic_year: { bsonType: "string" },
        semester: { bsonType: "int" },
        class_group: { bsonType: "string" },
        day: {
          enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
        },
        start_time: { bsonType: "date" },
        end_time: { bsonType: "date" },
        venue: { bsonType: "string" }
      }
    }
  }
})


// Enrolment Collection 
db.createCollection("enrolment", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["enrol_id", "student_id", "sched_id", "enrol_date", "enrol_status"],
      properties: {
        enrol_id: { bsonType: "int" },
        student_id: { bsonType: "int" },
        sched_id: { bsonType: "int" },
        enrol_date: { bsonType: "date" },
        enrol_status: {
          enum: ["Enrolled", "Dropped", "Completed"]
        }
      }
    }
  }
})


// Attendance Collection 
db.createCollection("attendance", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["attend_id", "enrol_id", "attend_date", "attend_status"],
      properties: {
        attend_id: { bsonType: "int" },
        enrol_id: { bsonType: "int" },
        attend_date: { bsonType: "date" },
        attend_status: {
          enum: ["Present", "Late", "Absent", "Excused"]
        }
      }
    }
  }
})


// Results Collection 
db.createCollection("results", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["result_id", "enrol_id"],
      properties: {
        result_id: { bsonType: "int" },
        enrol_id: { bsonType: "int" },
        cw_mark: { bsonType: ["double", "int"], minimum: 0, maximum: 100 },
        final_assessment: { bsonType: ["double", "int"], minimum: 0, maximum: 100 },
        total_mark: { bsonType: ["double", "int"], minimum: 0, maximum: 100 },
        grade: {
          enum: ["A+", "A", "A-", "B+", "B", "B-", "C", "C-", "D", "F"]
        }
      }
    }
  }
});


// Fee Payment Collection 
db.createCollection("fee_payment", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["payment_id", "student_id", "payment_date", "amount_paid", "payment_method"],
      properties: {
        payment_id: { bsonType: "int" },
        student_id: { bsonType: "int" },
        payment_date: { bsonType: "date" },
        amount_paid: { bsonType: "int", minimum: 1 },
        payment_method: {
          enum: ["Cash", "Bank Transfer", "Credit Card", "Debit Card", "Online Payment"]
        },
        payment_status: {
          enum: ["Paid", "Pending", "Failed"]
        }
      }
    }
  }
})



// Create Sequences 
// Create a counters collection and initialize sequences 
db.counters.insertMany([
  { _id: "enrol_id", sequence_value: 0 },
  { _id: "attend_id", sequence_value: 0 },
  { _id: "result_id", sequence_value: 0 },
  { _id: "payment_id", sequence_value: 0 },
  { _id: "sched_id", sequence_value: 0 }
])


// Create a function to get the next sequence value
function getNextSequence(sequenceName) {
  var sequenceDocument = db.counters.findOneAndUpdate(
    { _id: sequenceName },
    { $inc: { sequence_value: 1 } },
    { returnDocument: "after", upsert: true } // creates the counter if it doesn't exist
  );

  if (!sequenceDocument.value) {
    throw new Error(`Counter for ${sequenceName} not found!`);
  }

  return sequenceDocument.value.sequence_value;
}



// Insert values into all tables 
// Insert values into Faculty collection
db.faculty.insertMany([
  { faculty_id: 1, faculty_name: "Faculty of Engineering and Technology", faculty_head: 101 },
  { faculty_id: 2, faculty_name: "Faculty of Medical and Life Sciences", faculty_head: 102 },
  { faculty_id: 3, faculty_name: "Faculty of Business", faculty_head: 103 }
]);


// Insert values into Department collection
db.department.insertMany([
  { dept_id: 1, dept_name: "Smart Computing and Cyber Resilience", faculty_id: 1 },
  { dept_id: 2, dept_name: "Data Science and Artificial Intelligence", faculty_id: 1 },
  { dept_id: 3, dept_name: "Medical Education", faculty_id: 2 },
  { dept_id: 4, dept_name: "Nursing", faculty_id: 2 },
  { dept_id: 5, dept_name: "Accounting and Finance", faculty_id: 3 }
]);


// Insert values into Programme collection
db.programme.insertMany([
  { prog_id: 1, prog_name: "BSc Computer Science", dept_id: 1, study_level: "Bachelor", duration: 3, total_credit: 120 },
  { prog_id: 2, prog_name: "BSc Artificial Intelligence", dept_id: 2, study_level: "Bachelor", duration: 3, total_credit: 120 },
  { prog_id: 3, prog_name: "Doctor of Philosophy in Medical Science", dept_id: 3, study_level: "PhD", duration: 3, total_credit: 70 },
  { prog_id: 4, prog_name: "Diploma in Nursing", dept_id: 4, study_level: "Diploma", duration: 3, total_credit: 120 },
  { prog_id: 5, prog_name: "Master of Business Administration", dept_id: 5, study_level: "Master", duration: 2, total_credit: 40 }
]);


// Insert values into Student collection
db.student.insertMany([
  {
    student_id: 1001,
    fname: "Emily",
    lname: "Smith",
    email: "emily@email.com",
    phone: "011-1230042",
    gender: "F",
    dob: new Date("2005-03-15"),
    admission_date: new Date("2023-08-01"),
    intake: "Sept 2023",
    prog_id: 1,
    status: "Active"
  },
  {
    student_id: 1002,
    fname: "Henry",
    lname: "Wilson",
    email: "henry@email.com",
    phone: "019-2009841",
    gender: "M",
    dob: new Date("2001-07-20"),
    admission_date: new Date("2022-02-03"),
    intake: "Apr 2022",
    prog_id: 2,
    status: "Graduated"
  },
  {
    student_id: 1003,
    fname: "Charlie",
    lname: "Lee",
    email: "charlie@email.com",
    phone: "015-9384135",
    gender: "M",
    dob: new Date("2000-01-10"),
    admission_date: new Date("2024-05-16"),
    intake: "Sept 2024",
    prog_id: 3,
    status: "Active"
  },
  {
    student_id: 1004,
    fname: "Rachel",
    lname: "Brown",
    email: "rachel@email.com",
    phone: "018-3885022",
    gender: "F",
    dob: new Date("2003-05-05"),
    admission_date: new Date("2025-03-01"),
    intake: "Apr 2025",
    prog_id: 4,
    status: "Active"
  },
  {
    student_id: 1005,
    fname: "Leo",
    lname: "Wang",
    email: "leo@email.com",
    phone: "012-0999314",
    gender: "M",
    dob: new Date("2002-11-11"),
    admission_date: new Date("2023-12-03"),
    intake: "Jan 2025",
    prog_id: 5,
    status: "Active"
  }
]);


// Insert values into Lecturer collection
db.lecturer.insertMany([
  {
    lecturer_id: 101,
    fname: "Anderson",
    lname: "Green",
    email: "anderson@email.com",
    hire_date: new Date("2015-08-17"),
    dept_id: 1,
    qualification: "PhD",
    academic_rank: "Professor",
    employment_status: "Full-Time"
  },
  {
    lecturer_id: 102,
    fname: "Cassandra",
    lname: "Jones",
    email: "cassandra@email.com",
    hire_date: new Date("2016-02-08"),
    dept_id: 2,
    qualification: "PhD",
    academic_rank: "Associate Professor",
    employment_status: "Part-Time"
  },
  {
    lecturer_id: 103,
    fname: "Ethan",
    lname: "Johnson",
    email: "ethan@email.com",
    hire_date: new Date("2018-01-12"),
    dept_id: 3,
    qualification: "PhD",
    academic_rank: "Lecturer",
    employment_status: "Full-Time"
  },
  {
    lecturer_id: 104,
    fname: "Felicia",
    lname: "Tang",
    email: "felicia@email.com",
    hire_date: new Date("2019-02-25"),
    dept_id: 4,
    qualification: "PhD",
    academic_rank: "Lecturer",
    employment_status: "Full-Time"
  },
  {
    lecturer_id: 105,
    fname: "Oliver",
    lname: "Lim",
    email: "oliver@email.com",
    hire_date: new Date("2017-05-09"),
    dept_id: 5,
    qualification: "MBA",
    academic_rank: "Senior Lecturer",
    employment_status: "Full-Time"
  }
]);


// Insert values into Subject collection
db.subject.insertMany([
  { subj_id: 201, subj_code: "CS101", subj_name: "Programming Principles", credit_hour: 4, dept_id: 1 },
  { subj_id: 202, subj_code: "AI102", subj_name: "Machine Learning Operations", credit_hour: 4, dept_id: 2 },
  { subj_id: 203, subj_code: "AI205", subj_name: "Deep Learning", credit_hour: 4, dept_id: 2 },
  { subj_id: 204, subj_code: "NS303", subj_name: "Pharmacology", credit_hour: 3, dept_id: 3 },
  { subj_id: 205, subj_code: "MBA103", subj_name: "Strategic Management and Analysis", credit_hour: 3, dept_id: 5 }
]);


// Insert values into Prerequisite collection
db.prerequisite.insertOne({
  subj_id: 203,
  prerequisite_id: 202
});


// Insert values into Class_Schedule collection
db.class_schedule.insertMany([
  {
    sched_id: getNextSequence("sched_id"),
    subj_id: 201,
    lecturer_id: 101,
    academic_year: "2025/2026",
    semester: 1,
    class_group: "Lecture1",
    day: "Monday",
    start_time: new Date("1970-01-01T08:00:00Z"),
    end_time: new Date("1970-01-01T10:00:00Z"),
    venue: "Lecture Hall 1"
  },
  {
    sched_id: getNextSequence("sched_id"),
    subj_id: 202,
    lecturer_id: 101,
    academic_year: "2025/2026",
    semester: 2,
    class_group: "Practical2",
    day: "Wednesday",
    start_time: new Date("1970-01-01T09:30:00Z"),
    end_time: new Date("1970-01-01T11:30:00Z"),
    venue: "Computing Lab 5"
  },
  {
    sched_id: getNextSequence("sched_id"),
    subj_id: 203,
    lecturer_id: 102,
    academic_year: "2025/2026",
    semester: 1,
    class_group: "Tutorial3",
    day: "Thursday",
    start_time: new Date("1970-01-01T10:00:00Z"),
    end_time: new Date("1970-01-01T12:00:00Z"),
    venue: "UW-8-9"
  },
  {
    sched_id: getNextSequence("sched_id"),
    subj_id: 204,
    lecturer_id: 103,
    academic_year: "2025/2026",
    semester: 3,
    class_group: "Lecture2",
    day: "Friday",
    start_time: new Date("1970-01-01T12:00:00Z"),
    end_time: new Date("1970-01-01T14:00:00Z"),
    venue: "Lecture Theatre 2"
  },
  {
    sched_id: getNextSequence("sched_id"),
    subj_id: 205,
    lecturer_id: 105,
    academic_year: "2025/2026",
    semester: 2,
    class_group: "Tutorial2",
    day: "Tuesday",
    start_time: new Date("1970-01-01T14:30:00Z"),
    end_time: new Date("1970-01-01T16:30:00Z"),
    venue: "UE-3-6"
  }
]);


// Insert values into Enrolment collection
db.enrolment.insertMany([
  {
    enrol_id: getNextSequence("enrol_id"),
    student_id: 1001,
    sched_id: 1,
    enrol_date: new Date("2025-08-28"),
    enrol_status: "Enrolled"
  },
  {
    enrol_id: getNextSequence("enrol_id"),
    student_id: 1001,
    sched_id: 2,
    enrol_date: new Date("2025-03-02"),
    enrol_status: "Completed"
  },
  {
    enrol_id: getNextSequence("enrol_id"),
    student_id: 1003,
    sched_id: 1,
    enrol_date: new Date("2025-08-30"),
    enrol_status: "Enrolled"
  },
  {
    enrol_id: getNextSequence("enrol_id"),
    student_id: 1004,
    sched_id: 2,
    enrol_date: new Date("2025-08-27"),
    enrol_status: "Enrolled"
  },
  {
    enrol_id: getNextSequence("enrol_id"),
    student_id: 1002,
    sched_id: 1,
    enrol_date: new Date("2025-09-01"),
    enrol_status: "Enrolled"
  }
]);


// Insert values into Attendance collection
db.attendance.insertMany([
  {
    attend_id: getNextSequence("attend_id"),
    enrol_id: 1,
    attend_date: new Date("2025-11-26"),
    attend_status: "Present"
  },
  {
    attend_id: getNextSequence("attend_id"),
    enrol_id: 2,
    attend_date: new Date("2025-11-29"),
    attend_status: "Late"
  },
  {
    attend_id: getNextSequence("attend_id"),
    enrol_id: 3,
    attend_date: new Date("2025-12-06"),
    attend_status: "Present"
  },
  {
    attend_id: getNextSequence("attend_id"),
    enrol_id: 1,
    attend_date: new Date("2025-12-11"),
    attend_status: "Excused"
  },
  {
    attend_id: getNextSequence("attend_id"),
    enrol_id: 2,
    attend_date: new Date("2025-12-23"),
    attend_status: "Absent"
  }
]);


// Insert values into Results collection
db.results.insertMany([
  {
    result_id: getNextSequence("result_id"),
    enrol_id: 1,
    cw_mark: 35,
    final_assessment: 43.5,
    total_mark: 78.5,
    grade: "A"
  },
  {
    result_id: getNextSequence("result_id"),
    enrol_id: 2,
    cw_mark: 40,
    final_assessment: 31,
    total_mark: 71,
    grade: "A-"
  },
  {
    result_id: getNextSequence("result_id"),
    enrol_id: 1,
    cw_mark: 37,
    final_assessment: 28,
    total_mark: 65,
    grade: "B+"
  },
  {
    result_id: getNextSequence("result_id"),
    enrol_id: 22,
    cw_mark: 24,
    final_assessment: 32,
    total_mark: 56,
    grade: "B-"
  },
  {
    result_id: getNextSequence("result_id"),
    enrol_id: 21,
    cw_mark: 45,
    final_assessment: 47,
    total_mark: 92,
    grade: "A+"
  }
]);


// Insert values into Fee_Payment collection
db.fee_payment.insertMany([
  {
    payment_id: getNextSequence("payment_id"),
    student_id: 1001,
    payment_date: new Date("2025-08-02"),
    amount_paid: 1000,
    payment_method: "Cash",
    payment_status: "Paid"
  },
  {
    payment_id: getNextSequence("payment_id"),
    student_id: 1002,
    payment_date: new Date("2025-07-18"),
    amount_paid: 11350,
    payment_method: "Credit Card",
    payment_status: "Paid"
  },
  {
    payment_id: getNextSequence("payment_id"),
    student_id: 1003,
    payment_date: new Date("2025-09-28"),
    amount_paid: 7600,
    payment_method: "Bank Transfer",
    payment_status: "Pending"
  },
  {
    payment_id: getNextSequence("payment_id"),
    student_id: 1004,
    payment_date: new Date("2024-12-09"),
    amount_paid: 1300,
    payment_method: "Online Payment",
    payment_status: "Paid"
  },
  {
    payment_id: getNextSequence("payment_id"),
    student_id: 1005,
    payment_date: new Date("2024-05-16"),
    amount_paid: 6250,
    payment_method: "Credit Card",
    payment_status: "Failed"
  }
]);


// Create triggers for integrity controls 
// Trigger 1: To prevent enrolment if prerequisite not completed
function trg_chk_prereq(new_enrolment) {
  console.log("TRIGGER 1: Checking prerequisites for enrolment");
  console.log("Student_id:", new_enrolment.student_id, "Sched_id:", new_enrolment.sched_id);
  
  const class_schedule = db.classschedule.findOne({sched_id: new_enrolment.sched_id});
  if (!class_schedule) {
    console.log("Warning: Class schedule not found");
    return {success: true};
  }
  
  const subject_id = class_schedule.subj_id;
  const prerequisites = db.prerequisite.find({subj_id: subject_id}).toArray();
  
  if (prerequisites.length === 0) {
    console.log("No prerequisites required");
    return {success: true};
  }
  
  let unmet_count = 0;
  for (const prereq of prerequisites) {
    const prerequisite_id = prereq.prerequisite_id;
    console.log("Checking prerequisite subject_id:", prerequisite_id);
    
    // Find all schedules for this prerequisite subject
    const prereq_schedules = db.classschedule.find({subj_id: prerequisite_id}).toArray();
    const prereq_schedule_ids = prereq_schedules.map(s => s.sched_id);
    
    if (prereq_schedule_ids.length === 0) {
      console.log("No schedules found for prerequisite:", prerequisite_id);
      unmet_count++;
      continue;
    }
    
    // Check if student COMPLETED any schedule of this prerequisite with non-F grade
    const completed_prereqs = db.enrolment.aggregate([
      {$match: {
        student_id: new_enrolment.student_id,
        sched_id: {$in: prereq_schedule_ids},
        enrolstatus: "Completed"
      }},
      {$lookup: {
        from: "results",
        localField: "enrol_id",
        foreignField: "enrol_id",
        as: "result"
      }},
      {$match: {
        $or: [
          {result: {$size: 0}}, // No result yet (allow)
          {"result.grade": {$ne: "F"}} // Has result and not F
        ]
      }}
    ]).toArray();
    
    if (completed_prereqs.length === 0) {
      unmet_count++;
      console.log("Prerequisite", prerequisite_id, "not completed by student");
    } else {
      console.log("Prerequisite", prerequisite_id, "✓ PASSED by student");
    }
  }
  
  if (unmet_count > 0) {
    const error_msg = "Prerequisite subjects not completed. Enrolment is not allowed.";
    console.log("BLOCKED:", unmet_count, "prerequisites not met");
    return {success: false, error: error_msg, error_code: -20101};
  }
  console.log("All prerequisites satisfied");
  return {success: true};
}


// Test case 1: Student has not completed prerequisite (should FAIL) 
// **COMPLETE CLEANUP FIRST**
print("=== TRIGGER 1 CLEANUP ===");
db.enrolment.deleteMany({student_id: 1002});
db.results.deleteMany({enrol_id: {$in: [10002, 10003]}});
db.classschedule.deleteMany({sched_id: {$in: [21, 22, 10001]}});

// Setup prerequisite relationship (203 requires 202)
db.prerequisite.deleteMany({});
db.prerequisite.insertOne({subj_id: 203, prerequisite_id: 202});

// Create subjects
db.subject.deleteMany({subj_id: {$in: [202, 203]}});
db.subject.insertMany([
  {subj_id: 202, subjcode: "AI102", subjname: "Machine Learning Operations", credithour: 4, dept_id: 2},
  {subj_id: 203, subjcode: "AI205", subjname: "Deep Learning", credithour: 4, dept_id: 2}
]);

// Create schedules
db.classschedule.insertMany([
  {sched_id: 21, subj_id: 202, lecturer_id: 101, academicyear: "2025/2026", semester: 1, classgroup: "Practical2", day: "Wednesday", starttime: new Date("2025-01-01T09:30:00"), endtime: new Date("2025-01-01T11:30:00"), venue: "Computing Lab 5"},
  {sched_id: 22, subj_id: 203, lecturer_id: 102, academicyear: "2025/2026", semester: 1, classgroup: "Tutorial3", day: "Thursday", starttime: new Date("2025-01-01T10:00:00"), endtime: new Date("2025-01-01T12:00:00"), venue: "UW-8-9"}
]);

// **TEST CASE 1: Student has NOT completed prerequisite → SHOULD FAIL**
console.log("======================================================================");
console.log("TRIGGER 1 - TEST CASE 1: Student has not completed prerequisite should FAIL");
console.log("======================================================================");
const test1_enrolment = {enrol_id: 10001, student_id: 1002, sched_id: 22, enroldate: new Date(), enrolstatus: "Enrolled"};
console.log("Test Data:");
console.log("- Student 1002 attempting to enrol in SchedID 22 (Deep Learning)");
console.log("- Deep Learning requires prerequisite: Machine Learning Operations (SubjID 202)");
console.log("- Student 1002 has NOT completed prerequisite");

const result1 = trg_chk_prereq(test1_enrolment);
if (!result1.success) {
  console.log("TEST PASSED: Correctly blocked with error:", result1.error);
  console.log("Error code", result1.error_code, "matches SQL -20101");
} else {
  console.log("TEST FAILED: Should have been blocked");
}


// Test case 2: Student completed prerequisite (should PASS)
console.log("\n" + "=".repeat(70));
console.log("TRIGGER 1 - TEST CASE 2: Student completed prerequisite (should PASS)");
console.log("=".repeat(70));

// First, ensure student has completed the prerequisite
db.enrolment.insertOne({
  Enrol_ID: 10002,
  Student_ID: 1002,
  Sched_ID: 21,  
  Enrol_date: new Date(),
  Enrol_status: "Completed"
});

db.results.insertOne({
  Result_ID: 10001,
  Enrol_ID: 10002,
  CW_mark: 43,
  Final_assessment: 30,
  Total_mark: 38,
  Grade: "B+"  
});

console.log("Setup: Student 1002 now has completed prerequisite with Grade A");

const test2Enrolment = {
  Enrol_ID: 10003,
  Student_ID: 1002,
  Sched_ID: 22,  
  Enrol_date: new Date(),
  Enrol_status: "Enrolled"
};

const result2 = trg_chk_prereq(test2Enrolment);

if (result2.success) {
  console.log("TEST PASSED: Enrolment allowed (prerequisite completed)");
  
  
  try {
    db.enrolment.insertOne(test2Enrolment);
    console.log("Insert successful");
  } catch (e) {
    console.log("Insert failed:", e.message);
  }
} else {
  console.log(`TEST FAILED: Should have been allowed. Error: ${result2.error}`);
}


//  Test case 3: Student enrols in subject with no prerequisite (should PASS)
console.log("\n" + "=".repeat(70));
console.log("TRIGGER 1 - TEST CASE 3: No prerequisite required (should PASS)");
console.log("=".repeat(70));

// Create a schedule for a subject with no prerequisites
db.class_schedule.insertOne({
  Sched_ID: 10001,
  Subj_ID: 201,  // Programming Principles (no prerequisite)
  Lecturer_ID: 101,
  Academic_year: "2025/2026",
  Semester: 1,
  Class_group: "TestGroup",
  Day: "Monday",
  Start_time: new Date("2025-01-01T08:00:00"),
  End_time: new Date("2025-01-01T10:00:00"),
  Venue: "Test Room"
});

const test3Enrolment = {
  Enrol_ID: 10004,
  Student_ID: 1005,  // Leo Wang
  Sched_ID: 10001,   // Programming Principles
  Enrol_date: new Date(),
  Enrol_status: "Enrolled"
};

console.log("Test Data:");
console.log("- Student 1005 enrolling in Sched_ID 10001");
console.log("- Subject: Programming Principles (no prerequisites)");

const result3 = trg_chk_prereq(test3Enrolment);

if (result3.success) {
  console.log("TEST PASSED: Enrolment allowed (no prerequisites required)");
} else {
  console.log(`TEST FAILED: ${result3.error}`);
}


// Trigger 2: To prevent enrolment if credit hour overload
function trg_chk_credit_hr(new_enrolment) {
  console.log("TRIGGER 2: Checking credit hour limit for Student", new_enrolment.student_id);
  
  const class_schedule = db.classschedule.findOne({sched_id: new_enrolment.sched_id});
  if (!class_schedule) {
    console.log("Warning: Class schedule not found");
    return {success: true};
  }
  
  const subject = db.subject.findOne({subj_id: class_schedule.subj_id});
  const new_credit_hour = subject && subject.credithour ? parseInt(subject.credithour) : 0;
  console.log("New subject credits:", new_credit_hour);
  
  // Get current semester enrolments
  const current_enrolments = db.enrolment.find({
    student_id: new_enrolment.student_id,
    enrolstatus: "Enrolled"
  }).toArray();
  
  let current_credit_hours = 0;
  for (const enrolment of current_enrolments) {
    if (enrolment.sched_id !== new_enrolment.sched_id) {
      const sched = db.classschedule.findOne({sched_id: enrolment.sched_id});
      if (sched && sched.academicyear === class_schedule.academicyear && sched.semester === class_schedule.semester) {
        const subj = db.subject.findOne({subj_id: sched.subj_id});
        const credit_hours = subj && subj.credithour ? parseInt(subj.credithour) : 0;
        current_credit_hours += credit_hours;
        console.log("Found existing enrolment:", enrolment.sched_id, "credits:", credit_hours);
      }
    }
  }
  
  const total_credit_hours = current_credit_hours + new_credit_hour;
  const MAX_CREDIT_HOURS = 20;
  
  console.log("Current:", current_credit_hours, "credits, New:", new_credit_hour, "credits, Total:", total_credit_hours, "credits");
  
  if (total_credit_hours > MAX_CREDIT_HOURS) {
    const error_msg = "Credit hour limit exceeded. Enrolment is not allowed.";
    console.log("BLOCKED: Credit limit exceeded", total_credit_hours, ">", MAX_CREDIT_HOURS);
    return {success: false, error: error_msg, error_code: -20102, current: current_credit_hours, new: new_credit_hour, total: total_credit_hours};
  }
  console.log("Credit hour check passed");
  return {success: true, current: current_credit_hours, new: new_credit_hour, total: total_credit_hours};
}


// Test case 1: Within credit hour limit (should PASS) 
console.log("\n" + "=".repeat(70));
console.log("TRIGGER 2 - TEST CASE 1: Within credit hour limit (should PASS)");
console.log("=".repeat(70));

// Setup: Student currently has 4 credits (Programming Principles)
// Add a new subject with 4 credits
db.subject.insertOne({
  Subj_ID: 206,
  Subj_code: "CS202",
  Subj_name: "System Analysis and Design",
  Credit_hour: 4,
  Dept_ID: 1
});

db.class_schedule.insertOne({
  Sched_ID: 10002,
  Subj_ID: 206,
  Lecturer_ID: 101,
  Academic_year: "2025/2026",
  Semester: 1,
  Class_group: "Lecture3",
  Day: "Monday",
  Start_time: new Date("2025-01-01T12:00:00"),
  End_time: new Date("2025-01-01T14:00:00"),
  Venue: "Lecture Hall 3"
});

const testCredit1 = {
  Enrol_ID: 10005,
  Student_ID: 1001,  
  Sched_ID: 24,   
  Enrol_date: new Date("2025-12-02"),
  Enrol_status: "Enrolled"
};

console.log("Test Data:");
console.log("- Student 1001 currently has 4 credits (Programming Principles)");
console.log("- Attempting to add 4 more credits (System Analysis and Design)");
console.log("- Total: 8 credits (within 20 credit limit)");

const creditResult1 = trg_chk_credit_hr(testCredit1);

if (creditResult1.success) {
  console.log("TEST PASSED: Credit check passed");
  console.log(`   Current: ${creditResult1.current || 4} + New: ${creditResult1.new || 4} = ${creditResult1.total || 8}`);
} else {
  console.log(`TEST FAILED: ${creditResult1.error}`);
}


// Test case 2: Exceed credit hour limit (should FAIL) 
// **COMPLETE CLEANUP & SETUP** - Run this FIRST
print("=== CLEANUP AND SETUP ===");
db.enrolment.deleteMany({student_id: 1001});
db.classschedule.deleteMany({sched_id: {$gte: 100}});
db.subject.deleteMany({subj_id: {$gte: 200}});

// Create subjects with EXACT credits
db.subject.insertMany([
  {subj_id: 201, subjcode: "CS101", subjname: "Programming", credithour: 4, dept_id: 1},
  {subj_id: 202, subjcode: "CS102", subjname: "Database", credithour: 4, dept_id: 1},
  {subj_id: 203, subjcode: "CS103", subjname: "Network", credithour: 4, dept_id: 1},
  {subj_id: 204, subj_id: 204, subjcode: "CS104", subjname: "Math", credithour: 4, dept_id: 1},  // 16 credits total
  {subj_id: 205, subjcode: "CS105", subjname: "OOP", credithour: 5, dept_id: 1}  // +5 = 21 credits
]);

// Create class schedules (same semester)
db.classschedule.insertMany([
  {sched_id: 101, subj_id: 201, lecturer_id: 101, academicyear: "2025/2026", semester: 1, classgroup: "L1", day: "Mon", starttime: new Date("2025-01-01T08:00:00"), endtime: new Date("2025-01-01T10:00:00"), venue: "Hall1"},
  {sched_id: 102, subj_id: 202, lecturer_id: 101, academicyear: "2025/2026", semester: 1, classgroup: "L2", day: "Tue", starttime: new Date("2025-01-01T10:00:00"), endtime: new Date("2025-01-01T12:00:00"), venue: "Hall2"},
  {sched_id: 103, subj_id: 203, lecturer_id: 101, academicyear: "2025/2026", semester: 1, classgroup: "L3", day: "Wed", starttime: new Date("2025-01-01T14:00:00"), endtime: new Date("2025-01-01T16:00:00"), venue: "Hall3"},
  {sched_id: 104, subj_id: 204, lecturer_id: 101, academicyear: "2025/2026", semester: 1, classgroup: "L4", day: "Thu", starttime: new Date("2025-01-01T08:00:00"), endtime: new Date("2025-01-01T10:00:00"), venue: "Hall4"},
  {sched_id: 105, subj_id: 205, lecturer_id: 101, academicyear: "2025/2026", semester: 1, classgroup: "L5", day: "Fri", starttime: new Date("2025-01-01T10:00:00"), endtime: new Date("2025-01-01T12:00:00"), venue: "Lab1"}
]);

// **ENROLL STUDENT IN FIRST 4 SUBJECTS = 16 CREDITS**
db.enrolment.insertMany([
  {enrol_id: 1001, student_id: 1001, sched_id: 101, enroldate: new Date("2025-12-01"), enrolstatus: "Enrolled"},
  {enrol_id: 1002, student_id: 1001, sched_id: 102, enroldate: new Date("2025-12-01"), enrolstatus: "Enrolled"},
  {enrol_id: 1003, student_id: 1001, sched_id: 103, enroldate: new Date("2025-12-01"), enrolstatus: "Enrolled"},
  {enrol_id: 1004, student_id: 1001, sched_id: 104, enroldate: new Date("2025-12-01"), enrolstatus: "Enrolled"}
]);

// **NOW TEST 5th SUBJECT (21 credits total)**
console.log("======================================================================");
console.log("TRIGGER 2 - TEST CASE 2: Exceed credit hour limit should FAIL");
console.log("======================================================================");

const test_credit2 = {enrol_id: 1005, student_id: 1001, sched_id: 105, enroldate: new Date("2025-12-02"), enrolstatus: "Enrolled"};
console.log("Test Data:");
console.log("- Student 1001 currently has 16 credits (4 subjects x 4 credits)");
console.log("- Adding 5 more credits (OOP) = 21 total");
console.log("- Should exceed 20 credit limit");

const credit_result2 = trg_chk_credit_hr(test_credit2);
if (!credit_result2.success) {
  console.log("TEST PASSED: Correctly blocked with error:", credit_result2.error);
  console.log("✓ Current:", credit_result2.current, "New:", credit_result2.new, "Total:", credit_result2.total, "> 20");
  console.log("✓ Error code", credit_result2.error_code, "matches SQL -20102");
} else {
  console.log("TEST FAILED: Should have been blocked. Total was only:", credit_result2.total);
}


// Trigger 3: To prevent lecturer scheduling conflict
function trg_chk_lec_sched(new_schedule) {
  console.log("TRIGGER 3: Checking schedule conflict for Lecturer", new_schedule.lecturer_id);
  
  // Find ALL existing schedules for this lecturer (same year/semester/day)
  const existing_schedules = db.classschedule.find({
    lecturer_id: new_schedule.lecturer_id,
    academicyear: new_schedule.academicyear,
    semester: new_schedule.semester,
    day: new_schedule.day,
    sched_id: { $ne: new_schedule.sched_id || null }
  }).toArray();
  
  if (existing_schedules.length === 0) {
    console.log("No existing schedules found for this lecturer/day");
    return {success: true};
  }
  
  const new_start = new Date(new_schedule.starttime);
  const new_end = new Date(new_schedule.endtime);
  
  console.log("New schedule:", new_start.toLocaleTimeString(), "-", new_end.toLocaleTimeString());
  
  let conflict_count = 0;
  let conflicts = [];
  
  for (const schedule of existing_schedules) {
    const existing_start = new Date(schedule.starttime);
    const existing_end = new Date(schedule.endtime);
    
    // Time overlap check: new_start < existing_end AND new_end > existing_start
    if (new_start < existing_end && new_end > existing_start) {
      conflict_count++;
      conflicts.push({
        sched_id: schedule.sched_id,
        time: `${existing_start.toLocaleTimeString()}-${existing_end.toLocaleTimeString()}`
      });
      console.log(" CONFLICT with sched_id", schedule.sched_id, 
                  existing_start.toLocaleTimeString(), "-", existing_end.toLocaleTimeString());
    }
  }
  
  if (conflict_count > 0) {
    const error_msg = `Scheduling conflict: Lecturer has ${conflict_count} overlapping class(es)`;
    console.log(" BLOCKED:", conflict_count, "scheduling conflicts found");
    return { 
      success: false, 
      error: error_msg, 
      error_code: -20103,
      conflicts: conflicts
    };
  }
  
  console.log(" No scheduling conflicts found");
  return {success: true};
}


// Test case 1: No conflict (should PASS)
-- using Lecturer (ID = 105) for this case
-- existing schedule is Tuesday (14:30 - 16:30)
console.log("\n" + "=".repeat(70));
console.log("TRIGGER 3 - TEST CASE 1: No schedule conflict (should PASS)");
console.log("=".repeat(70));


const testSubject1= {
  Subj_ID: 210,
  Subj_Code: "MA212",
  Subj_name: "Business Research Methods",
  Credit_hour: 4,
  Dept_ID: 5
};
// Lecturer 105 currently has class on Tuesday 14:30-16:30
// Adding class on Friday 08:00-10:00 (no conflict)
const testSchedule1 = {
  Sched_ID: 10006,
  Subj_ID: 210,
  Lecturer_ID: 105,
  Academic_year: "2025/2026",
  Semester: 2,
  Class_group: "Lecture1",
  Day: "Friday",
  Start_time: new Date("2025-01-01T08:00:00"),
  End_time: new Date("2025-01-01T10:00:00"),
  Venue: "Online"
};

console.log("Test Data:");
console.log("- Lecturer 105 has existing class: Tuesday 14:30-16:30");
console.log("- Adding new class: Friday 08:00-10:00");
console.log("- No time conflict");

const scheduleResult1 = trg_chk_lec_sched(testSchedule1);

if (scheduleResult1.success) {
  console.log("TEST PASSED: No schedule conflict");
} else {
  console.log(`TEST FAILED: ${scheduleResult1.error}`);
}


// Test case 2: Overlapping time (should FAIL)
console.log("======================================================================");
console.log("TRIGGER 3 - TEST CASE 2: Overlapping time should FAIL");
console.log("======================================================================");

console.log(" Existing schedule: sched_id 10006 (Friday 08:00-10:00)");

const test_schedule2 = {
  sched_id: 10007,
  subj_id: 211,
  lecturer_id: 105,
  academicyear: "2025/2026",
  semester: 2,
  classgroup: "Lecture2",
  day: "Friday",
  starttime: new Date("2025-01-03T08:30:00"),  // OVERLAPS: 08:30
  endtime: new Date("2025-01-03T10:30:00")     // OVERLAPS: 10:30
};

console.log("Test Data:");
console.log("- Existing: Friday 08:00-10:00  (sched_id: 10006)");
console.log("- New:      Friday 08:30-10:30  (sched_id: 10007)");
console.log("- OVERLAP:              08:30-10:00");

const result2 = trg_chk_lec_sched(test_schedule2);

if (!result2.success) {
  console.log(" TEST PASSED: Correctly blocked!");
  console.log(" Error:", result2.error);
  console.log(" Error code:", result2.error_code, "(matches SQL -20103)");
  console.log(" Conflicts found:", result2.conflicts.length);
  result2.conflicts.forEach(conflict => {
    console.log("  - sched_id:", conflict.sched_id, "at", conflict.time);
  });
} else {
  console.log(" TEST FAILED: Should have detected overlap!");
}


// Trigger 4: To automatically calculate total mark when new result is inserted or updated
// ============================================
// TRIGGER 4: Automatically calculate total mark and assign grade
// ============================================

function trg_calc_total_mark(resultDoc) {
  console.log(`\n[TRIGGER 4] Calculating total mark and grade`);
  
  // Calculate total mark: Total_mark = CW_mark + Final_assessment
  const cwMark = parseFloat(resultDoc.CW_mark) || 0;
  const finalAssessment = parseFloat(resultDoc.Final_assessment) || 0;
  const totalMark = cwMark + finalAssessment;
  
  console.log(`  CW_mark: ${cwMark}, Final_assessment: ${finalAssessment}, Total: ${totalMark}`);
  
  // Assign grade based on total mark
  let grade;
  if (totalMark >= 80) grade = "A+";
  else if (totalMark >= 75) grade = "A";
  else if (totalMark >= 70) grade = "A-";
  else if (totalMark >= 65) grade = "B+";
  else if (totalMark >= 60) grade = "B";
  else if (totalMark >= 55) grade = "B-";
  else if (totalMark >= 50) grade = "C";
  else if (totalMark >= 45) grade = "C-";
  else if (totalMark >= 40) grade = "D";
  else grade = "F";
  
  console.log(`  Assigned grade: ${grade}`);
  
  // Return the calculated values
  return {
    Total_mark: parseFloat(totalMark.toFixed(2)),
    Grade: grade
  };
}


// Test case 1: Insert result (should calculate total mark and assign grade automatically)
console.log("\n" + "=".repeat(70));
console.log("TRIGGER 4 - TEST CASE 1: Insert result (should calculate automatically)");
console.log("=".repeat(70));

const testResult1 = {
  Result_ID: 10002,
  Enrol_ID: 43,  
  CW_mark: 35,
  Final_assessment: 45
};

console.log("Test Data:");
console.log("- CW_mark: 35");
console.log("- Final_assessment: 45");
console.log("- Expected total: 80");
console.log("- Expected grade: A+");

const gradeResult1 = trg_calc_total_mark(testResult1);

console.log(`Calculated Total_mark: ${gradeResult1.Total_mark}`);
console.log(`Calculated Grade: ${gradeResult1.Grade}`);

if (gradeResult1.Total_mark === 80 && gradeResult1.Grade === "A+") {
  console.log("TEST PASSED: Correctly calculated total and grade");
} else {
console.log(`TEST FAILED: Expected 80/A+, got ${gradeResult1.Total_mark}/${gradeResult1.Grade}`);
}


// Test case 2: Update result (should recalculate total mark and reassign grade if needed)
console.log("\n" + "=".repeat(70));
console.log("TRIGGER 4 - TEST CASE 2: Update result (should recalculate)");
console.log("=".repeat(70));

// Update marks: 40.5 + 35 = 75.5 → Grade A
const testResult2 = {
  Result_ID: 10002,
  Enrol_ID: 43,
  CW_mark: 40.5,
  Final_assessment: 35
};

console.log("Test Data (Update):");
console.log("- CW_mark: 40.5");
console.log("- Final_assessment: 35");
console.log("- Expected total: 75.5");
console.log("- Expected grade: A");

const gradeResult2 = trg_calc_total_mark(testResult2);

console.log(`Calculated Total_mark: ${gradeResult2.Total_mark}`);
console.log(`Calculated Grade: ${gradeResult2.Grade}`);

if (Math.abs(gradeResult2.Total_mark - 75.5) < 0.1 && gradeResult2.Grade === "A") {
  console.log("TEST PASSED: Correctly recalculated after update");
} else {
  console.log(`TEST FAILED: Expected 75.5/A, got ${gradeResult2.Total_mark}/${gradeResult2.Grade}`);
}


// Test case 3: Low score (Fail)
console.log("\n" + "=".repeat(70));
console.log("TRIGGER 4 - TEST CASE 3: Low score (Fail)");
console.log("=".repeat(70));

const testResult3 = {
  Result_ID: 10003,
  Enrol_ID: 29,
  CW_mark: 22,
  Final_assessment: 15
};

console.log("Test Data:");
console.log("- CW_mark: 22");
console.log("- Final_assessment: 15");
console.log("- Expected total: 37");
console.log("- Expected grade: F");

const gradeResult3 = trg_calc_total_mark(testResult3);

console.log(`Calculated Total_mark: ${gradeResult3.Total_mark}`);
console.log(`Calculated Grade: ${gradeResult3.Grade}`);

if (gradeResult3.Total_mark === 37 && gradeResult3.Grade === "F") {
  console.log("TEST PASSED: Correctly assigned grade F for low score");
} else {
  console.log(`TEST FAILED: Expected 37/F, got ${gradeResult3.Total_mark}/${gradeResult3.Grade}`);
}


// Trigger 5: To prevent attendance entry before enrolment date
// ============================================
// TRIGGER 5: Prevent attendance entry before enrolment date
// ============================================

function trg_chk_attend_date(newAttendance) {
  console.log(`\n[TRIGGER 5] Checking attendance date for Enrol_ID ${newAttendance.Enrol_ID}`);
  
  const enrolment = db.enrolment.findOne({ Enrol_ID: newAttendance.Enrol_ID });
  
  if (!enrolment) {
    console.log("  Warning: Enrolment not found");
    return { success: true };
  }
  
  const attendanceDate = new Date(newAttendance.Attend_date);
  const enrolmentDate = new Date(enrolment.Enrol_date);
  
  console.log(`  Attendance date: ${attendanceDate.toDateString()}`);
  console.log(`  Enrolment date: ${enrolmentDate.toDateString()}`);
  
  if (attendanceDate < enrolmentDate) {
    const errorMsg = "Attendance date cannot be earlier than enrolment date.";
    console.log(`  [BLOCKED] Attendance date is before enrolment date`);
    return { 
      success: false, 
      error: errorMsg,
      errorCode: -20104
    };
  }
  
  console.log("  Attendance date check passed");
  return { success: true };
}


// Test case 1: Valid attendance date (should PASS)
console.log("\n" + "=".repeat(70));
console.log("TRIGGER 5 - TEST CASE 1: Valid attendance date (should PASS)");
console.log("=".repeat(70));

// Create an enrolment with date 2025-12-02
db.enrolment.insertOne({
  Enrol_ID: 29,
  Student_ID: 1001,
  Sched_ID: 24,
  Enrol_date: new Date("2025-12-02"),
  Enrol_status: "Enrolled"
});

const testAttendance1 = {
  Attend_ID: 10001,
  Enrol_ID: 29,
  Attend_date: new Date("2025-12-24"),  // After enrolment date
  Attend_status: "Present"
};

console.log("Test Data:");
console.log("- Enrolment date: 2025-12-02");
console.log("- Attendance date: 2025-12-24");
console.log("- Attendance is AFTER enrolment (valid)");

const attendanceResult1 = trg_chk_attend_date(testAttendance1);

if (attendanceResult1.success) {
  console.log("TEST PASSED: Valid attendance date");
} else {
  console.log(`TEST FAILED: ${attendanceResult1.error}`);
}


// Test case 2: Attendance before enrolment (should FAIL)
console.log("\n" + "=".repeat(70));
console.log("TRIGGER 5 - TEST CASE 2: Attendance before enrolment (should FAIL)");
console.log("=".repeat(70));

const testAttendance2 = {
  Attend_ID: 10002,
  Enrol_ID: 29,  
  Attend_date: new Date("2025-11-24"),  // BEFORE enrolment date
  Attend_status: "Late"
};

console.log("Test Data:");
console.log("- Enrolment date: 2025-12-02");
console.log("- Attendance date: 2025-11-24");
console.log("- Attendance is BEFORE enrolment (invalid)");

const attendanceResult2 = trg_chk_attend_date(testAttendance2);

if (!attendanceResult2.success) {
  console.log(`TEST PASSED: Correctly blocked with error: ${attendanceResult2.error}`);
  console.log(`   Error code: ${attendanceResult2.errorCode} (matches SQL: -20104)`);
} else {
  console.log("TEST FAILED: Should have been blocked");
}


// Trigger 6: To prevent venue conflicts 
function trg_chk_venue_conflict(new_schedule) {
  console.log("TRIGGER 6: Checking venue conflict for", new_schedule.venue);
  
  if (!new_schedule.venue) {
    console.log("No venue specified, skipping check");
    return {success: true};
  }
  
  const conflicting_schedules = db.classschedule.find({
    venue: new_schedule.venue,
    academicyear: new_schedule.academicyear,
    semester: new_schedule.semester,
    day: new_schedule.day,
    sched_id: {$ne: new_schedule.sched_id || null}
  }).toArray();
  
  const new_start = new Date(new_schedule.starttime);
  const new_end = new Date(new_schedule.endtime);
  
  let conflict_count = 0;
  for (const schedule of conflicting_schedules) {
    const existing_start = new Date(schedule.starttime);
    const existing_end = new Date(schedule.endtime);
    if (new_start < existing_end && new_end > existing_start) {
      conflict_count++;
      console.log("Conflict found with schedule", schedule.sched_id, "at same venue");
    }
  }
  
  if (conflict_count > 0) {
    const error_msg = "Venue conflict: The venue has been allocated for use by another class at this time.";
    console.log("BLOCKED:", conflict_count, "venue conflicts found");
    return {success: false, error: error_msg, error_code: -20105};
  }
  console.log("No venue conflict found");
  return {success: true};
}


// Test case 1: No conflict (should PASS)
console.log("\n" + "=".repeat(70));
console.log("TRIGGER 6 - TEST CASE 1: No venue conflict (should PASS)");
console.log("=".repeat(70));

const testSubject1= {
  Subj_ID: 212,
  Subj_Code: "AI122",
  Subj_name: "Statistics for Data Analytics",
  Credit_hour: 4,
  Dept_ID: 2
};

const testVenue1 = {
  Sched_ID: 10008,
  Subj_ID: 212,
  Lecturer_ID: 102,
  Academic_year: "2025/2026",
  Semester: 3,
  Class_group: "Lecture1",
  Day: "Monday",
  Start_time: new Date("2025-01-01T08:00:00"),
  End_time: new Date("2025-01-01T10:00:00"),
  Venue: "Lecture Hall 9"  // New venue, no conflict
};

console.log("Test Data:");
console.log("- Venue: Lecture Hall 9");
console.log("- Day: Monday, Time: 08:00-10:00");
console.log("- No existing classes at this venue/time");

const venueResult1 = trg_chk_venue_conflict(testVenue1);

if (venueResult1.success) {
  console.log("TEST PASSED: No venue conflict");
} else {
  console.log(`TEST FAILED: ${venueResult1.error}`);
}


// Test case 2: Venue conflict - 2 classes use the same venue (should FAIL)
console.log("=".repeat(70));
console.log("TRIGGER 6 - TEST CASE 2: Venue conflict should FAIL");
console.log("=".repeat(70));

// Insert first venue booking
db.classschedule.insertOne(test_venue1);

const test_venue2 = {
  sched_id: 10009, subj_id: 213, lecturer_id: 102, 
  academicyear: "2025/2026", semester: 3, classgroup: "Lecture1", 
  day: "Monday", starttime: new Date("2025-01-01T08:00:00"), 
  endtime: new Date("2025-01-01T10:00:00"), venue: "Lecture Hall 9"
};

console.log("Test Data:");
console.log("- Venue: Lecture Hall 9 already booked");
console.log("- Day: Monday, Time: 08:00-10:00 (same time)");
console.log("- Venue already allocated for another class");

const venue_result2 = trg_chk_venue_conflict(test_venue2);
if (!venue_result2.success) {
  console.log("TEST PASSED: Correctly blocked with error:", venue_result2.error);
  console.log("Error code", venue_result2.error_code, "matches SQL -20105");
} else {
  console.log("TEST FAILED: Should have been blocked");
}


// Trigger 7: To prevent lecturer workload overload 
// ============================================
// TRIGGER 7: Prevent lecturer workload overload
// Maximum number of classes per semester is 4
// ============================================

function trg_chk_lec_class(newSchedule) {
  console.log(`\n[TRIGGER 7] Checking workload for Lecturer ${newSchedule.Lecturer_ID}`);
  
  const classCount = db.class_schedule.countDocuments({
    Lecturer_ID: newSchedule.Lecturer_ID,
    Academic_year: newSchedule.Academic_year,
    Semester: newSchedule.Semester,
    Sched_ID: { $ne: newSchedule.Sched_ID || null }
  });
  
  const MAX_CLASSES = 4;
  const totalClasses = classCount + 1; // Include the new class
  
  console.log(`  Current classes: ${classCount}, After addition: ${totalClasses}, Max: ${MAX_CLASSES}`);
  
  if (totalClasses > MAX_CLASSES) {
    const errorMsg = "Lecturer workload limit exceeded for this semester.";
    console.log(`  [BLOCKED] Workload exceeded: ${totalClasses} > ${MAX_CLASSES}`);
    return { 
      success: false, 
      error: errorMsg,
      errorCode: -20106
    };
  }
  
  console.log("  Workload check passed");
  return { success: true };
}


// Test case 1: Within workload limit (should PASS) 
console.log("\n" + "=".repeat(70));
console.log("TRIGGER 7 - TEST CASE 1: Within workload limit (should PASS)");
console.log("=".repeat(70));

// Setup: Check current workload for Lecturer 103
console.log("1. Checking current workload for Lecturer 103 in 2025/2026 Semester 3:");

const currentClasses = db.class_schedule.countDocuments({
  Lecturer_ID: 103,
  Academic_year: "2025/2026",
  Semester: 3
});

console.log(`   Current classes for Lecturer 103: ${currentClasses}`);

// Test: Add a new class (should pass)
console.log("\n2. Testing addition of new class NS280 (Emergency and Critical Care):");

const testSchedule1 = {
  Sched_ID: 214,  // New schedule ID
  Subj_ID: 214,
  Lecturer_ID: 103,
  Academic_year: "2025/2026",
  Semester: 3,
  Class_group: "Lecture1",
  Day: "Tuesday",
  Start_time: new Date("2025-01-01T11:00:00"),
  End_time: new Date("2025-01-01T13:00:00"),
  Venue: "Lecture Hall 5"
};

console.log("   New class details:");
console.log(`   - Sched_ID: ${testSchedule1.Sched_ID}`);
console.log(`   - Lecturer_ID: ${testSchedule1.Lecturer_ID}`);
console.log(`   - Academic_year: ${testSchedule1.Academic_year}, Semester: ${testSchedule1.Semester}`);

const result1 = trg_chk_lec_class(testSchedule1);

if (result1.success) {
  console.log("\n TEST PASSED: Workload check passed");
  console.log(`   Current: ${currentClasses} classes`);
  console.log(`   After addition: ${currentClasses + 1} classes (within 4 class limit)`);
  
  
  try {
    db.class_schedule.insertOne(testSchedule1);
    console.log("   Class 214 inserted successfully");
    
    // Update count for next test
    const newCount = db.class_schedule.countDocuments({
      Lecturer_ID: 103,
      Academic_year: "2025/2026",
      Semester: 3
    });
    console.log(`   Lecturer 103 now has ${newCount} classes`);
  } catch (e) {
    console.log("   Insert failed:", e.message);
  }
} else {
  console.log("\nTEST FAILED:", result1.error);
}


// Test 2: Exceed workload limit (should FAIL)
console.log("\n" + "=".repeat(70));
console.log("TRIGGER 7 - TEST CASE 2: Exceed workload limit (should FAIL)");
console.log("=".repeat(70));


// Add more classes to reach limit
const additionalClasses = [
  {
    Sched_ID: 215,
    Subj_ID: 215,
    Lecturer_ID: 103,
    Academic_year: "2025/2026",
    Semester: 3,
    Class_group: "Tutorial4",
    Day: "Thursday",
    Start_time: new Date("2025-01-01T13:00:00"),
    End_time: new Date("2025-01-01T15:00:00"),
    Venue: "UW-6-2"
  },
  {
    Sched_ID: 216,
    Subj_ID: 216,
    Lecturer_ID: 103,
    Academic_year: "2025/2026",
    Semester: 3,
    Class_group: "Tutorial2",
    Day: "Monday",
    Start_time: new Date("2025-01-01T13:00:00"),
    End_time: new Date("2025-01-01T15:00:00"),
    Venue: "UW-4-1"
  }
];

for (let i = 0; i < additionalClasses.length; i++) {
  const cls = additionalClasses[i];
  console.log(`   Adding Class ${cls.Sched_ID}...`);
  
  const checkResult = trg_chk_lec_class(cls);
  
  if (checkResult.success) {
    db.class_schedule.insertOne(cls);
    currentCount++;
    console.log(`    Added (now ${currentCount}/4 classes)`);
  } else {
    console.log(`    Failed: ${checkResult.error}`);
  }
}

// Now test adding 5th class (should fail)
console.log("\n4. TEST: Attempt to add 5th class (should FAIL)");

const testSchedule2 = {
  Sched_ID: 217,
  Subj_ID: 217,
  Lecturer_ID: 103,
  Academic_year: "2025/2026",
  Semester: 3,
  Class_group: "Tutorial2",
  Day: "Wednesday",
  Start_time: new Date("2025-01-01T08:00:00"),
  End_time: new Date("2025-01-01T10:00:00"),
  Venue: "UW-4-8"
};

const result2 = trg_chk_lec_class(testSchedule2);

if (!result2.success) {
  console.log("\n TEST PASSED: Correctly blocked!");
  console.log(`   Error Code: ${result2.errorCode} (matches -20106)`);
  console.log(`   Error Message: "${result2.error}"`);  
  console.log("\n   Trigger logic:");
  console.log(`   - Current classes (excluding new): ${finalCount}`);
  console.log(`   - Would be total: ${finalCount + 1} classes`);
  console.log(`   - Maximum allowed: 4 classes`);
  console.log(`   - Check: ${finalCount + 1} > 4? TRUE → BLOCK`);
} else {
  console.log("\n TEST FAILED: Should have been blocked!");
  console.log(`   Current count: ${finalCount}, Would be: ${finalCount + 1}`);
}



// Access Control: Authentication and Authorization
// Create secure views 

// Student Basic View 
db.createView(
  "v_student_basic",
  "student",
  [
    {
      $lookup: {
        from: "programme",
        localField: "prog_id",
        foreignField: "prog_id",
        as: "programme"
      }
    },
    { $unwind: "$programme" },
    {
      $project: {
        _id: 0,
        student_ID: 1,
        fname: 1,
        lname: 1,
        prog_id: 1,
        prog_name: "$programme.prog_name",
        intake: 1,
        status: 1
      }
    }
  ]
)


// Lecturer View – Student Results
db.createView(
  "v_lecturer_results",
  "student",
  [
    {
      $lookup: {
        from: "enrolment",
        localField: "student_id",
        foreignField: "student_id",
        as: "enrol"
      }
    },
    { $unwind: "$enrol" },
    {
      $lookup: {
        from: "results",
        localField: "enrol.enrol_id",
        foreignField: "enrol_id",
        as: "result"
      }
    },
    { $unwind: "$result" },
    {
      $lookup: {
        from: "class_schedule",
        localField: "enrol.sched_id",
        foreignField: "sched_id",
        as: "schedule"
      }
    },
    { $unwind: "$schedule" },
    {
      $lookup: {
        from: "subject",
        localField: "schedule.subj_id",
        foreignField: "subj_id",
        as: "subject"
      }
    },
    { $unwind: "$subject" },
    {
      $project: {
        _id: 0,
        student_id: 1,
        fname: 1,
        lname: 1,
        subj_name: "$subject.subj_name",
        Total_mark: "$result.total_mark",
        Grade: "$result.grade"
      }
    }
  ]
)


// Finance View – Student Payment Summary
db.createView(
  "v_finance_payments",
  "student",
  [
    {
      $lookup: {
        from: "fee_payment",
        localField: "student_id",
        foreignField: "student_id",
        as: "payment"
      }
    },
    { $unwind: "$payment" },
    {
      $project: {
        _id: 0,
        student_id: 1,
        fname: 1,
        lname: 1,
        payment_date: "$payment.payment_date",
        amount_paid: "$payment.amount_paid",
        payment_method: "$payment.payment_method",
        payment_status: "$payment.payment_status"
      }
    }
  ]
)


// Registrar View – Enrolment Overview
db.createView(
  "v_registrar_enrolment",
  "student",
  [
    {
      $lookup: {
        from: "programme",
        localField: "prog_id",
        foreignField: "prog_id",
        as: "programme"
      }
    },
    { $unwind: "$programme" },
    {
      $lookup: {
        from: "enrolment",
        localField: "student_id",
        foreignField: "student_id",
        as: "enrol"
      }
    },
    { $unwind: "$enrol" },
    {
      $lookup: {
        from: "class_schedule",
        localField: "enrol.sched_id",
        foreignField: "sched_id",
        as: "schedule"
      }
    },
    { $unwind: "$schedule" },
    {
      $lookup: {
        from: "subject",
        localField: "schedule.subj_id",
        foreignField: "subj_id",
        as: "subject"
      }
    },
    { $unwind: "$subject" },
    {
      $project: {
        _id: 0,
        student_id: 1,
        fname: 1,
        lname: 1,
        prog_name: "$programme.prog_name",
        academic_year: "$schedule.academic_year",
        semester: "$schedule.semester",
        subj_name: "$subject.subj_name",
        enrol_status: "$enrol.enrol_status"
      }
    }
  ]
)


// Testing for Access Control 
// Login as Lecturer 
use university_system
db.v_student_basic.find()

db.v_lecturer_results.find()

// should FAIL
db.Fee_Payment.find()


// Login as Finance Staff
db.v_student_basic.find()

db.v_finance_payments.find()

// should FAIL
db.Results.find()

db.v_lecturer_results.find()


// Login as Registrar
db.v_student_basic.find()

db.v_registrar_enrolment.find()

// should FAIL
db.Lecturer.find()

db.fee_payment.insertOne({
  Payment_ID: 100,
  Student_ID: 1001,
  Payment_date: new Date("2025-10-12"),
  Amount_paid: 1000,
  Payment_method: "Cash",
  Payment_status: "Paid"
})
