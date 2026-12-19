namespace FibroBlend.Api.Entities;

// A doctor's review of a medical report.
public class Reviews
{
    public int PhysicianId { get; set; }
    public Physician Physician { get; set; } = null!;

    public int ReportId { get; set; }
    public MedicalReport MedicalReport { get; set; } = null!;
}
