using FibroBlend.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace FibroBlend.Api.Data;

// The database. One DbSet per table in the ERD.
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Patient> Patients => Set<Patient>();
    public DbSet<Physician> Physicians => Set<Physician>();
    public DbSet<Follows> Follows => Set<Follows>();
    public DbSet<ChatMessage> ChatMessages => Set<ChatMessage>();
    public DbSet<ChatWith> ChatWiths => Set<ChatWith>();
    public DbSet<Reviews> Reviews => Set<Reviews>();
    public DbSet<MedicalReport> MedicalReports => Set<MedicalReport>();
    public DbSet<ExaminationResult> ExaminationResults => Set<ExaminationResult>();
    public DbSet<AnalysisResult> AnalysisResults => Set<AnalysisResult>();
    public DbSet<ConfidenceResult> ConfidenceResults => Set<ConfidenceResult>();
    public DbSet<StageResult> StageResults => Set<StageResult>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // User: the user name is the login, so it must be unique.
        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(u => u.UserId);
            entity.Property(u => u.UserName).HasMaxLength(50).IsRequired();
            entity.HasIndex(u => u.UserName).IsUnique();
            entity.Property(u => u.Email).HasMaxLength(120).IsRequired();
            entity.HasIndex(u => u.Email).IsUnique();
            entity.Property(u => u.Password).HasMaxLength(200).IsRequired();
            entity.Property(u => u.Role).HasMaxLength(20).IsRequired();
        });

        // One user has at most one patient row and at most one physician row.
        modelBuilder.Entity<Patient>(entity =>
        {
            entity.HasKey(p => p.PatientId);
            entity.HasOne(p => p.User).WithOne(u => u.Patient)
                  .HasForeignKey<Patient>(p => p.UserId)
                  .OnDelete(DeleteBehavior.Cascade);
            entity.HasIndex(p => p.UserId).IsUnique();
        });

        modelBuilder.Entity<Physician>(entity =>
        {
            entity.HasKey(p => p.PhysicianId);
            entity.HasOne(p => p.User).WithOne(u => u.Physician)
                  .HasForeignKey<Physician>(p => p.UserId)
                  .OnDelete(DeleteBehavior.Cascade);
            entity.HasIndex(p => p.UserId).IsUnique();
        });

        // Follows: the pair (patient, doctor) is the key.
        modelBuilder.Entity<Follows>(entity =>
        {
            entity.HasKey(f => new { f.PatientId, f.PhysicianId });
            entity.HasOne(f => f.Patient).WithMany(p => p.Following)
                  .HasForeignKey(f => f.PatientId).OnDelete(DeleteBehavior.Restrict);
            entity.HasOne(f => f.Physician).WithMany(p => p.Patients)
                  .HasForeignKey(f => f.PhysicianId).OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<ChatMessage>(entity =>
        {
            entity.HasKey(m => m.MessageId);
            entity.Property(m => m.MessageText).HasMaxLength(2000).IsRequired();
        });

        // Chat_With: which patient and doctor exchanged the message, and who wrote it.
        modelBuilder.Entity<ChatWith>(entity =>
        {
            entity.HasKey(c => new { c.PatientId, c.PhysicianId, c.MessageId });
            entity.HasOne(c => c.Patient).WithMany()
                  .HasForeignKey(c => c.PatientId).OnDelete(DeleteBehavior.Restrict);
            entity.HasOne(c => c.Physician).WithMany()
                  .HasForeignKey(c => c.PhysicianId).OnDelete(DeleteBehavior.Restrict);
            entity.HasOne(c => c.ChatMessage).WithOne(m => m.ChatWith)
                  .HasForeignKey<ChatWith>(c => c.MessageId).OnDelete(DeleteBehavior.Cascade);
            entity.Property(c => c.Sender_Role).HasMaxLength(20).IsRequired();
        });

        // ExaminationResult: one patient has many examinations.
        modelBuilder.Entity<ExaminationResult>(entity =>
        {
            entity.HasKey(e => e.ExamId);
            entity.Property(e => e.Albumin).HasPrecision(4, 2);
            entity.Property(e => e.Bilirubin).HasPrecision(4, 2);
            entity.HasOne(e => e.Patient).WithMany(p => p.Examinations)
                  .HasForeignKey(e => e.PatientId).OnDelete(DeleteBehavior.Cascade);
        });

        // AnalysisResult: one result for one examination.
        modelBuilder.Entity<AnalysisResult>(entity =>
        {
            entity.HasKey(r => r.ResultId);
            entity.HasOne(r => r.ExaminationResult).WithOne(e => e.AnalysisResult)
                  .HasForeignKey<AnalysisResult>(r => r.ExamId).OnDelete(DeleteBehavior.Cascade);
            entity.HasIndex(r => r.ExamId).IsUnique();
        });

        // ConfidenceResult and StageResult share the result's id as their key.
        modelBuilder.Entity<ConfidenceResult>(entity =>
        {
            entity.HasKey(c => c.ResultId);
            entity.Property(c => c.DL_Confidence).HasPrecision(4, 3);
            entity.HasOne(c => c.AnalysisResult).WithOne(r => r.ConfidenceResult)
                  .HasForeignKey<ConfidenceResult>(c => c.ResultId).OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<StageResult>(entity =>
        {
            entity.HasKey(s => s.ResultId);
            entity.Property(s => s.DL_Stage).HasMaxLength(2).IsRequired();
            entity.HasOne(s => s.AnalysisResult).WithOne(r => r.StageResult)
                  .HasForeignKey<StageResult>(s => s.ResultId).OnDelete(DeleteBehavior.Cascade);
        });

        // MedicalReport: many reports can be written for one result over time.
        modelBuilder.Entity<MedicalReport>(entity =>
        {
            entity.HasKey(r => r.ReportId);
            entity.Property(r => r.ReportStatus).HasMaxLength(40).IsRequired();
            entity.HasOne(r => r.AnalysisResult).WithMany(a => a.MedicalReports)
                  .HasForeignKey(r => r.ResultId).OnDelete(DeleteBehavior.Cascade);
        });

        // Reviews: the pair (doctor, report) is the key.
        modelBuilder.Entity<Reviews>(entity =>
        {
            entity.HasKey(r => new { r.PhysicianId, r.ReportId });
            entity.HasOne(r => r.Physician).WithMany()
                  .HasForeignKey(r => r.PhysicianId).OnDelete(DeleteBehavior.Restrict);
            entity.HasOne(r => r.MedicalReport).WithMany(m => m.Reviews)
                  .HasForeignKey(r => r.ReportId).OnDelete(DeleteBehavior.Cascade);
        });
    }
}
