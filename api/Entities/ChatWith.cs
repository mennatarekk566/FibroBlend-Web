namespace FibroBlend.Api.Entities;

// Links a chat message to the patient and the doctor who exchanged it.
public class ChatWith
{
    public int PatientId { get; set; }
    public Patient Patient { get; set; } = null!;

    public int PhysicianId { get; set; }
    public Physician Physician { get; set; } = null!;

    public int MessageId { get; set; }
    public ChatMessage ChatMessage { get; set; } = null!;

    // "Patient" or "Doctor": who wrote this message.
    public string Sender_Role { get; set; } = "Patient";
}
