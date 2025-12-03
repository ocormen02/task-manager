using TaskManager.Models;

namespace TaskManager.Services
{
    public interface ITaskService
    {
        Task<IEnumerable<MyTask>> GetAllTasks();
        Task AddTask(MyTask task);
        Task<bool> MarkTaskAsCompleted(int id);
    }
}
