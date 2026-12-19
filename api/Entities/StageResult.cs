namespace FibroBlend.Api.Entities;

// The estimated fibrosis stage: F0, F1, F2, F3 or F4.
public class StageResult
{
    public int ResultId { get; set; }
    public AnalysisResult AnalysisResult { get; set; } = null!;

    public string DL_Stage { get; set; } = "";
}
