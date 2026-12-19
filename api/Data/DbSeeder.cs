using FibroBlend.Api.Entities;
using FibroBlend.Api.Services;

namespace FibroBlend.Api.Data;

// Fills an empty database with the demo data the screens show.
// It runs once, on the first start, and does nothing after that.
public static class DbSeeder
{
    public static void Seed(AppDbContext db)
    {
        if (db.Users.Any()) return;   // already seeded

        // ---- Doctors ----
        Physician omar  = AddDoctor(db, "Omar",  "Nabil",  "omar.nabil",  "Hepatology",        12, "Liver diseases and fibrosis follow-up.");
        Physician salma = AddDoctor(db, "Salma", "Adel",   "salma.adel",  "Gastroenterology",   8, "Digestive system and liver diseases.");
        Physician karim = AddDoctor(db, "Karim", "Fouad",  "karim.fouad", "Internal Medicine", 15, "Internal medicine and chronic liver disease.");
        Physician nour  = AddDoctor(db, "Nour",  "Hamdy",  "nour.hamdy",  "Hepatology",         6, "Hepatology and patient follow-up.");

        // ---- Patients ----
        Patient asmaa   = AddPatient(db, "Asmaa",   "Shalapy", "asmaa.shalapy",   "asmaashalapy@gmail.com", 4, 3, 2002, "Female");
        Patient mariam  = AddPatient(db, "Mariam",  "Adel",    "mariam.adel",    "mariam.adel@gmail.com", 17, 8, 1998, "Female");
        Patient youssef = AddPatient(db, "Youssef", "Hany",    "youssef.hany",   "youssef.hany@gmail.com", 22, 1, 1995, "Male");
        Patient laila   = AddPatient(db, "Laila",   "Ahmed",   "laila.ahmed",    "laila.ahmed@gmail.com", 9, 6, 2001, "Female");

        // Every demo patient chose Dr. Omar Nabil as their doctor.
        foreach (Patient patient in new[] { asmaa, mariam, youssef, laila })
        {
            db.Follows.Add(new Follows { PatientId = patient.PatientId, PhysicianId = omar.PhysicianId });
        }
        db.SaveChanges();

        // ---- Asmaa's three examinations (the dates and values from the screens) ----
        AddExamination(db, omar, asmaa, new DateOnly(2026, 9, 18), 41, 38, 4.0m, 0.9m, 181,
            "F1", 0.88m, "Reviewed", "Stable",
            "Values are stable. Keep your usual follow-up every three months.",
            new DateOnly(2026, 9, 21));

        AddExamination(db, omar, asmaa, new DateOnly(2026, 10, 15), 55, 49, 3.8m, 1.1m, 162,
            "F2", 0.76m, "Reviewed", "Needs follow-up",
            "Results are consistent with the previous examination. Please repeat the laboratory tests in four weeks and keep your follow-up visits. Contact me through the chat if you have any questions.",
            new DateOnly(2026, 10, 18));

        // The newest examination is still waiting for the doctor.
        AddExamination(db, omar, asmaa, new DateOnly(2026, 11, 12), 62, 58, 3.6m, 1.4m, 148,
            "F2", 0.78m, "Waiting for doctor review", null, null, null);

        // ---- The other patients in the doctor's list ----
        AddExamination(db, omar, mariam, new DateOnly(2026, 11, 10), 44, 41, 3.9m, 1.0m, 170,
            "F1", 0.84m, "Reviewed", "Stable", "No change since the last visit.", new DateOnly(2026, 11, 12));

        AddExamination(db, omar, youssef, new DateOnly(2026, 11, 3), 78, 71, 3.2m, 1.8m, 132,
            "F3", 0.72m, "Waiting for doctor review", null, null, null);

        AddExamination(db, omar, laila, new DateOnly(2026, 10, 28), 32, 29, 4.2m, 0.8m, 205,
            "F0", 0.91m, "Reviewed", "Stable", "No fibrosis signs. Repeat the tests once a year.", new DateOnly(2026, 10, 30));

        // ---- Chat messages (Asmaa and Dr. Omar, plus two other patients) ----
        AddMessage(db, asmaa, omar, "Patient", new DateOnly(2026, 11, 12), new TimeOnly(10, 40),
            "Hello doctor, I added my new laboratory results and ultrasound image today.");
        AddMessage(db, asmaa, omar, "Doctor", new DateOnly(2026, 11, 12), new TimeOnly(11, 5),
            "Hello Asmaa, I received them. I will review the report and add my notes.");
        AddMessage(db, asmaa, omar, "Patient", new DateOnly(2026, 11, 12), new TimeOnly(11, 12),
            "Thank you. Should I repeat any test before the next visit?");

        AddMessage(db, youssef, omar, "Patient", new DateOnly(2026, 11, 3), new TimeOnly(9, 15),
            "I have uploaded my new results.");
        AddMessage(db, mariam, omar, "Patient", new DateOnly(2026, 11, 10), new TimeOnly(16, 20),
            "Thank you, doctor.");
    }

