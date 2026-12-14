using BackendApi.Models;
using BackendApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BackendApi.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class ProductosController : ControllerBase
{
    private readonly IProductoService _service;
    public ProductosController(IProductoService service) => _service = service;

    [HttpGet]
    public IActionResult GetAll() => Ok(_service.ObtenerTodos());

    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult Create([FromBody] ProductoDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var creado = _service.Agregar(dto);
        return CreatedAtAction(nameof(GetAll), new { id = creado.Id }, creado);
    }
}