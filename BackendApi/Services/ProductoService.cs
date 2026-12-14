using BackendApi.Models;

namespace BackendApi.Services;

public interface IProductoService
{
    IEnumerable<Producto> ObtenerTodos();
    Producto Agregar(ProductoDto dto);
}

public class ProductoService : IProductoService
{
    private readonly List<Producto> _productos = new()
    {
        new Producto(1, "PRD-001", "Laptop Dell Latitude", 850.00m, 12),
        new Producto(2, "PRD-002", "Monitor 24 pulgadas", 190.50m, 25)
    };

    public IEnumerable<Producto> ObtenerTodos() => _productos;

    public Producto Agregar(ProductoDto dto)
    {
        var nuevo = new Producto(_productos.Count + 1, dto.Codigo, dto.Nombre, dto.Precio, dto.Stock);
        _productos.Add(nuevo);
        return nuevo;
    }
}