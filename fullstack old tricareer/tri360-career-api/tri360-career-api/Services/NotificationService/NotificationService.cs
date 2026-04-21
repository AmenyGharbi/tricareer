
namespace Quizback.Services
{
    public class NotificationService : INotificationService
    {
        private readonly TriCareerContext _dbContext;
        private readonly string _connectionString;

        public NotificationService(TriCareerContext dbContext, IConfiguration configuration)
        {
            _dbContext = dbContext;
            _connectionString = configuration.GetConnectionString("ConnectionString")!;
        }

        public async Task CreateNotificationAsync(Notification notification)
        {
            using var transaction = _dbContext.Database.BeginTransaction();
            try
            {
                if(notification == null){
                    throw new Exception("Notification is Null");
                }

                notification.IsRead = false;

                _dbContext.Notifications.Add(notification);
                await _dbContext.SaveChangesAsync();
                await transaction.CommitAsync();
            }
            catch (Exception ex)
            {
                throw new Exception("Notification error "+ ex);
            }
        }

        public async Task<List<Notification>?> GetunreadNotificationperuser(int userid)
        {
           using var transaction = _dbContext.Database.BeginTransaction();
            try
            {
                List<Notification>? unreadnotif = await _dbContext.Notifications
                                                .Where(n => n.UserId == userid && n.IsRead == false)
                                                .ToListAsync();
                
                if(unreadnotif == null)
                {
                    throw new Exception("You Have No Notification");
                }

                return unreadnotif;
                
            }
            catch (Exception ex)
            {
                throw new Exception("Notification error "+ ex);
            }
        }

        public async Task MarkNotificationAsReadAsync(int NotifId)
        {
            using var transaction = _dbContext.Database.BeginTransaction();
            try
            {
                Notification? notif = await _dbContext.Notifications.FirstOrDefaultAsync(n => n.NotificationId == NotifId);
                
                if(notif == null)
                {
                    throw new Exception("notification is not founded");
                }
                notif.IsRead = true ;
                _dbContext.Notifications.Update(notif);
                await _dbContext.SaveChangesAsync();
                await transaction.CommitAsync();
                
            }
            catch (Exception ex)
            {
                throw new Exception("Notification error "+ ex);
            }
        }
    }
}
