namespace FibroBlend.Api.Entities;

// One examination: the laboratory values and the ultrasound image the patient entered.
public class ExaminationResult
{
    public int ExamId { get; set; }

    public int Alt { get; set; }
    public int Ast { get; set; }
    public decimal Albumin { get; set; }
    public decimal Bilirubin { get; set; }
    public int PlateletCount { get; set; }

    // Where the uploaded ultrasound image is stored.
    public string? ImagePath { get; set; }

    // "Waiting for doctor review" or "Reviewed".
    public string Status { get; set; } = "Waiting for doctor review";

    public int PatientId { get; set; }
    public Patient Patient { get; set; } = null!;

    public AnalysisResult? AnalysisResult { get; set; }
}
