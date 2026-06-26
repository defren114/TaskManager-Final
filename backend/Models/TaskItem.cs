namespace backend.Models;

public class TaskItem
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public Priority Priority { get; set; } = Priority.Medium;
    public TaskStatus Status { get; set; } = TaskStatus.Todo;
    public DateTime? Deadline { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.Now;
}

public enum Priority { Low, Medium, High }
public enum TaskStatus { Todo, InProgress, Done }