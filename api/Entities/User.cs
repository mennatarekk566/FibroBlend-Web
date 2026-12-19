namespace FibroBlend.Api.Entities;

// One row per person who can log in: patients and doctors.
public class User
{
    public int UserId { get; set; }

    public string FirstName { get; set; } = "";
    public string? MiddleName { get; set; }
    public string LastName { get; set; } = "";

    // The name used to log in. It must be unique.
    public string UserName { get; set; } = "";

    // The email used to log in. It must be unique and end with @gmail.com.
    public string Email { get; set; } = "";

    // Never the real password: only its PBKDF2 hash (see Services/PasswordHasher.cs).
    public string Password { get; set; } = "";

    public string? Phone_Number { get; set; }

    // "Patient" or "Doctor". The pages use it to choose where to go after login.
    public string Role { get; set; } = "Patient";

    public Patient? Patient { get; set; }
    public Physician? Physician { get; set; }

    public string FullName =>
        string.Join(" ", new[] { FirstName, MiddleName, LastName }.Where(p => !string.IsNullOrWhiteSpace(p)));
}
