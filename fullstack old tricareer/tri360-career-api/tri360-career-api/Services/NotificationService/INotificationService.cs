namespace Quizback.Services
{
    public interface INotificationService
    {
        Task<List<Notification>?> GetunreadNotificationperuser(int userid);
        Task CreateNotificationAsync(Notification notification);
        Task MarkNotificationAsReadAsync(int NotifId);
    }
}
