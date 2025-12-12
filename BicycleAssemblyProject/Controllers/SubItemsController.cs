using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using BicycleAssemblyProject.Data;
using BicycleAssemblyProject.Models;
using BicycleAssemblyProject.DTOS;
using Microsoft.EntityFrameworkCore;

namespace BicycleAssemblyProject.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(AuthenticationSchemes = "Bearer")]
    public class SubItemsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public SubItemsController(AppDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Update the stage of a sub-item (Procurement → Assembly → Done)
        /// </summary>
        [HttpPut("{id}/stage")]
        public async Task<IActionResult> UpdateStage(int id, UpdateStageDto dto)
        {
            var subItem = await _context.SubItems
                .FirstOrDefaultAsync(x => x.SubItemId == id);

            if (subItem == null)
                return NotFound();

            // Update subitem stage
            subItem.Stage = dto.Stage;
            await _context.SaveChangesAsync();

            // UPDATE BICYCLE STATUS BASED ON SUBITEMS
            var bicycle = await _context.Bicycles
                .Include(b => b.SubItems)
                .FirstOrDefaultAsync(b => b.BicycleId == subItem.BicycleId);

            if (bicycle != null)
            {
                if (bicycle.SubItems.All(s => s.Stage == "Done"))
                    bicycle.Status = "Done";                   

                else if (bicycle.SubItems.Any(s => s.Stage == "Assembly"))
                    bicycle.Status = "In Progress";

                else
                    bicycle.Status = "Created";                

                await _context.SaveChangesAsync();            
            }

            // Return DTO
            return Ok(new SubItemDto
            {
                SubItemId = subItem.SubItemId,
                BicycleId = subItem.BicycleId,
                Name = subItem.Name,
                Quantity = subItem.Quantity,
                Stage = subItem.Stage
            });
        }

        /// <summary>
        /// Update the quantity of a sub-item
        /// </summary>
        [HttpPut("{id}/quantity")]
        public async Task<IActionResult> UpdateQuantity(int id, [FromBody] UpdateQuantityDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var subItem = await _context.SubItems.FindAsync(id);
            if (subItem == null)
                return NotFound(new { message = "Sub-item not found" });

            if (dto.Quantity < 1)
                return BadRequest(new { message = "Quantity must be at least 1" });

            // Update the quantity
            subItem.Quantity = dto.Quantity;
            _context.SubItems.Update(subItem);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Quantity updated successfully", subItem = subItem });
        }
    }
}
