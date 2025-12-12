using BicycleAssemblyProject.Models;
using Microsoft.EntityFrameworkCore;

namespace BicycleAssemblyProject.Data
{
    public class AppDbContext :DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Bicycle> Bicycles { get; set; }
        public DbSet<SubItem> SubItems { get; set; }
        public DbSet<User> Users { get; set; }
    }
}
