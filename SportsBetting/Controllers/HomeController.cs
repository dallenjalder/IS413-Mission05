using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using SportsBetting.Models;

namespace SportsBetting.Controllers;

public class HomeController : Controller
{
    // Home page (hobby page)
    public IActionResult Index()
    {
        return View();
    }

    // Tutoring calculator page
    public IActionResult Tutor()
    {
        return View();
    }

    // You can keep Privacy if you want, but it is not required by the mission.
    public IActionResult Privacy()
    {
        return View();
    }

    // Default error page
    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel
        {
            RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier
        });
    }
}