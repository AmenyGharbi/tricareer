using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Quizback.Services
{
    public class QuestionService : IQuestionService
    {
        private readonly TriCareerContext _dbContext;
        private readonly string _connectionString;

        public QuestionService(TriCareerContext dbContext, IConfiguration configuration)
        {
            _dbContext = dbContext;
            _connectionString = configuration.GetConnectionString("ConnectionString")!;
        }

        public async Task<List<Question>?> GetAllQuestions()
        {
            try
            {
                List<Question> questions = await _dbContext.Questions.Where(q => q.Active == true)
                    .Include(s => s.DetailsExamen)
                    .Include(s => s.ReponseValues)
                    .Include(s => s.Answers)
                    .Include(s => s.IdLevelNavigation)
                    .ToListAsync();

                return questions;
            }
            catch
            {
                return null;
            }
        }


        public async Task<Question?> GetQuestionById(int questionId)
        {
            try
            {
                Question? Quest = await _dbContext.Questions
                    .Include(A => A.Answers)
                    .FirstOrDefaultAsync(q => q.IdQuestion == questionId);

                return Quest;
            }
            catch
            {
                return null;
            }
        }

        public async Task AddQuestion(Question question)
        {
            await using var transaction = _dbContext.Database.BeginTransaction();
            try
            {
                _dbContext.Questions.Add(question);
                await _dbContext.SaveChangesAsync();
                await transaction.CommitAsync();
            }
            catch
            {
                await transaction.RollbackAsync();
            }
        }

        public async Task<Question?> AddQuestionWithAnswers(QuestionsAnswers questionsAnswers)
        {
            await using var transaction = _dbContext.Database.BeginTransaction();
            try
            {
                if (questionsAnswers == null) return null;

                var question = new Question
                {
                    Active = true,
                    NameQuestion = questionsAnswers.Question?.NameQuestion,
                    Durée = questionsAnswers.Question?.Durée,
                    Score = questionsAnswers.Question?.Score,
                    IdSection = questionsAnswers.Question?.IdSection,
                    IdLevel = questionsAnswers.Question?.IdLevel
                };

                _dbContext.Add(question);
                await _dbContext.SaveChangesAsync();

                if (questionsAnswers.Answers != null)
                {
                    foreach (var item in questionsAnswers.Answers)
                    {
                        var answer = new Answer
                        {
                            IsCorrect = item.IsCorrect,
                            Label = item.Label,
                            Name = item.Name,
                            Type = item.Type,
                            IdQuestion = question.IdQuestion
                        };

                        _dbContext.Add(answer);
                    }
                }

                await _dbContext.SaveChangesAsync();
                await transaction.CommitAsync();

                return question;
            }
            catch
            {
                await transaction.RollbackAsync();
                return null;
            }
        }

        public async Task UpdateQuestion(Question question)
        {
            await using var transaction = _dbContext.Database.BeginTransaction();
            try
            {
                _dbContext.Questions.Update(question);
                await _dbContext.SaveChangesAsync();
                await transaction.CommitAsync();
            }
            catch
            {
                await transaction.RollbackAsync();
            }
        }

        public async Task DeleteQuestion(int questionId)
        {
            await using var transaction = _dbContext.Database.BeginTransaction();
            try
            {
                var question = await _dbContext.Questions.FindAsync(questionId);
                if (question != null)
                {
                    _dbContext.Questions.Remove(question);
                    await _dbContext.SaveChangesAsync();
                }
                await transaction.CommitAsync();
            }
            catch
            {
                await transaction.RollbackAsync();
            }
        }

        public async Task QuestionDisactivated(int questionId)
        {
            await using var transaction = _dbContext.Database.BeginTransaction();
            try
            {
                var question = await _dbContext.Questions.FindAsync(questionId);
                if (question != null)
                {
                    question.Active = false;
                    _dbContext.Questions.Update(question);
                    await _dbContext.SaveChangesAsync();
                }
                await transaction.CommitAsync();
            }
            catch
            {
                await transaction.RollbackAsync();
            }
        }

        public async Task QuestionActivated(int questionId)
        {
            await using var transaction = _dbContext.Database.BeginTransaction();
            try
            {
                var question = await _dbContext.Questions.FindAsync(questionId);
                if (question != null)
                {
                    question.Active = true;
                    _dbContext.Questions.Update(question);
                    await _dbContext.SaveChangesAsync();
                }
                await transaction.CommitAsync();
            }
            catch
            {
                await transaction.RollbackAsync();
            }
        }

        public async Task<List<Question>?> GetQuestionByIdSection(int idSection)
        {
            try
            {
                return await _dbContext.Questions.Where(q => q.Active == true && q.IdSection == idSection)
                    .Include(s => s.Answers)
                    .Include(x => x.IdLevelNavigation)

                    .ToListAsync();
            }
            catch
            {
                return null;
            }
        }

        public async Task<Question?> EditQuestionwithAnswers(QuestionsAnswersEdit questionsAnswers)
        {
            await using var transaction = _dbContext.Database.BeginTransaction();
            try
            {
                if (questionsAnswers == null) return null;

                var question = new Question
                {
                    IdQuestion = (int)(questionsAnswers.Question?.idQuestion)!,
                    Active = true,
                    NameQuestion = questionsAnswers.Question?.NameQuestion,
                    Durée = questionsAnswers.Question?.Durée,
                    Score = questionsAnswers.Question?.Score,
                    Barem = questionsAnswers.Question?.Score,
                    IdSection = questionsAnswers.Question?.IdSection,
                    IdLevel = questionsAnswers.Question?.IdLevel
                };

                _dbContext.Update(question);
                await _dbContext.SaveChangesAsync();

                if (questionsAnswers.Answers != null)
                {
                    foreach (var item in questionsAnswers.Answers)
                    {
                        if (!(item.Id is int))
                        {
                            var newanswer = new Answer
                            {
                                IsCorrect = item.IsCorrect,
                                Label = item.Label,                             
                                Type = item.Type,
                                Name="",                             
                                IdQuestion = question.IdQuestion
                            };

                            _dbContext.Add(newanswer);
                            newanswer.Key = newanswer.Id.ToString();
                            newanswer.Name = item.Type == "radio" ? "radio" : newanswer.Id.ToString();

                        }
                        else
                        {
                            var answer = new Answer
                            {
                                Id = (int)(item?.Id)!,
                                IsCorrect = item.IsCorrect,
                                Label = item.Label,
                                Name = item.Type == "radio" ? "radio" : item.Id.ToString(),
                                Type = item.Type,
                                IdQuestion = question.IdQuestion,
                                Key = item.Id.ToString()
                            };

                            _dbContext.Update(answer);
                        }
                    }
                }

                await _dbContext.SaveChangesAsync();
                await transaction.CommitAsync();

                return question;
            }
            catch
            {
                await transaction.RollbackAsync();
                return null;
            }
        }
    }
}
