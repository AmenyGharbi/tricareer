
using QuizBack.Dto;


namespace Quizback.Services
{
    public class SessionService : ISessionService
    {

        private readonly TriCareerContext _dbContext;
        private readonly string _connectionString;

        public SessionService(TriCareerContext dbContext, IConfiguration configuration, IJWtService jWtService)
        {
            _dbContext = dbContext;
            _connectionString = configuration.GetConnectionString("ConnectionString")!;
        }

        public async Task<List<Session>?> GetAllSessions()
        {
            List<Session> sessions = new List<Session>();
            try
            {
                 sessions = await _dbContext.Sessions
                   
                    .Select(s=>  new Session()
                    {
                        ApplicationId= s.ApplicationId,                     
                        CreatedAt=s.CreatedAt,
                        EncryptedSessinId= s.EncryptedSessinId,
                        Examn=s.Examn,
                        ExamnId=s.ExamnId,
                        ExpiresAt=s.ExpiresAt,
                        RecruitementProcess = _dbContext.RecruitementProcesses.Select(r => new RecruitementProcess()
                        {
                            IdStatus = r.IdStatus,
                            IdPositionNavigation = r.IdPositionNavigation,
                            IdPosition = r.IdPosition,
                            Final = r.Final,
                            EvaNote = r.EvaNote,
                            IdStatusNavigation = r.IdStatusNavigation,
                            Application=r.Application,
                            ApplicationId=r.ApplicationId,
                            DataEva= r.DataEva,
                            User=r.User,    
                            UserId=r.UserId,
                            RecruitementProcessId=r.RecruitementProcessId,
                            DatePlanification=r.DatePlanification,

                        }).Where(r => r.RecruitementProcessId == s.RecruitementProcessId).SingleOrDefault(),
                        RecruitementProcessId=s.RecruitementProcessId,
                        SessionId  =s.SessionId,
                        SessionState = s.SessionState
                    }).GroupBy(d => d.RecruitementProcessId).Select(x=> x.OrderByDescending(y=> y.SessionId).First())

                    .ToListAsync();


                //_dbContext.RecruitementProcesses.Select(r => new RecruitementProcess()
                //{
                //    IdStatus = r.IdStatus,
                //    IdPositionNavigation = r.IdPositionNavigation,
                //    IdPosition = r.IdPosition,
                //    Final = r.Final,
                //    EvaNote = r.EvaNote,
                //    IdStatusNavigation = r.IdStatusNavigation,

                //}).Where(r => r.RecruitementProcessId == s.RecruitementProcessId).SingleOrDefault();

                return sessions;
            }
            catch (Exception ex)
            {
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(ex, "SessionService", "GetAllExamen");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                return sessions; // Remarque : Vous devrez peut-être ajuster cela pour gérer correctement l'exception dans votre application.
            }
        }


        public async Task<Session?> GetSessionById(string encrptsessionId)
        {
            try
            {
                Session? session = await _dbContext.Sessions
                    .FirstOrDefaultAsync(e => e.EncryptedSessinId == encrptsessionId);
                if (session == null)
                {
                    return null;
                };
                return session;
            }
            catch (Exception ex)
            {
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(ex, "SessionService", "GetExamenById");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                return null;
            }
        }


        public async Task<string> AddSession(SessionDto session)
        {
            await using IDbContextTransaction transaction = _dbContext.Database.BeginTransaction();
            try
            {
                if (session == null) throw new ArgumentNullException(nameof(session));
                Application? app = await _dbContext.Applications.FirstOrDefaultAsync(x => x.ApplicationId == session.ApplicationId);

                if (app == null)
                {
                    throw new Exception("Application Does Not Exist");
                }

                var sessiondata = new Session
                {
                    EncryptedSessinId = null,
                    ExamnId = session.ExamanId,
                    ApplicationId = session.ApplicationId,
                    CreatedAt = DateTime.UtcNow,
                    ExpiresAt = DateTime.UtcNow.AddDays(1),
                    
                };
                _dbContext.Sessions.Add(sessiondata);
                await _dbContext.SaveChangesAsync();

                var cryptedID = Crytage.Crypt(sessiondata.SessionId.ToString());

                sessiondata.EncryptedSessinId = cryptedID;

                _dbContext.Sessions.Update(sessiondata);
                await _dbContext.SaveChangesAsync();

                await transaction.CommitAsync();

                var sessionLink = $"http://127.0.0.1:5173/test/{cryptedID}";

                return sessionLink;

            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(ex, "SessionService", "AddExaman");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw; // Remarque : Vous devrez peut-être ajuster cela pour gérer correctement l'exception dans votre application.
            }
        }


