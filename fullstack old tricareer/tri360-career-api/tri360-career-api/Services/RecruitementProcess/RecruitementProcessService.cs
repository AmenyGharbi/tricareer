using Microsoft.EntityFrameworkCore;
using Quizback.Models;
using QuizBack.Dto;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Quizback.Services
{
    public class RecruitementProcessService : IRecruitementProcessService
    {
        private readonly TriCareerContext _quizDbContext;
        private readonly string _connectionString;

        public RecruitementProcessService(TriCareerContext context, IConfiguration configuration)
        {
            _quizDbContext = context;
            _connectionString = configuration.GetConnectionString("ConnectionString")!;
        }

        public async Task<string> AddRecruitementProcess(recruitementProcessWithIdExamen RpIde)
        {
            await using IDbContextTransaction transaction = _quizDbContext.Database.BeginTransaction();
            try
            {
                string EncryptedSessinId = "";
                if (RpIde == null)
                {
                    // Gérer la situation où le processus de recrutement est nul
                    return "";
                }

                RecruitementProcess recruitementProcess = new RecruitementProcess();
                recruitementProcess = RpIde.recruitementProcess;
                await _quizDbContext.RecruitementProcesses.AddAsync(recruitementProcess);
                await _quizDbContext.SaveChangesAsync();

                //add process

                if (RpIde.IdExamen != null && RpIde.IdExamen != 0)
                {

                    var sessiondata = new Session
                    {
                        EncryptedSessinId = null,
                        ExamnId = RpIde.IdExamen,
                        ApplicationId = null,
                        CreatedAt = DateTime.UtcNow,
                        ExpiresAt = DateTime.UtcNow.AddDays(1),
                        RecruitementProcessId = recruitementProcess.RecruitementProcessId,
                        SessionState = false 

                    };
                    _quizDbContext.Sessions.Add(sessiondata);
                    await _quizDbContext.SaveChangesAsync();
                    EncryptedSessinId = Crytage.Crypt(sessiondata.SessionId.ToString());
                    sessiondata.EncryptedSessinId = EncryptedSessinId;
                    await _quizDbContext.SaveChangesAsync();

                }

                await transaction.CommitAsync();
                return EncryptedSessinId.ToString();
            }
            catch (Exception e)
            {
                await transaction.RollbackAsync();
                // Gérer l'exception et enregistrer les détails dans la base de données
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "RecruitementProcessService", "AddRecruitementProcess");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                return "";
            }
        }
        public async Task DeleteRecruitementProcess(int Id)
        {
            await using IDbContextTransaction transaction = _quizDbContext.Database.BeginTransaction();
            try
            {
                RecruitementProcess? recruitementProcess = await _quizDbContext.RecruitementProcesses.FindAsync(Id);
                if (recruitementProcess != null)
                {
                    _quizDbContext.RecruitementProcesses.Remove(recruitementProcess);
                    await _quizDbContext.SaveChangesAsync();
                    await transaction.CommitAsync();
                }
            }
            catch (Exception e)
            {
                await transaction.RollbackAsync();
                // Gérer l'exception et enregistrer les détails dans la base de données
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "RecruitementProcessService", "DeleteRecruitementProcess");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw;
            }
        }

        public async Task UpdateRecruitementProcess(RecruitementProcess RecruitementProcess)
        {
            await using IDbContextTransaction transaction = _quizDbContext.Database.BeginTransaction();
            try
            {
                if (RecruitementProcess != null)
                {
                    _quizDbContext.RecruitementProcesses.Update(RecruitementProcess);
                    await _quizDbContext.SaveChangesAsync();
                    await transaction.CommitAsync();
                }
            }
            catch (Exception e)
            {
                await transaction.RollbackAsync();
                // Gérer l'exception et enregistrer les détails dans la base de données
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "RecruitementProcessService", "UpdateRecruitementProcess");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw;
            }
        }

        public async Task<RecruitementProcess?> GetRecruitementProcessByID(int Id)
        {
            try
            {
                RecruitementProcess? recruitementProcess = new RecruitementProcess();
                recruitementProcess = await _quizDbContext.RecruitementProcesses
                    //.Include(c => c.Comments)
                    .Include(a => a.User)
                    .Include(l => l.Application)
                    .Include(n => n.Timelines)
                    //.Include(c => c.Comments)
                    .FirstOrDefaultAsync(u => u.RecruitementProcessId == Id);

                //recruitementProcess = await _quizDbContext.RecruitementProcesses.FindAsync(Id);
                //recruitementProcess!.IdStatusNavigation = await _quizDbContext.Statuses.FindAsync(recruitementProcess.IdStatus);

                return recruitementProcess;
            }
            catch (Exception e)
            {
                // Gérer l'exception et enregistrer les détails dans la base de données
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "RecruitementProcessService", "GetRecruitementProcessByID");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw;
            }
        }
        public async Task<List<RecruitementProcess>?> GetRecruitementProcessByApplicationID(int idApplication)
        {
            try
            {


                return await _quizDbContext.RecruitementProcesses
                    .Include(a => a.User)
                    .Include(l => l.Application)
                    .Include(n => n.IdPositionNavigation)
                    .Include(n => n.IdStatusNavigation)

                    .Where(u => u.ApplicationId == idApplication).ToListAsync();
            }
            catch (Exception e)
            {
                // Gérer l'exception et enregistrer les détails dans la base de données
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "RecruitementProcessService", "GetRecruitementProcessByID");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw;
            }
        }
        public async Task<List<RecruitementProcess>?> GetRecruitementProcessByAppId(int appId)
        {
            try
            {
               

                List<RecruitementProcess> lrecruitementProcess = new List<RecruitementProcess>();
                lrecruitementProcess = await _quizDbContext.RecruitementProcesses
                    .Where(u => u.ApplicationId == appId)
                    .Select(x => new RecruitementProcess()
                {
                    RecruitementProcessId = x.RecruitementProcessId,
                    ApplicationId = x.ApplicationId,
                    Application = x.Application,
                    IdPositionNavigation = x.IdPositionNavigation,
                    IdStatusNavigation = x.IdStatusNavigation,
                    User = x.User,
                    DatePlanification = x.DatePlanification,
                    IdPosition = x.IdPosition,
                    IdStatus = x.IdStatus,
                    UserId = x.UserId,


                }).ToListAsync();

               
                //recruitementProcess =  await _quizDbContext.RecruitementProcesses
                //   .Include(x => x.IdPositionNavigation)
                //   .Include(x => x.IdStatusNavigation)
                //   .Include(x => x.Application)
                //   .Include(x => x.Comments)
                //   .Include(x => x.IdStatusNavigation)
                //   .Include(x => x.Timelines)
                //   .Include(x => x.User)
                //  
                //   .ToListAsync();

                return lrecruitementProcess;
            }
            catch (Exception e)
            {
                // Gérer l'exception et enregistrer les détails dans la base de données
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "RecruitementProcessService", "GetRecruitementProcessByAppId");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw;
            }
        }
        public async Task<List<RecruitementProcess>?> GetRecruitementProcesss()
        {
            try
            {
                List<RecruitementProcess> lrecruitementProcess = new List<RecruitementProcess>();
                lrecruitementProcess = await _quizDbContext.RecruitementProcesses
                    .Where(x => x.DatePlanification.HasValue)
                    .OrderByDescending(x => x.DatePlanification.Value.Date == DateTime.Today) // Met les processus d'aujourd'hui en premier
                    .ThenBy(x => x.DatePlanification) // Trie les autres processus par date de planification
                    .Select(x => new RecruitementProcess()
                    {
                        RecruitementProcessId = x.RecruitementProcessId,
                        ApplicationId = x.ApplicationId,
                        Application = x.Application,
                        IdPositionNavigation = x.IdPositionNavigation,
                        IdStatusNavigation = x.IdStatusNavigation,
                        User = x.User,
                        DatePlanification = x.DatePlanification,
                        IdPosition = x.IdPosition,
                        IdStatus = x.IdStatus,
                        UserId = x.UserId,
                        Sessions = x.Sessions
                    })
                    .ToListAsync();

                return lrecruitementProcess;
            }
            catch (Exception e)
            {
                // Gérer l'exception et enregistrer les détails dans la base de données
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "RecruitementProcessService", "GetRecruitementProcesss");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw;
            }
        }
        public async Task<List<RecruitementProcess>?> GetDataDashboard()
        {
            try
            {
                // Logique pour récupérer les données du tableau de bord
                return null; // Retourner null pour l'exemple
            }
            catch (Exception e)
            {
                // Gérer l'exception et enregistrer les détails dans la base de données
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "RecruitementProcessService", "GetDataDashboard");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw;
            }
        }
        async Task<RecruitementProcess?> IRecruitementProcessService.GetRecruitementProcessByUserId(int userId, int status)
        {
            try
            {
                return await _quizDbContext.RecruitementProcesses
                    .Include(x => x.IdPositionNavigation)
                    .Include(x => x.IdStatusNavigation)
                    .Include(x => x.Application)
                    //.Include(x => x.Comments)
                    .Include(x => x.IdStatusNavigation)
                    .Include(x => x.Timelines)
                    .Include(x => x.User)
                    .Where(u => u.UserId == userId && u.IdStatus == status)
                    .FirstOrDefaultAsync();
            }
            catch (Exception e)
            {
                // Gérer l'exception et enregistrer les détails dans la base de données
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "RecruitementProcessService", "GetRecruitementProcessByUserId");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw;
            }
        }
        public async Task<RecruitementProcess?> UpdateRecruitementProcessstatut(UpdateStatusDto UpdateStatusDto)
        {
            await using IDbContextTransaction transaction = _quizDbContext.Database.BeginTransaction();
            try
            {
                RecruitementProcess? recruitementProcess = await _quizDbContext.RecruitementProcesses.FindAsync(UpdateStatusDto.RecId);
                if (recruitementProcess != null)
                {
                    recruitementProcess.IdStatus = UpdateStatusDto.Status;
                    recruitementProcess.Final = UpdateStatusDto.Final;
                    _quizDbContext.RecruitementProcesses.Update(recruitementProcess);
                    await _quizDbContext.SaveChangesAsync();
                    await transaction.CommitAsync();
                }
                return recruitementProcess;
            }
            catch (Exception e)
            {
                await transaction.RollbackAsync();
                // Handle the exception and save details to the database
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "RecruitementProcessService", "UpdateRecruitementProcessstatut");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw;
            }
        }
        public async Task<RecruitementProcess?> GetLastRecruitementProcessStatusByIDApp(int Id)
        {
            await using var transaction = _quizDbContext.Database.BeginTransaction();
            try
            {
                RecruitementProcess? rec = await _quizDbContext.RecruitementProcesses
                .Where(R => R.ApplicationId == Id)
                .OrderByDescending(x => x.RecruitementProcessId)
                .FirstOrDefaultAsync();

                return rec;
                
            }
            catch (System.Exception)
            {
                
                throw;
            }
            
        }
        public async Task EditDateRecProcess(RecProcessDTO RecruitementProcess)
        {
            using var transaction =_quizDbContext.Database.BeginTransaction();

            try
            {
                if(RecruitementProcess == null){
                    throw new Exception("null value");
                }

                RecruitementProcess? rec = await _quizDbContext.RecruitementProcesses.FirstOrDefaultAsync(r => r.RecruitementProcessId == RecruitementProcess.RecruitementProcessId);
                
                if(rec == null){
                    throw new Exception("null rec process");
                }

                rec.DatePlanification = RecruitementProcess.DatePlanification;

                _quizDbContext.RecruitementProcesses.Update(rec);
                await _quizDbContext.SaveChangesAsync();
                await transaction.CommitAsync();
            }
            catch (Exception e)
            {
                
                throw new Exception("error : " + e);
            }
        }
    }
}