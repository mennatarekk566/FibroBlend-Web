using FibroBlend.Api.Data;
using FibroBlend.Api.Entities;
using FibroBlend.Api.Services;
using Microsoft.EntityFrameworkCore;

namespace FibroBlend.Api.Endpoints;

// The two things the pages need from the server: register a patient and log in.
// Both use the email address, and only @gmail.com addresses are accepted.
public static class AuthEndpoints
{
    public static void MapAuthEndpoints(this WebApplication app)
    {
        // POST /api/auth/register
        // Body: { fullName, email, password }
        app.MapPost("/api/auth/register", async (RegisterRequest request, AppDbContext db) =>
        {
            string email = (request.Email ?? "").Trim().ToLowerInvariant();
            string fullName = (request.FullName ?? "").Trim();
            string password = request.Password ?? "";

            if (fullName.Length < 3)
                return Results.BadRequest(new { message = "Please write your full name." });

            string? emailProblem = CheckEmail(email);
            if (emailProblem is not null)
                return Results.BadRequest(new { message = emailProblem });

            string? passwordProblem = CheckPassword(password);
            if (passwordProblem is not null)
                return Results.BadRequest(new { message = passwordProblem });

            bool taken = await db.Users.AnyAsync(u => u.Email == email);
            if (taken)
                return Results.Conflict(new { message = "This email is already used. Please choose another email." });

            var user = new User
            {
                FirstName = fullName,
                Email = email,
                UserName = await MakeUserName(db, email),
                Password = PasswordHasher.Hash(password),
                Role = "Patient"
            };

            db.Users.Add(user);
            await db.SaveChangesAsync();

            // Every patient also gets a patient row.
            db.Patients.Add(new Patient { UserId = user.UserId });
            await db.SaveChangesAsync();

            return Results.Ok(ToLoginResponse(user));
        });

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
    }

    // The email must be a real looking address and must end with @gmail.com.
    // Returns the problem to show the user, or null when the email is fine.
    private static string? CheckEmail(string email)
    {
        if (email.Length == 0) return "Please write your email address.";
        if (!email.Contains('@') || email.StartsWith('@') || email.EndsWith('@')) return "Please write a valid email address.";
        if (!email.EndsWith("@gmail.com")) return "Please use an email address that ends with @gmail.com.";
        if (email.Length <= "@gmail.com".Length) return "Please write a valid email address.";
        return null;
    }

    // The password rules: 8 characters, one capital letter and one special character.
    // Returns the rule that failed, or null when the password is fine.
    private static string? CheckPassword(string password)
    {
        if (password.Length < 8) return "The password must be at least 8 characters.";
        if (!password.Any(char.IsUpper)) return "The password must have at least one capital letter.";
        if (password.All(char.IsLetterOrDigit)) return "The password must have at least one special character, for example @ # $ !";
        return null;
    }

    // The ERD has a UserName column, so we keep it filled with the part of the
    // email before the @ and add a number if that name is already taken.
    private static async Task<string> MakeUserName(AppDbContext db, string email)
    {
        string name = email.Split('@')[0];
        string candidate = name;
        int number = 1;

        while (await db.Users.AnyAsync(u => u.UserName == candidate))
        {
            number++;
            candidate = name + number;
        }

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

    public record RegisterRequest(string? FullName, string? Email, string? Password);
    public record LoginRequest(string? Email, string? Password);
}
