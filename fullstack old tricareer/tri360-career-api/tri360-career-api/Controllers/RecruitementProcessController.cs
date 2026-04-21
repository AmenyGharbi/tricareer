using Microsoft.AspNetCore.Mvc;
using Quizback.Models;
using QuizBack.Dto;
using System.Threading.Tasks;


namespace Quizback.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RecruitementProcessController : ControllerBase
    {
        private readonly IRecruitementProcessService _recruitementProcessService;
        private readonly IEmailService _emailService;
        private readonly IApplicationService _applicationService;   

        public RecruitementProcessController(IRecruitementProcessService recruitementProcessService , IEmailService emailService , IApplicationService applicationService)
        {
            _recruitementProcessService = recruitementProcessService;
            _emailService = emailService;
            _applicationService = applicationService;

        }

        [HttpGet]
        public async Task<IActionResult> GetRecruitementProcesss()
        {
            var recruitementProcesses = await _recruitementProcessService.GetRecruitementProcesss();
            return Ok(recruitementProcesses);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetRecruitementProcessByID(int id)
        {
            var recruitementProcess = await _recruitementProcessService.GetRecruitementProcessByID(id);
            return Ok(recruitementProcess);
        }

        [HttpGet("getApplicationProcessByIdUser/{idUser}/Status/{idStatus}")]
        public async Task<IActionResult> GetRecruitementProcessByUserId(int idUser, int idStatus)
        {
            var recruitementProcess = await _recruitementProcessService.GetRecruitementProcessByUserId(idUser, idStatus);
            return Ok(recruitementProcess);
        }



        [HttpGet("getApplicationProcessByApplicationId/{idApp}")]
        public async Task<IActionResult> GetRecruitementProcessByUserId(int idApp)
        {
            var recruitementProcess = await _recruitementProcessService.GetRecruitementProcessByApplicationID(idApp);
            return Ok(recruitementProcess);
        }
        [HttpGet("LastRecPocess/{idApp}")]
        public async Task<IActionResult> GetLastRecruitementProcessByAppId(int idApp)
        {
            var recruitementProcess = await _recruitementProcessService.GetLastRecruitementProcessStatusByIDApp(idApp);
            return Ok(recruitementProcess);
        }

        [HttpPost]
        public async Task<IActionResult> AddRecruitementProcess(recruitementProcessWithIdExamen recruitementProcessWithIdExamen)
        {
            string res   = await _recruitementProcessService.AddRecruitementProcess(recruitementProcessWithIdExamen);

            if (res == "" && recruitementProcessWithIdExamen.recruitementProcess.IdPosition==9)
            {
                return BadRequest();
            }

            Application application = await _applicationService.GetApplicationByID((int) recruitementProcessWithIdExamen.recruitementProcess.ApplicationId!);

            if(application == null)
            {
                return BadRequest();
            }

            try
            {
                var maildata = new Mailrequest
                {
                    ToEmail = application.Email,
                    Subject = "Recrutement",
                    Body = "Your session Link : " +( res == ""? "AutoResetEvent etretine" :  res),
                };
                await _emailService.SendEmailAsync(maildata);
            }
            catch (Exception ex)
            {
                return BadRequest();
            }
     
            return Ok();
        }

        [HttpPut]
        public async Task<IActionResult> UpdateRecruitementProcess(RecruitementProcess recruitementProcess)
        {
            await _recruitementProcessService.UpdateRecruitementProcess(recruitementProcess);
            return Ok();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteRecruitementProcess(int id)
        {
            await _recruitementProcessService.DeleteRecruitementProcess(id);
            return Ok();
        }
        [HttpPut("UpdateStatus")]
        public async Task<IActionResult> UpdateRecruitementProcessStatus(UpdateStatusDto UpdateStatusDto)
        {
            var updatedProcess = await _recruitementProcessService.UpdateRecruitementProcessstatut(UpdateStatusDto);
            if (updatedProcess == null)
            {
                return NotFound();
            }
            return Ok(updatedProcess);
        }
        [HttpPut("newDate")]
        public async Task<IActionResult> UpdateRecruitementProcessNewDate(RecProcessDTO RecProcess)
        {
            try
            {
                await _recruitementProcessService.EditDateRecProcess(RecProcess);
                return Ok();
            }
            catch (Exception e)
            {
                return BadRequest("error "+ e);
            }
        }
    }
}