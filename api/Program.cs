using FibroBlend.Api.Data;
using FibroBlend.Api.Endpoints;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// The database connection string comes from appsettings.json.
string connectionString = builder.Configuration.GetConnectionString("Default")
    ?? throw new InvalidOperationException("Connection string 'Default' is missing in appsettings.json.");

builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlServer(connectionString));

var app = builder.Build();

// On every start: bring the database up to date, then add the demo data
// if the database is still empty.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.Migrate();
    DbSeeder.Seed(db);
}

// The React site is built into wwwroot and served as plain files.
app.UseDefaultFiles();
app.UseStaticFiles();

// Any address that is not a file and not an API call opens the React app,
// so links like /patient/overview work when someone reloads the page.
app.MapFallbackToFile("index.html");

// The small API: register and login only.
app.MapAuthEndpoints();

app.Run();
