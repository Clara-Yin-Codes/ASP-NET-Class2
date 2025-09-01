using Microsoft.AspNetCore.Mvc;

namespace FuenTeam0.Areas.Accounting.Controllers
{
	[Area("Accounting")]
	public class HomeController : Controller
	{
		public IActionResult Index()
		{
			return View();
		}

		public IActionResult Depreciation()
		{
			return View();
		}

		public IActionResult WriteOff()
		{
			return View();
		}
	}
}
