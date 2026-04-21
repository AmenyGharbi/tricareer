using QuizBack.Dto;

namespace Quizback.Services
{
    public interface ISessionService
    {
        Task<List<Session>?> GetAllSessions();
        Task<Session?> GetSessionById(string encrptsessionId);
        Task<Session?> GetSessionByIdApp(int AppId);
        Task<string> AddSession(SessionDto session);
        Task<bool?> PutSession(Session session);
        Task<SessionSectionDto> GetResponseDetailWithScoreByIdSession(string IdSession);
        Task<List<SessionDetailDto>> GetSessionAllByIdApp(int RecruitementProcessId);

        Task<string> AddNewSessionForSameRecProcess(Session session);

    }
}
