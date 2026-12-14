using System.Security.Claims;
using BackendApi.Models;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BackendApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IConfiguration _config;
    public AuthController(IConfiguration config) => _config = config;

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        var validUser = _config["AuthDemo:Usuario"] ?? "admin";
        var validPass = _config["AuthDemo:Password"] ?? "Admin123*";

        if (request.Usuario != validUser || request.Password != validPass)
            return Unauthorized(new { message = "Usuario o contraseña incorrectos." });

        await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);

        var claims = new List<Claim>
        {
            new Claim(ClaimTypes.Name, request.Usuario),
            new Claim(ClaimTypes.Role, "Administrador")
        };

        var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
        await HttpContext.SignInAsync(
            CookieAuthenticationDefaults.AuthenticationScheme,
            new ClaimsPrincipal(identity),
            new AuthenticationProperties { IsPersistent = true }
        );

        return Ok(new { usuario = request.Usuario, rol = "Administrador" });
    }

    [Authorize]
    [HttpGet("me")]
    public IActionResult CheckSession() => Ok(new { usuario = User.Identity?.Name });

    [Authorize]
    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
        Response.Cookies.Delete("AppSessionCookie");
        return Ok(new { message = "Sesión cerrada." });
    }
}