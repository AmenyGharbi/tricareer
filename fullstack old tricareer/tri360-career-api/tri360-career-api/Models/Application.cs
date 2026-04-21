using System;
using System.Collections.Generic;

namespace Quizback.Models;

public partial class Application
{
    public int ApplicationId { get; set; }

    public int? JobPostingId { get; set; }

    public DateTime? ApplicationDate { get; set; }

    public int? UserId { get; set; }

    public int? IdState { get; set; }

    public string? CvPath { get; set; }

    public string? NameApplication { get; set; }

    public string? Email { get; set; }

    public int? PhoneNumber { get; set; }

    public virtual ICollection<AiResult> AiResults { get; set; } = new List<AiResult>();

    public virtual ICollection<HistoriqueApplication> HistoriqueApplications { get; set; } = new List<HistoriqueApplication>();

    public virtual State? IdStateNavigation { get; set; }

    public virtual JobPosting? JobPosting { get; set; }

    public virtual ICollection<RecruitementProcess> RecruitementProcesses { get; set; } = new List<RecruitementProcess>();

    public virtual User? User { get; set; }
}