        public async Task<bool?> PutSession(Session session)
        {
            await using IDbContextTransaction transaction = _dbContext.Database.BeginTransaction();
            try
            {
                if (session == null) return false;
                _dbContext.Sessions.Update(session);
                await _dbContext.SaveChangesAsync();
                await transaction.CommitAsync();
                return true;

            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(ex, "SessionService", "AddExaman");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                return false;
            }
        }
        public async Task<Session?> GetSessionByIdApp(int AppId)
        {
            try
            {
                Session? session = await _dbContext.Sessions
                    .FirstOrDefaultAsync(s => s.ApplicationId == AppId);

                if (session == null)
                    throw new Exception("Application Does Not Exist");
                else
                    return session;
            }
            catch (Exception e)
            {

                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "RoleService", "GetRoleByID");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw;
            }
        }


        public async Task<SessionSectionDto> GetResponseDetailWithScoreByIdSession(string IdSession)
        {
            try
            {
                SessionSectionDto sessionSectionDto =  new SessionSectionDto();
                Session? session = await _dbContext.Sessions.Where(x => x.EncryptedSessinId == IdSession).FirstOrDefaultAsync();
                if (session == null) return null;


                List<int?> lIdq = await _dbContext.DetailsExamen.Where(x => x.IdExaman == session.ExamnId)
                                    .Select(x => x.IdQuestion).ToListAsync();
                List<int?> lIds = await _dbContext.Questions.Where(x => lIdq.Contains(x.IdQuestion))
                                    .Select(x => x.IdSection).Distinct().ToListAsync();

                //List<Section> sections = await _dbContext.Sections.Where(x => lIds.Contains(x.IdSection) == true && x.Active == true)
                //                    .Include(x => x.Questions).ThenInclude(x => x.Answers)
                //                    .ToListAsync();


                List<Section>  sections = await _dbContext.Sections.Where(x => lIds.Contains(x.IdSection) == true && x.Active == true)
                     .Select(x => new Section()
                     {
                         Active = x.Active,
                         Competance = x.Competance,
                         IdSection = x.IdSection,
                         NameSection = x.NameSection,
                         Questions = x.Questions.Select(x=> new Question() { 
                            IdLevel= x.IdLevel,
                            Active = x.Active,
                            Answers = x.Answers,
                            IdSection= x.IdSection,
                            Barem= x.Barem,
                            Durée= x.Durée,
                            IdQuestion= x.IdQuestion,
                            NameQuestion= x.NameQuestion,   
                            Score= x.Score,
                            TimeReponse= x.TimeReponse,
                            IdLevelNavigation  = x.IdLevelNavigation,                          
                         }).ToList(),   
                         User = x.User,
                         UserId = x.UserId,                       
                     }).ToListAsync();



                foreach (Section s in sections)
                {
                    foreach (Question q in s.Questions)
                    {
                        ReponseValue? rv = await _dbContext.ReponseValues.Where(x => x.IdQuestion == q.IdQuestion && x.IdSession == session.SessionId)
                            .Select(x=> new ReponseValue()
                            {
                                Answered = x.Answered,
                                IdReponse= x.IdReponse,
                                                     
                                IdQuestion=x.IdQuestion,                            
                                ReponseDetails= x.ReponseDetails.Select(x=> new ReponseDetail(){ 
                                   Id=x.Id,
                                   IdAnswers=x.IdAnswers,
                                   IdReponseValue=x.IdReponseValue,
                                   Value = x.Value
                                }).ToList(),
                                TimeReponse=x.TimeReponse,
                                
                            }).FirstOrDefaultAsync();
                        if (rv != null)
                        {
                            q.TimeReponse = rv.TimeReponse;
                            if (rv.ReponseDetails.Count == 0)
                            {
                                q.Score = "0";
                            }
                            int nbCorrect = q.Answers.Where(x => x.IsCorrect == 1).Count();
                            decimal coef = decimal.Parse(q.Barem!);
                            decimal noteCorrect =   coef/ nbCorrect;
                            int isInCorrect = 0;
                            int isCorrect = 0;
                            foreach (Answer a in q.Answers)
                            {
                                ReponseDetail rdCorrect = new ReponseDetail();
                                ReponseDetail rdInCorrect = new ReponseDetail();
                                if (a.IsCorrect == 1)
                                {
                                    rdCorrect = rv.ReponseDetails.FirstOrDefault(x => x.IdAnswers == a.Id);
                                    if (rdCorrect != null)
                                    {
                                        a.Value = rdCorrect.Value;
                                        isCorrect++;                                     
                                    }
                                    else
                                    {
                                        a.Value = "false";
                                    }
                                   
                                }
                                if (a.IsCorrect == 0)
                                {
                                    rdInCorrect = rv.ReponseDetails.FirstOrDefault(x => x.IdAnswers == a.Id);
                                    if (rdInCorrect != null) 
                                    {
                                        a.Value = rdInCorrect.Value;
                                        isInCorrect++;
                                    }
                                    else
                                    {
                                        a.Value = "false";
                                    }
                                }
                                if (rdCorrect ==null && rdInCorrect == null)
                                {
                                    a.Value = "false";
                                }
                            }
                       
                            if (isCorrect > isInCorrect)
                            {
                                //q.Score = (noteCorrect * (isCorrect - isInCorrect) / int.Parse(q.Barem!)).ToString();
                                q.Score = (noteCorrect * (isCorrect - isInCorrect)).ToString();
                                //if (isCorrect == nbCorrect)
                                //{
                                //    q.Score = q.Barem;
                                //}
                            }
                            if (isCorrect <= isInCorrect)
                            {
                                q.Score = "0";
                            }


                        }

                    }
                }

                sessionSectionDto.LSection = sections;
                sessionSectionDto.SessionId = session.SessionId;

                return sessionSectionDto;
            }
            catch (Exception ex)
            {
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(ex, "SectionService", "GetSectionDisponibleByIdExaman");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                // Gérer l'exception selon vos besoins
                throw; // Vous pouvez choisir de relancer l'exception ici ou de la gérer différemment
            }
        }

