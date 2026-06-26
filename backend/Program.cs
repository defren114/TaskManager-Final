using backend.Models;
using backend.Services;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
});

builder.Services.AddSingleton<ITaskService, JsonTaskService>();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowFrontend");

app.MapGet("/", () => Results.Text("<!DOCTYPE html><html><head><title>API</title></head><body><h1>Task Manager API</h1></body></html>", "text/html"));

app.MapGet("/api/tasks", (ITaskService service) => Results.Ok(service.GetAll()));

app.MapGet("/api/tasks/{id:int}", (int id, ITaskService service) => 
    service.GetById(id) is var task && task is not null ? Results.Ok(task) : Results.NotFound(new { message = "Задача не найдена" }));

app.MapPost("/api/tasks", (TaskItem task, ITaskService service) =>
{
    if (string.IsNullOrWhiteSpace(task.Title))
        return Results.BadRequest(new { message = "Название обязательно" });
    var created = service.Create(task);
    return Results.Created($"/api/tasks/{created.Id}", created);
});

app.MapPut("/api/tasks/{id:int}", (int id, TaskItem updated, ITaskService service) =>
{
    var result = service.Update(id, updated);
    return result is not null ? Results.Ok(result) : Results.NotFound(new { message = "Задача не найдена" });
});

app.MapDelete("/api/tasks/{id:int}", (int id, ITaskService service) =>
{
    var deleted = service.Delete(id);
    return deleted ? Results.NoContent() : Results.NotFound(new { message = "Задача не найдена" });
});

app.Run();