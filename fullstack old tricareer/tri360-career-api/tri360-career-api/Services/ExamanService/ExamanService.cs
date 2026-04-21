namespace Quizback.Services
{
    public class ExamanService : IExamanService
    {
        private readonly TriCareerContext _dbContext;
        private readonly string _connectionString;

        public ExamanService(TriCareerContext dbContext, IConfiguration configuration)
        {
            _dbContext = dbContext;
            _connectionString = configuration.GetConnectionString("ConnectionString")!;
        }

        public async Task<List<Examan>?> GetAllExamen()
        {
            try
            {
                List<Examan> examens = await _dbContext.Examen.Where(ex => ex.Active == true)
                    .Include(e => e.User)
                    .Include(s => s.DetailsExamen)
                    .ToListAsync();
                return examens;
            }
            catch (Exception ex)
            {
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(ex, "ExamanService", "GetAllExamen");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw; // Remarque : Vous devrez peut-être ajuster cela pour gérer correctement l'exception dans votre application.
            }
        }


       public async Task<Examan?> GetExamanById(int examanId)
        {
    try
    {
        Examan? examan = await _dbContext.Examen
            .Include(e => e.User)
            .FirstOrDefaultAsync(e => e.IdExaman == examanId);

        return examan;
    }
            catch (Exception ex)
            {
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(ex, "ExamanService", "GetExamenById");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw; // Remarque : Vous devrez peut-être ajuster cela pour gérer correctement l'exception dans votre application.
            }
        }


        public async Task AddExaman(Examan examan)
        {
            await using IDbContextTransaction transaction = _dbContext.Database.BeginTransaction();
            try
            {
                if (examan == null) throw new ArgumentNullException(nameof(examan));

                _dbContext.Examen.Add(examan);
                await _dbContext.SaveChangesAsync();
                await transaction.CommitAsync();
            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(ex, "ExamanService", "AddExaman");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw; // Remarque : Vous devrez peut-être ajuster cela pour gérer correctement l'exception dans votre application.
            }
        }

        public async Task UpdateExaman(Examan examan)
        {
            await using IDbContextTransaction transaction = _dbContext.Database.BeginTransaction();
            try
            {
                if (examan == null) throw new ArgumentNullException(nameof(examan));

                _dbContext.Examen.Update(examan);
                await _dbContext.SaveChangesAsync();
                await transaction.CommitAsync();
            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(ex, "ExamanService", "UpdateExaman");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw; // Remarque : Vous devrez peut-être ajuster cela pour gérer correctement l'exception dans votre application.
            }
        }

        public async Task DeleteExaman(int examanId)
        {
            await using IDbContextTransaction transaction = _dbContext.Database.BeginTransaction();
            try
            {
                Examan? examan = await _dbContext.Examen.FindAsync(examanId);
                if (examan == null) throw new InvalidOperationException("Examan non trouvé.");

                examan.Active = true;
                _dbContext.Examen.Remove(examan);
                await _dbContext.SaveChangesAsync();

                await transaction.CommitAsync();
            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(ex, "ExamanService", "DeleteExaman");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw; // Remarque : Vous devrez peut-être ajuster cela pour gérer correctement l'exception dans votre application.
            }
        }

        public async Task ExamanDisactivated(int examanId)
        {
            await using IDbContextTransaction transaction = _dbContext.Database.BeginTransaction();
            try
            {
                if (examanId == 0) throw new InvalidOperationException("Examan non trouvé.");

                Examan? examan = await _dbContext.Examen.FindAsync(examanId);
                if (examan == null) throw new InvalidOperationException("Examan non trouvé.");

                examan.Active = false;
                _dbContext.Examen.Update(examan);
                await _dbContext.SaveChangesAsync();
                await transaction.CommitAsync();
            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(ex, "ExamanService", "ExamanDisactivated");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw; // Remarque : Vous devrez peut-être ajuster cela pour gérer correctement l'exception dans votre application.
            }
        }

        public async Task ExamanActivated(int examanId)
        {
            await using IDbContextTransaction transaction = _dbContext.Database.BeginTransaction();
            try
            {
                if (examanId == 0) throw new InvalidOperationException("Examan non trouvé.");

                Examan? examan = await _dbContext.Examen.FindAsync(examanId);
                if (examan == null) throw new InvalidOperationException("Examan non trouvé.");

                examan.Active = true;
                _dbContext.Examen.Update(examan);
                await _dbContext.SaveChangesAsync();
                await transaction.CommitAsync();
            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                ExceptionDb exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(ex, "ExamanService", "ExamanActivated");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw; // Remarque : Vous devrez peut-être ajuster cela pour gérer correctement l'exception dans votre application.
            }
        }
    }
}
