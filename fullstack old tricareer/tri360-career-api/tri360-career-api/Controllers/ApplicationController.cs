

namespace Quizback.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ApplicationController : ControllerBase
    {
        private readonly IApplicationService _applicationService;

        public ApplicationController(IApplicationService applicationService)
        {
            _applicationService = applicationService;
        }
        [HttpGet("getAllApps")]
        public async Task<IActionResult> GetAllApplication()
        {
            try
            {
                var app = await _applicationService.GetAllApplications();
                return Ok(app);

            }
            catch (System.Exception)
            {

                return NotFound();
            }
        }

        private static readonly string BaseFilePath = @"C:\Users\Ladheri\Desktop\TriCareerV1\Backend\Files\";

        [HttpPost("DownloadCV")]
        public async Task<IActionResult> Upload(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("No file uploaded.");

            var path = Path.Combine("C:\\triweb\\lesderniersprojets\\Tricareer\\Backend\\Files", file.FileName);

            using (var stream = new FileStream(path, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            return Ok(new { message = "File uploaded successfully." });
        }
        [HttpGet("download/{fileName}")]
        public IActionResult Download(string fileName)
        {
        //C:\triweb\lesderniersprojets\Tricareer\Backend\Files
        var path = Path.Combine(Directory.GetCurrentDirectory(), "Resources/Cv", fileName);

            if (!System.IO.File.Exists(path))
                return NotFound();

            var mimeType = "application/pdf";
            var fileStream = new FileStream(path, FileMode.Open, FileAccess.Read);
            return File(fileStream, mimeType, fileName);
        }

        [HttpGet("getByState/{state}")]
        public async Task<IActionResult> GetApplications(int state)
        {
            try
            {
                var applications = await _applicationService.GetApplications(state);
                if (applications != null)
                {
                    return Ok(applications);
                }
                else
                {
                    return NotFound();
                }
            }
            catch (ApplicationException)
            {
                return StatusCode(StatusCodes.Status500InternalServerError);
            }
        }

        [HttpGet("GetApplicationsSansRecrutement/")]
        public async Task<IActionResult> GetApplicationsSansRecrutement()
        {
            var applications = await _applicationService.GetApplicationsSansRecrutement();
            if (applications != null)
            {
                return Ok(applications);
            }
            else
            {
                return NotFound();
            }
        }

        [HttpGet("GetApplicationsSansRecrutement/{applicationId}")]
        public async Task<IActionResult> GetApplicationSansRecrutementById(int applicationId)
        {
            var application = await _applicationService.GetApplicationSansRecrutementById(applicationId);
            if (application != null)
            {
                return Ok(application);
            }
            else
            {
                return NotFound();
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetApplicationByID(int id)
        {
            var application = await _applicationService.GetApplicationByID(id);
            if (application != null)
            {
                return Ok(application);
            }
            else
            {
                return NotFound();
            }
        }

        [HttpPost]
        public async Task<IActionResult> AddApplication(Application application)
        {
            try
            {
                await _applicationService.AddApplication(application);
                return Ok();
            }
            catch (ApplicationException)
            {
                return StatusCode(StatusCodes.Status500InternalServerError);
            }
        }
        [HttpPost("ApplicationAndAiResult")]
        public async Task<IActionResult> AddApplicationwithAiResult(AppWithAiResultDto application)
        {
            try
            {
                await _applicationService.AddApplicationWithAiResult(application);
                return Ok();
            }
            catch (ApplicationException)
            {
                return StatusCode(StatusCodes.Status500InternalServerError);
            }
        }
        [HttpPut("Action")]
        public async Task<IActionResult> ActionsAcceptRefuse([FromBody] Actions actions)
        {
            try
            {
                var result = await _applicationService.ActionsAcceptRefuse(actions);
                if (result != null)
                {
                    return Ok();
                }
                else
                {
                    return NotFound();
                }
            }
            catch (ApplicationException)
            {
                return StatusCode(StatusCodes.Status500InternalServerError);
            }
        }

        [HttpPut]
        public async Task<IActionResult> UpdateApplication(Application application)
        {
            try
            {
                var result = await _applicationService.UpdatetApplication(application);
                if (result != null)
                {
                    return Ok(result);
                }
                else
                {
                    return NotFound();
                }
            }
            catch (ApplicationException)
            {
                return StatusCode(StatusCodes.Status500InternalServerError);
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteApplication(int id)
        {
            try
            {
                await _applicationService.DeleteApplication(id);
                return Ok();
            }
            catch (ApplicationException)
            {
                return StatusCode(StatusCodes.Status500InternalServerError);
            }
        }

        [HttpPut("UpdateState/{id}")]
        public async Task<IActionResult> UpdateApplicationState(int id, int newState)
        {
            try
            {
                var application = await _applicationService.UpdateApplicationState(id, newState);
                if (application != null)
                {
                    return Ok(application);
                }
                else
                {
                    return NotFound();
                }
            }
            catch (ApplicationException)
            {
                return StatusCode(StatusCodes.Status500InternalServerError);
            }
        }

        [HttpGet("GetApplicationsProcess/{state}")]
        public async Task<IActionResult> GetApplicationsProcess(int state)
        {
            try
            {
                var applications = await _applicationService.GetApplicationsProcess(state);
                if (applications != null)
                {
                    return Ok(applications);
                }
                else
                {
                    return NotFound();
                }
            }
            catch (ApplicationException)
            {
                return StatusCode(StatusCodes.Status500InternalServerError);
            }
        }
    }
}
