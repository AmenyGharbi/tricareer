using QuizBack.Dto;

namespace Quizback.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SessionsController : ControllerBase
    {
        private readonly ISessionService _sessionService;
        private readonly IEmailService _emailService;

        public SessionsController(ISessionService sessionService, IEmailService emailService)
        {
            _sessionService = sessionService;
            _emailService = emailService;

        }

        // GET api/examans
        [HttpGet]
        public async Task<IActionResult> GetAllSessions()
        {
            try
            {
                var sessions = await _sessionService.GetAllSessions();
                return Ok(sessions);
            }
            catch (Exception ex)
            {
                return BadRequest("error " + ex);
            }
        }

        // GET api/examans/1
        [HttpGet("{encrptid}")]
        public async Task<IActionResult> GetSessionByID(string encrptid)
        {
            try
            {
                var session = await _sessionService.GetSessionById(encrptid);
                return Ok(session);
            }
            catch (Exception ex)
            {
                return BadRequest("error " + ex);
            }
        }

        [HttpGet("GetSessionAllByIdApp/{idApp}")]
        public async Task<IActionResult> GetSessionAllByIdApp(int idApp)
        {
            try
            {   
                if (idApp == 0 )
                {
                    return BadRequest();
                }
                List<SessionDetailDto> sessionDetailDtos = await _sessionService.GetSessionAllByIdApp(idApp);
                return Ok(sessionDetailDtos);
            }
            catch (Exception ex)
            {
                return BadRequest("error " + ex);
            }
        }

        

        // GET api/examans/1
        [HttpGet("details/{idprocess}")]
        public async Task<IActionResult> GetResponseDetailWithScoreByIdSession(string idprocess)
        {
            try
            {
                SessionSectionDto sessionSectionDto = await _sessionService.GetResponseDetailWithScoreByIdSession(idprocess);
                return Ok(sessionSectionDto);
            }
            catch (Exception ex)
            {
                return BadRequest("error " + ex);
            }
        }



        [HttpGet("byappid/{AppId}")]
        public async Task<IActionResult> GetSessionByIDApplication(int AppId)
        {
            var application = await _sessionService.GetSessionByIdApp(AppId);
            if (application != null)
            {
                return Ok(application);
            }
            else
            {
                return NotFound();
            }
        }
        // POST api/examans
        [HttpPost]
        public async Task<IActionResult> AddSession(SessionDto session)
        {
            try
            {
                string mess = await _sessionService.AddSession(session);
                var maildata = new Mailrequest
                {
                    ToEmail = session.ApplicationEmail,
                    Subject = "Recrutement",
                    Body = "Your session Link : " + mess
                };

                await _emailService.SendEmailAsync(maildata);

                return Ok(mess);

            }
            catch (Exception ex)
            {
                return BadRequest("error " + ex);
            }
        }

        [HttpPut]
        public async Task<IActionResult> PutSession(Session session)
        {
            try
            {
                if (session == null)
                {
                    return BadRequest();
                }
                bool? res = await _sessionService.PutSession(session);
                if (res == false)
                {
                    return BadRequest();
                }
                else
                    return Ok(res);
            }
            catch
            {
                return BadRequest();
            }
        }


        // POST api/examans
        [HttpPost("AddNewSessionForSameRecProcess")]
        public async Task<IActionResult> AddNewSessionForSameRecProcess(Session session)
        {
            try
            {
                string res = await _sessionService.AddNewSessionForSameRecProcess(session);
                if (res.Length == 0)
                {
                    return Problem();
                }
                var maildata = new Mailrequest
                {
                    ToEmail = session.RecruitementProcess.Application.Email,
                    Subject = "Recrutement",
                    Body = "Your session Link : " + res
                };

                await _emailService.SendEmailAsync(maildata);

                return Ok(true);

            }
            catch (Exception ex)
            {
                return BadRequest("error " + ex);
            }
        }

    }
}
