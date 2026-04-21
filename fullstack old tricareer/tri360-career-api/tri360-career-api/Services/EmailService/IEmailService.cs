using Quizback.Helpter;

namespace Quizback.Services
{
    public interface IEmailService
    {
        Task SendEmailAsync(Mailrequest mailrequest);

        Task SendCredentialsEmail(string toEmail, string toName, string password, string role);
    }
}
