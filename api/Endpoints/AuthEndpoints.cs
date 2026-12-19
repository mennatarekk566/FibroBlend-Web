using FibroBlend.Api.Data;
using FibroBlend.Api.Entities;
using FibroBlend.Api.Services;
using Microsoft.EntityFrameworkCore;

namespace FibroBlend.Api.Endpoints;

// The one thing the pages need from the server: log in.
// Accounts are created by the demo data (Data/DbSeeder.cs), not from the site.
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
}
