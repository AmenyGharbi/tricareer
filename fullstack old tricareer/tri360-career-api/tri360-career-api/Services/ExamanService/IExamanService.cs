namespace Quizback.Services
{
    public interface IExamanService
    {
        Task<List<Examan>?> GetAllExamen();
        Task<Examan?> GetExamanById(int examanId);
        Task AddExaman(Examan examan);
        Task UpdateExaman(Examan examan);

        Task ExamanDisactivated(int examanId);
        Task ExamanActivated(int examanId);
        Task DeleteExaman(int examanId);
    }
}
