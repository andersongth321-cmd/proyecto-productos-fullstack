using System.ComponentModel.DataAnnotations;

namespace BackendApi.Models;

public record Producto(int Id, string Codigo, string Nombre, decimal Precio, int Stock);

public class ProductoDto
{
    [Required(ErrorMessage = "El código es obligatorio")]
    [StringLength(20)]
    public string Codigo { get; set; } = string.Empty;

    [Required(ErrorMessage = "El nombre es obligatorio")]
    [MinLength(3)]
    public string Nombre { get; set; } = string.Empty;

    [Range(0.01, 999999, ErrorMessage = "El precio debe ser mayor a 0")]
    public decimal Precio { get; set; }

    [Range(0, 10000, ErrorMessage = "El stock no puede ser negativo")]
    public int Stock { get; set; }
}