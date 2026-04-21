using System.Net;
using System.Net.Mail;
using System.Text;
using Quizback.Helpter;

namespace Quizback.Services
{
    public class EmailService : IEmailService
    {
        private readonly IConfiguration _configuration;

        public EmailService(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public async Task SendCredentialsEmail(string toEmail, string toName, string password, string role)
        {
            var subject = "Your TriCareer Account Credentials";
            var body = BuildCredentialsBody(toName, toEmail, password, role);
            await SendHtmlEmailAsync(toEmail, subject, body);
        }

        public async Task SendEmailAsync(Mailrequest mailrequest)
        {
            await SendHtmlEmailAsync(mailrequest.ToEmail!, mailrequest.Subject!, mailrequest.Body!);
        }

        private async Task SendHtmlEmailAsync(string toEmail, string subject, string body)
        {
            var host = _configuration["Email:Host"] ?? _configuration["EmailSettings:Host"];
            var port = int.TryParse(_configuration["Email:Port"] ?? _configuration["EmailSettings:Port"], out var parsedPort)
                ? parsedPort
                : 587;
            var enableSsl = bool.TryParse(_configuration["Email:EnableSsl"], out var parsedEnableSsl) ? parsedEnableSsl : true;
            var username = _configuration["Email:Username"] ?? _configuration["EmailSettings:Email"];
            var password = _configuration["Email:Password"] ?? _configuration["EmailSettings:Password"];
            var fromName = _configuration["Email:FromName"] ?? _configuration["EmailSettings:Displayname"] ?? "TriCareer";
            var fromEmail = username ?? _configuration["EmailSettings:Email"];

            if (string.IsNullOrWhiteSpace(host) ||
                string.IsNullOrWhiteSpace(fromEmail) ||
                string.IsNullOrWhiteSpace(username) ||
                string.IsNullOrWhiteSpace(password))
            {
                throw new InvalidOperationException("Email SMTP configuration is missing required values.");
            }

            using var message = new MailMessage();
            message.From = new MailAddress(fromEmail, fromName);
            message.To.Add(toEmail);
            message.Subject = subject;
            message.Body = body;
            message.IsBodyHtml = true;

            using var smtp = new SmtpClient(host, port);
            smtp.EnableSsl = enableSsl;
            smtp.Credentials = new NetworkCredential(username, password);
            await smtp.SendMailAsync(message);
        }

        private static string BuildCredentialsBody(string toName, string toEmail, string password, string role)
        {
            var safeName = string.IsNullOrWhiteSpace(toName) ? "User" : toName;
            var safeRole = string.IsNullOrWhiteSpace(role) ? "N/A" : role;

            var sb = new StringBuilder();
            sb.Append("<div style=\"font-family:Arial,sans-serif;line-height:1.5;color:#111;\">");
            sb.Append($"<h2>Welcome to TriCareer, {WebUtility.HtmlEncode(safeName)}!</h2>");
            sb.Append("<p>Your account has been created by an administrator.</p>");
            sb.Append("<p><b>Login URL:</b> <a href=\"http://localhost:5173/login\">http://localhost:5173/login</a></p>");
            sb.Append($"<p><b>Email:</b> {WebUtility.HtmlEncode(toEmail)}</p>");
            sb.Append($"<p><b>Password:</b> {WebUtility.HtmlEncode(password)}</p>");
            sb.Append($"<p><b>Role:</b> {WebUtility.HtmlEncode(safeRole)}</p>");
            sb.Append("<p>Please change your password after your first login.</p>");
            sb.Append("</div>");
            return sb.ToString();
        }
    }
}
