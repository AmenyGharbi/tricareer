using System;
using System.Collections.Generic;

namespace Quizback.Models;

public partial class Session
{
    public string? EncryptedSessinId { get; set; }

    public int SessionId { get; set; }

    public DateTime? CreatedAt { get; set; }

    public DateTime ExpiresAt { get; set; }

    public int? ExamnId { get; set; }

    public int? ApplicationId { get; set; }

    public bool? SessionState { get; set; }

    public int? RecruitementProcessId { get; set; }

    public virtual Examan? Examn { get; set; }

    public virtual RecruitementProcess? RecruitementProcess { get; set; }

    public virtual ICollection<ReponseValue> ReponseValues { get; set; } = new List<ReponseValue>();
}
