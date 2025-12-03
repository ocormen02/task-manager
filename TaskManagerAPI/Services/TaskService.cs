using TaskManager.Models;

namespace TaskManager.Services
{
    public class TaskService : ITaskService
    {
        private static List<MyTask> _tasks = new List<MyTask>
        {
            new MyTask { Id = 1, Title = "Complete project documentation", Completed = false },
            new MyTask { Id = 2, Title = "Review code changes", Completed = true },
            new MyTask { Id = 3, Title = "Prepare presentation", Completed = false },
            new MyTask { Id = 4, Title = "Update dependencies", Completed = true },
            new MyTask { Id = 5, Title = "Write unit tests", Completed = false }
        };

        private static int _nextId = 6;

        public Task<IEnumerable<MyTask>> GetAllTasks()
        {
            return Task.FromResult<IEnumerable<MyTask>>(_tasks);
        }

        public Task AddTask(MyTask task)
        {
            task.Id = _nextId++;
            _tasks.Add(task);
            return Task.CompletedTask;
        }

        public Task<bool> MarkTaskAsCompleted(int id)
        {
            var task = _tasks.FirstOrDefault(t => t.Id == id);
            if (task != null && !task.Completed)
            {
                task.Completed = true;
                return Task.FromResult(true);
            }
            return Task.FromResult(false);
        }
    }
}
