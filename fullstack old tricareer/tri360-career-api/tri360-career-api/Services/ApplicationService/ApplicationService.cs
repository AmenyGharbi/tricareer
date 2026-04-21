using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;
using QuizBack.Dto;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Quizback.Services
{
    public class ApplicationService : IApplicationService
    {
        private readonly TriCareerContext _quizDbContext;
        private readonly string _connectionString;

        public ApplicationService(TriCareerContext context, IConfiguration configuration)
        {
            _quizDbContext = context;
            _connectionString = configuration.GetConnectionString("ConnectionString");
        }

        // Implémentation des méthodes de l'interface IApplicationService

        public async Task AddApplication(Application application)
        {
            await using IDbContextTransaction transaction = _quizDbContext.Database.BeginTransaction();
            try
            {
                if (application == null)
                    return;

                await _quizDbContext.Applications.AddAsync(application);
                await _quizDbContext.SaveChangesAsync();

                DateTime localDate = DateTime.Now;

                var hist = new HistoriqueApplication
                {
                    IdApplication = application.ApplicationId,
                    IdState = application.IdState,
                    // JobPosting = application.JobPostingId ,
                    DateHist = localDate
                };

                _quizDbContext.Add(hist);
                await _quizDbContext.SaveChangesAsync();
                await transaction.CommitAsync();
            }
            catch (Exception e)
            {
                await transaction.RollbackAsync();
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "ApplicationService", "AddApplication");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw new ApplicationException("Erreur d'ajout d'application.", e);
            }
        }

        public async Task DeleteApplication(int Id)
        {
            await using IDbContextTransaction transaction = _quizDbContext.Database.BeginTransaction();
            try
            {
                Application? application = await _quizDbContext.Applications.FindAsync(Id);
                if (application == null)
                    return;

                _quizDbContext.Applications.Remove(application);
                await _quizDbContext.SaveChangesAsync();
                await transaction.CommitAsync();
            }
            catch (Exception e)
            {
                await transaction.RollbackAsync();
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "ApplicationService", "DeleteApplication");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw new ApplicationException("Erreur de suppression d'application.", e);
            }
        }

        public async Task<Application?> UpdatetApplication(Application application)
        {
            await using IDbContextTransaction transaction = _quizDbContext.Database.BeginTransaction();
            try
            {
                if (application == null)
                    return null;

                _quizDbContext.Applications.Update(application);
                await _quizDbContext.SaveChangesAsync();
                await transaction.CommitAsync();

                return application;
            }
            catch (Exception e)
            {
                await transaction.RollbackAsync();
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "ApplicationService", "UpdatetApplication");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw new ApplicationException("Erreur de mise à jour d'application.", e);
            }
        }

        public async Task<Application?> GetApplicationByID(int applicationId)
        {
            try
            {
                return await _quizDbContext.Applications
                .Select(a => new Application
                {
                    ApplicationId = a.ApplicationId,
                    ApplicationDate = a.ApplicationDate,
                    CvPath = a.CvPath,
                    Email = a.Email,
                    IdState = a.IdState,
                    JobPostingId = a.JobPostingId,
                    UserId = a.UserId,
                    PhoneNumber = a.PhoneNumber,
                    NameApplication = a.NameApplication,
                    JobPosting = a.JobPosting != null ? new JobPosting()
                    {
                        JobPostingId = a.JobPosting.JobPostingId,
                        PositionTitle = a.JobPosting.PositionTitle,
                        ApplicationDeadline = a.JobPosting.ApplicationDeadline,
                        DatePosted = a.JobPosting.DatePosted,
                        Description = a.JobPosting.Description,
                        Location = a.JobPosting.Location,
                        Requirements = a.JobPosting.Requirements
                    } : null,
                    RecruitementProcesses = a.RecruitementProcesses.Select(r => new RecruitementProcess()
                    {
                        RecruitementProcessId = r.RecruitementProcessId,
                        DatePlanification = r.DatePlanification,
                        ApplicationId = r.ApplicationId,
                        EvaCommentaire = r.EvaCommentaire,
                        EvaNote = r.EvaNote,
                        DataEva = r.DataEva,    
                     

                        Deadline = r.Deadline,
                        LastUpdateDate = r.LastUpdateDate,
                        UserId = r.UserId,
                        IdPosition = r.IdPosition,
                        IdStatus = r.IdStatus,
                        IdPositionNavigation = r.IdPositionNavigation != null ? new Pipline()
                        {
                            Id = r.IdPositionNavigation.Id,
                            NamePipline = r.IdPositionNavigation.NamePipline,
                            Active = r.IdPositionNavigation.Active
                        }
                        : null,
                        IdStatusNavigation = r.IdStatusNavigation != null ? new Status()
                        {
                            IdStatus = r.IdStatusNavigation.IdStatus,
                            NameStatus = r.IdStatusNavigation.NameStatus,
                            ColorS = r.IdStatusNavigation.ColorS
                        } : null,
                        Comments = r.Comments.Select(c => new Comment()
                        {
                            Id = c.Id,                      
                            RecruitementProcessId = c.RecruitementProcessId,
                            Text = c.Text
                        }).ToList(),

                        User = r.User != null ? new User()
                        {
                            UserId = r.User.UserId,
                            Adresse = r.User.Adresse,
                            Email = r.User.Email,
                            Etat = r.User.Etat,
                            Name = r.User.Name,
                            Password = r.User.Password,
                            Prename = r.User.Prename,
                            RoleId = r.User.RoleId,
                            Telephone = r.User.Telephone,
                        } : null,
                    }).ToList(),
                    User = a.User != null ? new User()
                    {
                        UserId = a.User.UserId,
                        Adresse = a.User.Adresse,
                        Email = a.User.Email,
                        Etat = a.User.Etat,
                        Name = a.User.Name,
                        Password = a.User.Password,
                        Prename = a.User.Prename,
                        RoleId = a.User.RoleId,
                        Telephone = a.User.Telephone,
                    } : null
                }).FirstOrDefaultAsync(u => u.ApplicationId == applicationId);
            }
            catch (Exception e)
            {
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "ApplicationService", "GetApplicationByID");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw new ApplicationException("Erreur lors de la récupération de l'application par ID.", e);
            }
        }

        public async Task<List<Application>?> GetApplications(int state)
        {
            try
            {
                return await _quizDbContext.Applications

                    .Include(a => a.User)
                    .Include(a => a.RecruitementProcesses)
                    .ThenInclude(rp => rp.IdPositionNavigation)
                    .Include(a => a.JobPosting)
                    .Where(a => a.JobPosting != null && a.IdState == state)
                    .ToListAsync();
            }
            catch (Exception e)
            {
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "ApplicationService", "GetApplications");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw new ApplicationException("Erreur lors de la récupération des applications.", e);
            }
        }

        // public async Task<List<ApplicationByState>?> GetApplicationsProcess(int state)
        // {
        //     try
        //     {   
        //         List<ApplicationByState> ListapplicationByState = new List<ApplicationByState>();

        //         var listApplications = await _quizDbContext.Applications.Where(x=> x.State == state)
        //         .Select(x => new Application(){
        //             ApplicationId =  x.ApplicationId,
        //             JobPostingId =  x.JobPostingId,
        //             ApplicationDate =  x.ApplicationDate,
        //             NameApplication = x.NameApplication,
        //             UserId =  x.UserId,
        //             State =  x.State,
        //             JobPosting =  x.JobPosting,
        //         }).ToListAsync();
        //         foreach(Application application in listApplications){
        //             if(application != null){
        //             ApplicationByState ? applicationByStatenew = new ApplicationByState();
        //             applicationByStatenew!.Application = application  ;
        //             applicationByStatenew!.RecruitementProcesses =  await 
        //                 _quizDbContext.RecruitementProcesses
        //                 .Select(x=> new RecruitementProcess(){
        //                     RecruitementProcessId = x.RecruitementProcessId,
        //                     DatePlanification = x.DatePlanification,
        //                     ApplicationId = x.ApplicationId,
        //                     UserId = x.UserId,
        //                     IdPosition = x.IdPosition,
        //                     IdStatus = x.IdStatus,
        //                     Note = x.Note,
        //                     LastUpdateDate = x.LastUpdateDate,  
        //                 })
        //                 .Where(x=> x.ApplicationId == application.ApplicationId)
        //                 .OrderByDescending(x => x.LastUpdateDate)//LastUpdateDate
        //                 .FirstOrDefaultAsync();
        //             applicationByStatenew.Status = await _quizDbContext.Statuses.FindAsync( applicationByStatenew.RecruitementProcesses!.IdStatus);
        //             applicationByStatenew.Position = await _quizDbContext.Pipline.FindAsync( applicationByStatenew.RecruitementProcesses!.IdPosition);
        //                 ListapplicationByState.Add(applicationByStatenew);
        //             }
        //         }

        //         return ListapplicationByState;
        //     } 
        //     catch (Exception e)
        //     {
        //         ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "ApplicationService", "GetApplications");
        //         ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
        //         throw new ApplicationException("Erreur lors de la récupération des applications.", e);
        //     }
        // }



        public async Task<List<Application>?> GetApplicationsSansRecrutement()
        {
            try
            {
                return await _quizDbContext.Applications
                    .Include(u => u.User)
                    .Include(a => a.JobPosting)
                    .Include(u => u.RecruitementProcesses).ThenInclude(x => x.IdPositionNavigation)
                    .Include(d => d.RecruitementProcesses).ThenInclude(x => x.IdStatusNavigation)
                    .ToListAsync();
            }
            catch (Exception e)
            {
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "ApplicationService", "GetApplicationsSansRecrutement");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw new ApplicationException("Erreur lors de la récupération des applications sans recrutement.", e);
            }
        }

        public async Task<Application?> GetApplicationSansRecrutementById(int id)
        {
            try
            {
                return await _quizDbContext.Applications
                    .Include(u => u.User)
                    .Include(a => a.JobPosting)
                    .Include(u => u.RecruitementProcesses).ThenInclude(x => x.IdPositionNavigation)
                    .Include(d => d.RecruitementProcesses).ThenInclude(x => x.IdStatusNavigation)
                    .FirstOrDefaultAsync();
            }
            catch (Exception e)
            {
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "ApplicationService", "GetApplicationSansRecrutementById");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw new ApplicationException("Erreur lors de la récupération de l'application sans recrutement par ID.", e);
            }
        }

        public async Task<Application?> ActionsAcceptRefuse(Actions actions)
        {
            await using IDbContextTransaction transaction = _quizDbContext.Database.BeginTransaction();
            try
            {
                if (actions.idApp == 0)
                    return null;

                Application? application = await _quizDbContext.Applications.Where(x => x.ApplicationId == actions.idApp).FirstOrDefaultAsync();
                RecruitementProcess? recruitementProcess = await _quizDbContext.RecruitementProcesses.Where(x => x.ApplicationId == actions.idApp && x.IdPosition == 1).FirstOrDefaultAsync();

                await _quizDbContext.SaveChangesAsync();
                await transaction.CommitAsync();

                return application;
            }
            catch (Exception e)
            {
                await transaction.RollbackAsync();
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "ApplicationService", "UpdatetApplication");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw new ApplicationException("Erreur de mise à jour d'application.", e);
            }
        }
        public async Task<Application?> UpdateApplicationState(int applicationId, int newState)
        {
            await using IDbContextTransaction transaction = _quizDbContext.Database.BeginTransaction();
            try
            {
                Application? application = await _quizDbContext.Applications.FindAsync(applicationId);
                if (application == null)
                    return null;
                application.IdState = newState; // Mettre à jour l'état de l'application
                _quizDbContext.Applications.Update(application);
                await _quizDbContext.SaveChangesAsync();
                if (newState == 2)
                {
                    RecruitementProcess recruitementProcess = new RecruitementProcess();
                    recruitementProcess.ApplicationId = application.ApplicationId;
                    recruitementProcess.IdPosition = 1006;
                    recruitementProcess.IdStatus = 3;
                    await _quizDbContext.RecruitementProcesses.AddAsync(recruitementProcess);
                    await _quizDbContext.SaveChangesAsync();
                }

                await transaction.CommitAsync();

                return application;
            }
            catch (Exception e)
            {
                await transaction.RollbackAsync();
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "ApplicationService", "UpdateApplicationState");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw new ApplicationException("Erreur de mise à jour de l'état de l'application.", e);
            }
        }

        public Task<List<ApplicationByState>?> GetApplicationsProcess(int state)
        {
            throw new NotImplementedException();
        }

        public async Task<List<AppliDto>?> GetAllApplications()
        {
            await using var transaction = _quizDbContext.Database.BeginTransaction();
            try
            {
                List<Application> Apps = await _quizDbContext.Applications
                .Select(a => new Application
                {
                    ApplicationId = a.ApplicationId,
                    ApplicationDate = a.ApplicationDate,
                    CvPath = a.CvPath,
                    Email = a.Email,
                    IdState = a.IdState,
                    JobPostingId = a.JobPostingId,
                    UserId = a.UserId,
                    PhoneNumber = a.PhoneNumber,
                    NameApplication = a.NameApplication,
                    JobPosting = a.JobPosting != null ? new JobPosting()
                    {
                        JobPostingId = a.JobPosting.JobPostingId,
                        PositionTitle = a.JobPosting.PositionTitle,
                        ApplicationDeadline = a.JobPosting.ApplicationDeadline,
                        DatePosted = a.JobPosting.DatePosted,
                        Description = a.JobPosting.Description,
                        Location = a.JobPosting.Location,
                        Requirements = a.JobPosting.Requirements
                    } : null,
                    RecruitementProcesses = a.RecruitementProcesses.Select(r => new RecruitementProcess()
                    {
                        RecruitementProcessId = r.RecruitementProcessId,
                        DatePlanification = r.DatePlanification,
                        ApplicationId = r.ApplicationId,
                        EvaCommentaire = r.EvaCommentaire,
                        EvaNote = r.EvaNote,
                        DataEva = r.DataEva,
                        Deadline = r.Deadline,
                        LastUpdateDate = r.LastUpdateDate,
                        UserId = r.UserId,
                        IdPosition = r.IdPosition,
                        IdStatus = r.IdStatus,
                        Final=r.Final,
                    }).ToList()
                })
                .ToListAsync();

                if (Apps == null) return null;

                List<AppliDto> AppApplication = new List<AppliDto>();

                foreach (var appli in Apps)
                {
                    var newappliObject = new AppliDto
                    {
                        ApplicationId = appli.ApplicationId,
                        JobPostingId = appli.JobPostingId,
                        NameApplication = appli.NameApplication,
                        ApplicationDate = appli.ApplicationDate,
                        UserId = appli.UserId,
                        PhoneNumber = appli.PhoneNumber,
                        Email = appli.Email,
                        CvPath = appli.CvPath,
                        IdState = appli.IdState,
                        HistoriqueApplications = appli.HistoriqueApplications,
                        IdStateNavigation = appli.IdStateNavigation,
                        JobPosting = appli.JobPosting,
                        RecruitementProcesses = appli.RecruitementProcesses,
                    
                        User = appli.User
                    };

                    RecruitementProcess? RP = await _quizDbContext.RecruitementProcesses
                    .Where(r => r.ApplicationId == appli.ApplicationId)
                    .OrderByDescending(o => o.RecruitementProcessId)
                    .Select(r => new RecruitementProcess()
                    {
                        RecruitementProcessId = r.RecruitementProcessId,
                        DatePlanification = r.DatePlanification,
                        ApplicationId = r.ApplicationId,
                        EvaCommentaire = r.EvaCommentaire,
                        EvaNote = r.EvaNote,
                        DataEva = r.DataEva,
                        Deadline = r.Deadline,
                        LastUpdateDate = r.LastUpdateDate,
                        UserId = r.UserId,
                        IdPosition = r.IdPosition,
                        IdStatus = r.IdStatus,
                        Final= r.Final,
                        IdPositionNavigation = r.IdPositionNavigation != null ? new Pipline()
                        {
                            Id = r.IdPositionNavigation.Id,
                            NamePipline  = r.IdPositionNavigation.NamePipline,
                            Active = r.IdPositionNavigation.Active
                        }
                        : null
                    })
                    .FirstOrDefaultAsync();

                    if (RP != null)
                    {
                        Status? lstatus = await _quizDbContext.Statuses
                        .Where(s => s.IdStatus == RP!.IdStatus)
                        .FirstOrDefaultAsync();

                        if (lstatus != null)
                        {
                            newappliObject.LastStatus = lstatus;
                            newappliObject.RecProcess = RP;
                        }
                    }

                    AppApplication.Add(newappliObject);

                }

                return AppApplication;
            }
            catch (Exception e)
            {

                throw new Exception("error", e);
            }
        }

        public async Task AddApplicationWithAiResult(AppWithAiResultDto application)
        {
            if (application == null)
            {
                throw new ArgumentNullException(nameof(application), "Application data cannot be null.");
            }

            await using var transaction = await _quizDbContext.Database.BeginTransactionAsync();
            try
            {
                var appli = new Application
                {
                    JobPostingId = application.AppData.JobPostingId,
                    ApplicationDate = application.AppData.ApplicationDate,
                    UserId = application.AppData.UserId,
                    IdState = application.AppData.IdState,
                    CvPath = application.AppData.CvPath,
                    NameApplication = application.AppData.NameApplication,
                    Email = application.AppData.Email,
                    PhoneNumber = application.AppData.PhoneNumber,
                };

                await _quizDbContext.Applications.AddAsync(appli);
                await _quizDbContext.SaveChangesAsync();

                var hist = new HistoriqueApplication
                {
                    IdApplication = appli.ApplicationId,
                    IdState = appli.IdState,
                    DateHist = DateTime.Now
                };

                await _quizDbContext.HistoriqueApplications.AddAsync(hist);
                await _quizDbContext.SaveChangesAsync();

                var aiRes = new AiResult
                {
                    ApplicationId = appli.ApplicationId,
                    Result = application.AiData.Result
                };

                await _quizDbContext.AiResults.AddAsync(aiRes);
                await _quizDbContext.SaveChangesAsync();

                await transaction.CommitAsync();
            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

    }
}
