namespace FibroBlend.Api.Entities;

// Extra data for a user whose role is Doctor.
public class Physician
{
    public int PhysicianId { get; set; }

    public int YearOfExperience { get; set; }
    public string? Bio { get; set; }
    public string Specialty { get; set; } = "";

    public int UserId { get; set; }
    public User User { get; set; } = null!;

    public ICollection<Follows> Patients { get; set; } = new List<Follows>();
}
