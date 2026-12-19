namespace FibroBlend.Api.Entities;

// Extra data for a user whose role is Patient.
public class Patient
{
    public int PatientId { get; set; }

    // Date of birth, stored as three numbers because the ERD splits it.
    public int? Day { get; set; }
    public int? Month { get; set; }
    public int? Year { get; set; }

    public string? Gender { get; set; }
    public string? Patient_ssn { get; set; }

    public int UserId { get; set; }
    public User User { get; set; } = null!;

    public ICollection<ExaminationResult> Examinations { get; set; } = new List<ExaminationResult>();
    public ICollection<Follows> Following { get; set; } = new List<Follows>();
}