    // Creates the user and the physician row, and returns the physician.
    private static Physician AddDoctor(AppDbContext db, string firstName, string lastName,
        string userName, string specialty, int years, string bio)
    {
        var user = new User
        {
            FirstName = firstName,
            LastName = lastName,
            UserName = userName,
            Email = userName + "@gmail.com",
            Password = PasswordHasher.Hash("Doctor@123"),
            Role = "Doctor",
            Phone_Number = "01000000000"
        };
        db.Users.Add(user);
        db.SaveChanges();

        var physician = new Physician
        {
            UserId = user.UserId,
            Specialty = specialty,
            YearOfExperience = years,
            Bio = bio
        };
        db.Physicians.Add(physician);
        db.SaveChanges();

        return physician;
    }

    // Creates the user and the patient row, and returns the patient.
    private static Patient AddPatient(AppDbContext db, string firstName, string lastName,
        string userName, string email, int day, int month, int year, string gender)
    {
        var user = new User
        {
            FirstName = firstName,
            LastName = lastName,
            UserName = userName,
            Email = email,
            Password = PasswordHasher.Hash("Patient@123"),
            Role = "Patient",
            Phone_Number = "01000000000"
        };
        db.Users.Add(user);
        db.SaveChanges();

        var patient = new Patient
        {
            UserId = user.UserId,
            Day = day,
            Month = month,
            Year = year,
            Gender = gender
        };
        db.Patients.Add(patient);
        db.SaveChanges();

        return patient;
    }

    // One examination plus everything that hangs from it: the analysis result,
    // the stage, the confidence and the medical report.
    private static void AddExamination(AppDbContext db, Physician doctor, Patient patient, DateOnly date,
        int alt, int ast, decimal albumin, decimal bilirubin, int platelets,
        string stage, decimal confidence, string status,
        string? caseStatus, string? doctorNotes, DateOnly? reviewDate)
    {
        var examination = new ExaminationResult
        {
            PatientId = patient.PatientId,
            Alt = alt,
            Ast = ast,
            Albumin = albumin,
            Bilirubin = bilirubin,
            PlateletCount = platelets,
            ImagePath = "/uploads/liver_ultrasound_" + date.ToString("ddMMM").ToLowerInvariant() + ".png",
            Status = status
        };
        db.ExaminationResults.Add(examination);
        db.SaveChanges();

        var result = new AnalysisResult
        {
            ExamId = examination.ExamId,
            Date = date
        };
        db.AnalysisResults.Add(result);
        db.SaveChanges();

        db.StageResults.Add(new StageResult { ResultId = result.ResultId, DL_Stage = stage });
        db.ConfidenceResults.Add(new ConfidenceResult { ResultId = result.ResultId, DL_Confidence = confidence });

        var report = new MedicalReport
        {
            ResultId = result.ResultId,
            ReportStatus = status == "Reviewed" ? "Reviewed" : "Waiting for doctor review",
            Case_Status = caseStatus,
            DoctorNotes = doctorNotes,
            Report_Date = reviewDate,
            Report_Text = "Laboratory results, ultrasound image and the estimated fibrosis stage for the examination of "
                          + date.ToString("dd MMM yyyy") + "."
        };
        db.MedicalReports.Add(report);
        db.SaveChanges();

        if (status == "Reviewed")
        {
            db.Reviews.Add(new Reviews { PhysicianId = doctor.PhysicianId, ReportId = report.ReportId });
            db.SaveChanges();
        }
    }

    // One chat message plus the row that links it to the patient and the doctor.
    private static void AddMessage(AppDbContext db, Patient patient, Physician doctor,
        string senderRole, DateOnly date, TimeOnly time, string text)
    {
        var message = new ChatMessage { Date = date, Time = time, MessageText = text };
        db.ChatMessages.Add(message);
        db.SaveChanges();

        db.ChatWiths.Add(new ChatWith
        {
            PatientId = patient.PatientId,
            PhysicianId = doctor.PhysicianId,
            MessageId = message.MessageId,
            Sender_Role = senderRole
        });
        db.SaveChanges();
    }
}
