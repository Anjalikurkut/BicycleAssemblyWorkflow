using BicycleAssemblyProject.Data;
using BicycleAssemblyProject.DTOS;
using BicycleAssemblyProject.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BicycleAssemblyProject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BicyclesController : ControllerBase
    {
        private readonly AppDbContext _db;
        public BicyclesController(AppDbContext db) => _db = db;

        //GET: api/bicycles
        [HttpGet]
        public async Task<ActionResult<IEnumerable<BicycleDto>>> GetAll()
        {
            var bicycles = await _db.Bicycles
                .Include(b => b.SubItems)
                .OrderByDescending(b => b.CreatedAt)
                .ToListAsync();

            var result = bicycles.Select(b => new BicycleDto
            {
                BicycleId = b.BicycleId,
                Name = b.Name,
                Description = b.Description,
                CreatedAt = b.CreatedAt,
                Status = b.Status,
                SubItems = b.SubItems.Select(s => new SubItemDto
                {
                    SubItemId = s.SubItemId,
                    BicycleId = s.BicycleId,
                    Name = s.Name,
                    Quantity = s.Quantity,
                    Stage = s.Stage
                }).ToList()
            }).ToList();

            return Ok(result);
        }

        // POST: api/bicycles
        [HttpPost]
        public async Task<ActionResult<BicycleDto>> Create([FromBody] CreateBicycleDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Name))
                return BadRequest("Name required.");

            using var tx = await _db.Database.BeginTransactionAsync();
            try
            {
                var bicycle = new Bicycle
                {
                    Name = dto.Name,
                    Description = dto.Description,
                    CreatedAt = DateTime.UtcNow,
                    Status = "In Progress"
                };
                _db.Bicycles.Add(bicycle);
                await _db.SaveChangesAsync();

                var parts = new[] { "Body", "Wheel", "Handle", "Assembled" };
                foreach (var p in parts)
                {
                    _db.SubItems.Add(new SubItem
                    {
                        BicycleId = bicycle.BicycleId,
                        Name = p,
                        Quantity = 1,
                        Stage = "Procurement"
                    });
                }
                await _db.SaveChangesAsync();

                await tx.CommitAsync();

                // return the created bicycle with subitems
                var created = await _db.Bicycles
                    .Include(b => b.SubItems)
                    .FirstOrDefaultAsync(b => b.BicycleId == bicycle.BicycleId);

                var outDto = new BicycleDto
                {
                    BicycleId = created.BicycleId,
                    Name = created.Name,
                    Description = created.Description,
                    CreatedAt = created.CreatedAt,
                    Status = created.Status,
                    SubItems = created.SubItems.Select(s => new SubItemDto
                    {
                        SubItemId = s.SubItemId,
                        BicycleId = s.BicycleId,
                        Name = s.Name,
                        Quantity = s.Quantity,
                        Stage = s.Stage
                    }).ToList()
                };

                return CreatedAtAction(nameof(GetById), new { id = outDto.BicycleId }, outDto);
            }

            catch (Exception ex)
            {
                await tx.RollbackAsync();
                Console.WriteLine($"Error creating bicycle: {ex.Message}");
                Console.WriteLine($"Inner Exception: {ex.InnerException?.Message}");
                Console.WriteLine($"Stack: {ex.StackTrace}");
                return StatusCode(500, new
                {
                    message = "Error creating bicycle",
                    error = ex.Message,
                    innerError = ex.InnerException?.Message
                });
            }
        }

        // GET: api/bicycles/{id}
        [HttpGet("{id:int}")]
        public async Task<ActionResult<BicycleDto>> GetById(int id)
        {
            var b = await _db.Bicycles
                .Include(x => x.SubItems)
                .FirstOrDefaultAsync(x => x.BicycleId == id);

            if (b == null)
                return NotFound();

            var dto = new BicycleDto
            {
                BicycleId = b.BicycleId,
                Name = b.Name,
                Description = b.Description,
                CreatedAt = b.CreatedAt,
                Status = b.Status,
                SubItems = b.SubItems.Select(s => new SubItemDto
                {
                    SubItemId = s.SubItemId,
                    BicycleId = s.BicycleId,
                    Name = s.Name,
                    Quantity = s.Quantity,
                    Stage = s.Stage
                }).ToList()
            };

            return Ok(dto);
        }

        // DELETE: api/bicycles/{id}
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var bicycle = await _db.Bicycles
                .Include(b => b.SubItems)
                .FirstOrDefaultAsync(b => b.BicycleId == id);

            if (bicycle == null)
                return NotFound("Bicycle not found.");

            _db.SubItems.RemoveRange(bicycle.SubItems);
            _db.Bicycles.Remove(bicycle);
            await _db.SaveChangesAsync();

            return NoContent();
        }
    }
}
