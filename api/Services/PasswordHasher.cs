using System.Security.Cryptography;

namespace FibroBlend.Api.Services;

// Turns a password into a hash we can store, and checks a password against it.
// We never store the password itself.
public static class PasswordHasher
{
    private const int SaltSize = 16;      // random bytes added to every password
    private const int KeySize = 32;       // size of the hash
    private const int Iterations = 100_000;

    // Returns "salt.hash", both in Base64.
    public static string Hash(string password)
    {
        byte[] salt = RandomNumberGenerator.GetBytes(SaltSize);
        byte[] hash = Rfc2898DeriveBytes.Pbkdf2(password, salt, Iterations, HashAlgorithmName.SHA256, KeySize);
        return Convert.ToBase64String(salt) + "." + Convert.ToBase64String(hash);
    }

    // True when the password matches the stored hash.
    public static bool Verify(string password, string stored)
    {
        string[] parts = stored.Split('.');
        if (parts.Length != 2) return false;

        byte[] salt = Convert.FromBase64String(parts[0]);
        byte[] expected = Convert.FromBase64String(parts[1]);
        byte[] actual = Rfc2898DeriveBytes.Pbkdf2(password, salt, Iterations, HashAlgorithmName.SHA256, KeySize);

        // FixedTimeEquals avoids leaking information through how long the check takes.
        return CryptographicOperations.FixedTimeEquals(actual, expected);
    }
}
