using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using Quizback.Services;

namespace Quizback.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AisController : ControllerBase
    {
        private readonly IAiService _aiService;

        public AisController(IAiService aiService)
        {
            _aiService = aiService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAis()
        {
            var ais = await _aiService.GetAllAi();
            if (ais == null)
            {
                return NotFound();
            }
            return Ok(ais);
        }
    }
}
