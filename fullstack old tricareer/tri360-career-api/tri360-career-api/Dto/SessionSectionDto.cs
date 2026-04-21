using static System.Runtime.InteropServices.JavaScript.JSType;

namespace QuizBack.Dto
{
    public class SessionSectionDto
    {
        public int SessionId { get ; set ;}
        public List<Section> LSection { get ; set ;}
    }


    public class SessionDetailDto
    {
        public Session Session { get; set; }
        public int TotalBarem { get; set; }
        public int Totalduree { get; set; }
        public int timeReponse { get; set; }
        public decimal score { get; set; }
    }



}