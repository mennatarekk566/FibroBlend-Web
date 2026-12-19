namespace FibroBlend.Api.Entities;

// The report built from one analysis result. It starts as a draft and the
// doctor reviews it, adds notes and sets the case status.
public class MedicalReport
{
    public int ReportId { get; set; }

    // "Waiting for doctor review" or "Reviewed".
    public string ReportStatus { get; set; } = "Waiting for doctor review";

    public string? DoctorNotes { get; set; }

    // "Stable", "Needs follow-up" or "Critical". Set by the doctor.
    public string? Case_Status { get; set; }

    public DateOnly? Report_Date { get; set; }
    public string? Report_Text { get; set; }

    public int ResultId { get; set; }
    public AnalysisResult AnalysisResult { get; set; } = null!;

    public ICollection<Reviews> Reviews { get; set; } = new List<Reviews>();
}
