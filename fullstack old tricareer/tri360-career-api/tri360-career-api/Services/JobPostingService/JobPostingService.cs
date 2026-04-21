using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.Extensions.Configuration;
using Quizback.Models;

namespace Quizback.Services
{
    public class JobPostingService : IJobPostingService
    {
        private readonly TriCareerContext _quizDbContext;
        private readonly string _connectionString;
        
        public JobPostingService(TriCareerContext context, IConfiguration configuration)
        {
            _quizDbContext = context;
            _connectionString = configuration.GetConnectionString("ConnectionString")!;
        }

        public async Task AddJobPosting(JobPosting jobPosting)
        {
            await using var transaction = await _quizDbContext.Database.BeginTransactionAsync();
            try
            {
                if (jobPosting == null)
                    throw new ArgumentNullException(nameof(jobPosting));

                await _quizDbContext.JobPostings.AddAsync(jobPosting);
                await _quizDbContext.SaveChangesAsync();
                await transaction.CommitAsync();
            }
            catch (Exception e)
            {
                await transaction.RollbackAsync();
                var exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "JobPostingService", "AddJobPosting");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw new ApplicationException("Error adding job posting.", e);
            }
        }

        public async Task DeleteJobPosting(int Id)
        {
            await using var transaction = await _quizDbContext.Database.BeginTransactionAsync();
            try
            {
                var jobPosting = await _quizDbContext.JobPostings.FindAsync(Id);
                if (jobPosting == null)
                    throw new KeyNotFoundException($"JobPosting with ID {Id} not found.");

                _quizDbContext.JobPostings.Remove(jobPosting);
                await _quizDbContext.SaveChangesAsync();
                await transaction.CommitAsync();
            }
            catch (Exception e)
            {
                await transaction.RollbackAsync();
                var exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "JobPostingService", "DeleteJobPosting");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw new ApplicationException("Error deleting job posting.", e);
            }
        }

        public async Task<JobPosting?> GetJobPostingByID(int Id)
        {
            try
            {
                return await _quizDbContext.JobPostings.FirstOrDefaultAsync(u => u.JobPostingId == Id);
            }
            catch (Exception e)
            {
                var exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "JobPostingService", "GetJobPostingByID");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw new ApplicationException("Error getting job posting by ID.", e);
            }
        }

        public async Task<List<JobPosting>?> GetJobPostings()
        {
            try
            {
                return await _quizDbContext.JobPostings.ToListAsync();
            }
            catch (Exception e)
            {
                var exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "JobPostingService", "GetJobPostings");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw new ApplicationException("Error getting job postings.", e);
            }
        }

        public async Task<JobPosting?> UpdateJobPosting(JobPosting jobPosting)
        {
            await using var transaction = await _quizDbContext.Database.BeginTransactionAsync();
            try
            {
                if (jobPosting == null)
                    throw new ArgumentNullException(nameof(jobPosting));

                _quizDbContext.JobPostings.Update(jobPosting);
                await _quizDbContext.SaveChangesAsync();
                await transaction.CommitAsync();
                return jobPosting;
            }
            catch (Exception e)
            {
                await transaction.RollbackAsync();
                var exceptionDb = ExceptionCatch.CreateNewInstanceForExceptionDb(e, "JobPostingService", "UpdateJobPosting");
                ExceptionCatch.InsertDataException(_connectionString, exceptionDb);
                throw new ApplicationException("Error updating job posting.", e);
            }
        }
    }
}
