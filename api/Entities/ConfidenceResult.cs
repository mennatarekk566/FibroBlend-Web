namespace FibroBlend.Api.Entities;

// How sure the analysis is, between 0 and 1.
public class ConfidenceResult
{
    public int ResultId { get; set; }
    public AnalysisResult AnalysisResult { get; set; } = null!;

    public decimal DL_Confidence { get; set; }
}