        public async Task<List<SessionDetailDto>> GetSessionAllByIdApp(int RecruitementProcessId)
        {
            List<SessionDetailDto> sessionDetailDtos = new List<SessionDetailDto>();
            try
            {
          
                var  lsessions = await _dbContext.Sessions
                         .Where(s => s.RecruitementProcessId == RecruitementProcessId && s.SessionState == true)
                         .Select(x => new Session()
                         {
                             SessionId = x.SessionId,
                             ApplicationId = x.ApplicationId,
                             SessionState = x.SessionState,                          
                             CreatedAt = x.CreatedAt,
                             EncryptedSessinId = x.EncryptedSessinId,
                             ExamnId = x.ExamnId,
                             Examn = x.Examn,
                             ExpiresAt = x.ExpiresAt,
                             RecruitementProcess = x.RecruitementProcess,
                             RecruitementProcessId = x.RecruitementProcessId,

                         })
                         .OrderByDescending(s => s.CreatedAt)
                         .ToListAsync();

                foreach(Session session in lsessions) 
                {
                    List<int?> lIdq = await _dbContext.DetailsExamen.Where(x => x.IdExaman == session.ExamnId)
                                    .Select(x => x.IdQuestion).ToListAsync();
                    List<Question> lqs = await _dbContext.Questions.Where(x => lIdq.Contains(x.IdQuestion))
                         .Select(x => new Question()
                         {
                             IdLevel = x.IdLevel,
                             Active = x.Active,
                             Answers = x.Answers,
                             IdSection = x.IdSection,
                             Barem = x.Barem,
                             Durée = x.Durée,
                             IdQuestion = x.IdQuestion,
                             NameQuestion = x.NameQuestion,
                             Score = x.Score,
                             TimeReponse = x.TimeReponse,
                             IdLevelNavigation = x.IdLevelNavigation,
                         })
                        .ToListAsync();

                    foreach (Question q in lqs)
                    {
                        ReponseValue? rv = await _dbContext.ReponseValues.Where(x => x.IdQuestion == q.IdQuestion && x.IdSession == session.SessionId)
                            .Select(x => new ReponseValue()
                            {
                                Answered = x.Answered,
                                IdReponse = x.IdReponse,
                               
                                IdQuestion = x.IdQuestion,
                                ReponseDetails = x.ReponseDetails.Select(x => new ReponseDetail()
                                {
                                    Id = x.Id,
                                    IdAnswers = x.IdAnswers,
                                    IdReponseValue = x.IdReponseValue,
                                    Value = x.Value
                                }).ToList(),
                                TimeReponse = x.TimeReponse,

                            }).FirstOrDefaultAsync();
                        if (rv != null)
                        {
                            q.TimeReponse = rv.TimeReponse;
                            if (rv.ReponseDetails.Count == 0)
                            {
                                q.Score = "0";
                            }
                            int nbCorrect = q.Answers.Where(x => x.IsCorrect == 1).Count();
                            decimal coef = decimal.Parse(q.Barem!);
                            decimal noteCorrect = 0;
                             if (nbCorrect >0) noteCorrect = coef / nbCorrect;
                            int isInCorrect = 0;
                            int isCorrect = 0;
                            foreach (Answer a in q.Answers)
                            {
                                ReponseDetail rdCorrect = new ReponseDetail();
                                ReponseDetail rdInCorrect = new ReponseDetail();
                                if (a.IsCorrect == 1)
                                {
                                    rdCorrect = rv.ReponseDetails.FirstOrDefault(x => x.IdAnswers == a.Id);
                                    if (rdCorrect != null)
                                    {

                                        isCorrect++;
                                    }
                                }
                                if (a.IsCorrect == 0)
                                {
                                    rdInCorrect = rv.ReponseDetails.FirstOrDefault(x => x.IdAnswers == a.Id);
                                    if (rdInCorrect != null)
                                    {
                                        isInCorrect++;
                                    }
                                }
                            }

                            if (isCorrect > isInCorrect)
                            {
                                q.Score = (noteCorrect * (isCorrect - isInCorrect)).ToString();
                            }
                            if (isCorrect <= isInCorrect)
                            {
                                q.Score = "0";
                            }


                        }

                    }

                   


                    SessionDetailDto SessionDetailDto = new SessionDetailDto();
                    SessionDetailDto.Session = session;
                    SessionDetailDto.TotalBarem = lqs.Sum(x => int.Parse(x.Barem!));
                    SessionDetailDto.Totalduree = lqs.Sum(x => (caluculateInfromString(x.Durée!)));
                    SessionDetailDto.timeReponse = lqs.Sum(x => (int) x.TimeReponse!);
                    SessionDetailDto.score = lqs.Sum(x => decimal.Parse(x.Score!));

                    sessionDetailDtos.Add(SessionDetailDto);

                }

                return sessionDetailDtos;
                    
            }
            catch (Exception e) 
            {
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "RoleService", "GetRoleByID");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                return sessionDetailDtos;
            }
        }

        public int caluculateInfromString(string infromString)
        {
            //Regex.Replace(dirty, "[^A-Za-z0-9 ]", "");
            string trimdure = infromString.Replace("m", "").Replace("s", "");
            List<string> ls =  trimdure.Split(':').ToList();
            int res = 0;
            if (ls.Count > 1)
            {
                res = int.Parse(ls[0] )* 60 + int.Parse( ls[1]);

            }else if (ls.Count == 1) {
                res =  int.Parse(ls[1]);
            }
         
            return res;
        }


        

        public async Task<string> AddNewSessionForSameRecProcess(Session session)
        {
            await using IDbContextTransaction transaction = _dbContext.Database.BeginTransaction();
            try
            {
                if (session == null) return "";

                Session? dbSession = await _dbContext.Sessions.FindAsync(session.SessionId);

                dbSession.SessionState = true;
                _dbContext.Sessions.Update(dbSession);
                await _dbContext.SaveChangesAsync();

                var sessiondata = new Session
                {
                    EncryptedSessinId = null,
                    ExamnId = session.ExamnId,
                    CreatedAt = DateTime.UtcNow,
                    ExpiresAt = DateTime.UtcNow.AddDays(1),
                    RecruitementProcessId =  session.RecruitementProcessId,
                    SessionState = false
                    

                };
                _dbContext.Sessions.Add(sessiondata);
                await _dbContext.SaveChangesAsync();

                var cryptedID = Crytage.Crypt(sessiondata.SessionId.ToString());
                sessiondata.EncryptedSessinId = cryptedID;

                _dbContext.Sessions.Update(sessiondata);
                await _dbContext.SaveChangesAsync();
                await transaction.CommitAsync();

                return  "Your session Link : http://localhost:5173/test/" + sessiondata.EncryptedSessinId;
         
            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(ex, "SessionService", "AddExaman");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                return "";
            }
        }


    }

}
