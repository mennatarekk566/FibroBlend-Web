using System.Text.RegularExpressions;
using FibroBlend.Api.Data;
using FibroBlend.Api.Entities;
using FibroBlend.Api.Services;
using Microsoft.EntityFrameworkCore;

namespace FibroBlend.Api.Endpoints;

// The two things the pages need from the server: create an account, and log in.
public static class AuthEndpoints
{
    public static void MapAuthEndpoints(this WebApplication app)
    {
        // POST /api/auth/login
        // Body: { email, password }
        app.MapPost("/api/auth/login", async (LoginRequest request, AppDbContext db) =>
        {
            string email = (request.Email ?? "").Trim().ToLowerInvariant();
            string password = request.Password ?? "";

            User? user = await db.Users.FirstOrDefaultAsync(u => u.Email == email);

            if (user is null || !PasswordHasher.Verify(password, user.Password))
                return Results.Json(new { message = "Wrong email or password." }, statusCode: 401);

            return Results.Ok(ToLoginResponse(user));
        });

        // POST /api/auth/register
        // Body: { fullName, email, phone, password }
        // Creates a patient account, so the new person can log in straight away.
        // Doctors are still created on the admin side, so this always makes a Patient.
        app.MapPost("/api/auth/register", async (RegisterRequest request, AppDbContext db) =>
        {
            string fullName = (request.FullName ?? "").Trim();
            string email = (request.Email ?? "").Trim().ToLowerInvariant();
            string phone = (request.Phone ?? "").Trim();
            string password = request.Password ?? "";

            // ---- The same rules the login page uses ----
            if (fullName.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length < 2)
                return Bad("Please enter your first and last name.");

            if (!Regex.IsMatch(email, @"^[^@\s]+@gmail\.com$"))
                return Bad("Email must be a Gmail address, for example name@gmail.com.");

            if (!IsPhoneNumber(phone))
                return Bad("Please enter a phone number using digits only (8 to 15 digits).");

            string? passwordProblem = PasswordProblem(password);
            if (passwordProblem is not null)
                return Bad(passwordProblem);

            // ---- Nobody may have the same email ----
            if (await db.Users.AnyAsync(u => u.Email == email))
                return Results.Json(new { message = "An account with this email already exists. Please log in instead." },
                    statusCode: 409);

            // ---- Split the name into the three parts the table stores ----
            string[] parts = fullName.Split(' ', StringSplitOptions.RemoveEmptyEntries);
            string firstName = parts[0];
            string lastName = parts[^1];
            string? middleName = parts.Length > 2 ? string.Join(" ", parts[1..^1]) : null;

            var user = new User
            {
                FirstName = firstName,
                MiddleName = middleName,
                LastName = lastName,
                UserName = await FreeUserName(db, email),
                Email = email,
                Password = PasswordHasher.Hash(password),
                Phone_Number = phone,
                Role = "Patient"
            };
            db.Users.Add(user);
            await db.SaveChangesAsync();

            // The patient row holds the extra details. Date of birth, gender and SSN
            // are filled in later by the patient, so they stay empty for now.
            db.Patients.Add(new Patient { UserId = user.UserId });
            await db.SaveChangesAsync();

            return Results.Ok(ToLoginResponse(user));
        });
    }

    // A 400 answer with one clear message the page can show.
    private static IResult Bad(string message) => Results.Json(new { message }, statusCode: 400);

    // Digits only, 8 to 15 of them; a leading + is allowed.
    private static bool IsPhoneNumber(string phone)
    {
        string digits = phone.StartsWith("+") ? phone[1..] : phone;
        return digits.Length >= 8 && digits.Length <= 15 && digits.All(char.IsDigit);
    }

    // Returns what is wrong with the password, or null when it is fine.
    private static string? PasswordProblem(string password)
    {
        if (password.Length < 8) return "Password must be at least 8 characters.";
        if (!password.Any(char.IsUpper)) return "Password must contain at least one capital letter.";
        if (!password.Any(c => !char.IsLetterOrDigit(c))) return "Password must contain at least one special character, for example @ or !";
        return null;
    }

    // The user name must be unique. Use the part before @, and add a number if taken.
    private static async Task<string> FreeUserName(AppDbContext db, string email)
    {
        string baseName = email.Split('@')[0];
        if (baseName.Length > 40) baseName = baseName[..40];

        string candidate = baseName;
        int number = 1;
        while (await db.Users.AnyAsync(u => u.UserName == candidate))
            candidate = baseName + (++number);
        return candidate;
    }

    // What the pages get back: who you are and which side to open.
    private static object ToLoginResponse(User user) => new
    {
        userId = user.UserId,
        fullName = user.FullName,
        email = user.Email,
        role = user.Role
    };

    public record LoginRequest(string? Email, string? Password);
    public record RegisterRequest(string? FullName, string? Email, string? Phone, string? Password);
}
