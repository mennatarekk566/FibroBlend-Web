using FibroBlend.Api.Data;
using FibroBlend.Api.Entities;
using FibroBlend.Api.Services;
using Microsoft.EntityFrameworkCore;

namespace FibroBlend.Api.Endpoints;

// The two things the pages need from the server: register a patient and log in.
public static class AuthEndpoints
{
    public static void MapAuthEndpoints(this WebApplication app)
    {
        // POST /api/auth/register
        // Body: { fullName, userName, password }
        app.MapPost("/api/auth/register", async (RegisterRequest request, AppDbContext db) =>
        {
            string userName = (request.UserName ?? "").Trim().ToLowerInvariant();
            string fullName = (request.FullName ?? "").Trim();
            string password = request.Password ?? "";

            if (fullName.Length < 3)
                return Results.BadRequest(new { message = "Please write your full name." });

            if (userName.Length < 3)
                return Results.BadRequest(new { message = "The username must be at least 3 characters." });

            if (password.Length < 6)
                return Results.BadRequest(new { message = "The password must be at least 6 characters." });

            bool taken = await db.Users.AnyAsync(u => u.UserName == userName);
            if (taken)
                return Results.Conflict(new { message = "This username is already used. Please choose another username." });

            // The form asks for one full name, so we keep it in FirstName and leave the rest empty.
            var user = new User
            {
                FirstName = fullName,
                UserName = userName,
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
        // Body: { userName, password }
        app.MapPost("/api/auth/login", async (LoginRequest request, AppDbContext db) =>
        {
            string userName = (request.UserName ?? "").Trim().ToLowerInvariant();
            string password = request.Password ?? "";

            User? user = await db.Users.FirstOrDefaultAsync(u => u.UserName == userName);

            if (user is null || !PasswordHasher.Verify(password, user.Password))
                return Results.Json(new { message = "Wrong username or password." }, statusCode: 401);

            return Results.Ok(ToLoginResponse(user));
        });
    }

    // What the pages get back: who you are and which side to open.
    private static object ToLoginResponse(User user) => new
    {
        userId = user.UserId,
        fullName = user.FullName,
        userName = user.UserName,
        role = user.Role
    };

    public record RegisterRequest(string? FullName, string? UserName, string? Password);
    public record LoginRequest(string? UserName, string? Password);
}
