namespace FibroBlend.Api.Entities;

// A patient chose this doctor to follow their case.
public class Follows
{
    public int PatientId { get; set; }
    public Patient Patient { get; set; } = null!;

    public int PhysicianId { get; set; }
    public Physician Physician { get; set; } = null!;
}
