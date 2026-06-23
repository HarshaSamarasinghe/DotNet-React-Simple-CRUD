using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProductAPI.Data;
using ProductAPI.Models;


namespace ProductAPI.Controllers
{

    [Route("api/[controller]")]
    [ApiController]

    public class ProductsController : ControllerBase
    {

        private readonly AppDbContext _context;


        public ProductsController(AppDbContext context)
        {
            _context = context;
        }


        // GET ALL PRODUCTS
        [HttpGet]

        public async Task<IActionResult> GetProducts()
        {
            return Ok(
                await _context.Products.ToListAsync()
            );
        }



        // GET PRODUCT BY ID
        [HttpGet("{id}")]

        public async Task<IActionResult> GetProduct(int id)
        {

            var product = await _context.Products.FindAsync(id);


            if (product == null)
            {
                Console.WriteLine("No Product Found for ID: " + id);
                return NotFound();
            }


            return Ok(product);

        }




        // ADD PRODUCT
        [HttpPost]

        public async Task<IActionResult> AddProduct(Product product)
        {

            _context.Products.Add(product);

            await _context.SaveChangesAsync();
            Console.WriteLine(product.Name + " is Added to the Store Successfully.");
            return Ok(product);

        }




        // UPDATE PRODUCT
        [HttpPut("{id}")]

        public async Task<IActionResult> UpdateProduct(int id, Product product)
        {

            var oldProduct = await _context.Products.FindAsync(id);

            if (oldProduct == null)
            {
                Console.WriteLine("No Old Product Found to Update for ID: " + id);
                return NotFound();
            }


            oldProduct.Name = product.Name;
            oldProduct.Description = product.Description;
            oldProduct.Price = product.Price;
            oldProduct.Quantity = product.Quantity;


            await _context.SaveChangesAsync();

            Console.WriteLine("Product Updated Successfully.");
            return Ok(oldProduct);

        }




        // DELETE PRODUCT
        [HttpDelete("{id}")]

        public async Task<IActionResult> DeleteProduct(int id)
        {

            var product = await _context.Products.FindAsync(id);


            if (product == null)
            {
                Console.WriteLine("No Product Found to Delete for ID: " + id);
                return NotFound();
            }


            _context.Products.Remove(product);

            await _context.SaveChangesAsync();

            return Ok("Deleted");

        }


    }

}