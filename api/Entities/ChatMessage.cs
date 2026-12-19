namespace FibroBlend.Api.Entities;

// The text of one chat message.
public class ChatMessage
{
    public int MessageId { get; set; }

    public DateOnly Date { get; set; }
    public TimeOnly Time { get; set; }
    public string MessageText { get; set; } = "";

    public ChatWith? ChatWith { get; set; }
}
