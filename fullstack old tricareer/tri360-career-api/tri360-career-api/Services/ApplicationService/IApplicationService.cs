
using QuizBack.Dto;

namespace Quizback.Services
{
    public interface IApplicationService
    {
        Task<List<AppliDto>?> GetAllApplications();
        Task<List<Application>?> GetApplications(int state);
        Task<List<ApplicationByState>?> GetApplicationsProcess(int state);
        Task<List<Application>?> GetApplicationsSansRecrutement();
        Task<Application?> GetApplicationSansRecrutementById(int applicationId);
        Task<Application?> GetApplicationByID(int Id);
        Task AddApplication(Application application);
        Task AddApplicationWithAiResult(AppWithAiResultDto application);
        Task DeleteApplication(int Id);
        Task<Application?> UpdatetApplication(Application application);
        Task<Application?> ActionsAcceptRefuse(Actions actions);
        
        Task<Application?> UpdateApplicationState(int applicationId, int newState); // Ajouter cette méthode
    }
}
