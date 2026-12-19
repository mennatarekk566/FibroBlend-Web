namespace FibroBlend.Api.Entities;

// The result of analysing one examination.
public class AnalysisResult
{
    public int ResultId { get; set; }
    public DateOnly Date { get; set; }

    public int ExamId { get; set; }
    public ExaminationResult ExaminationResult { get; set; } = null!;

    public ConfidenceResult? ConfidenceResult { get; set; }
    public StageResult? StageResult { get; set; }
    public ICollection<MedicalReport> MedicalReports { get; set; } = new List<MedicalReport>();
}
