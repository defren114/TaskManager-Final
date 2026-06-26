using System.Text.Json;
using backend.Models;

namespace backend.Services;

public class JsonTaskService : ITaskService
{
    private readonly string _filePath = Path.Combine(Directory.GetCurrentDirectory(), "Data", "tasks.json");
    private List<TaskItem> _tasks = new();

    public JsonTaskService()
    {
        EnsureDataFile();
        LoadTasks();
    }

    private void EnsureDataFile()
    {
        var dir = Path.GetDirectoryName(_filePath);
        if (!string.IsNullOrEmpty(dir) && !Directory.Exists(dir))
            Directory.CreateDirectory(dir);
        if (!File.Exists(_filePath))
            File.WriteAllText(_filePath, "[]");
    }

    private void LoadTasks()
    {
        var json = File.ReadAllText(_filePath);
        _tasks = JsonSerializer.Deserialize<List<TaskItem>>(json) ?? new();
    }

    private void SaveTasks() => 
        File.WriteAllText(_filePath, JsonSerializer.Serialize(_tasks, new JsonSerializerOptions { WriteIndented = true }));

    public IEnumerable<TaskItem> GetAll() => _tasks;
    
    public TaskItem? GetById(int id) => _tasks.FirstOrDefault(t => t.Id == id);
    
    public TaskItem Create(TaskItem task)
    {
        task.Id = _tasks.Count > 0 ? _tasks.Max(t => t.Id) + 1 : 1;
        _tasks.Add(task);
        SaveTasks();
        return task;
    }
    
    public TaskItem? Update(int id, TaskItem updated)
    {
        var task = GetById(id);
        if (task is null) return null;
        task.Title = updated.Title;
        task.Description = updated.Description;
        task.Priority = updated.Priority;
        task.Status = updated.Status;
        task.Deadline = updated.Deadline;
        SaveTasks();
        return task;
    }
    
    public bool Delete(int id)
    {
        var task = GetById(id);
        if (task is null) return false;
        _tasks.Remove(task);
        SaveTasks();
        return true;
    }
}