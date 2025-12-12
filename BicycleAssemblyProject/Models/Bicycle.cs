namespace BicycleAssemblyProject.Models
{
    public class Bicycle
    {
        public int BicycleId { get; set; }
        public string Name { get; set; }

        public string Description { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.Now;
        public string Status { get; set; } = "In Progress";
        public List<SubItem> SubItems { get; set; }
    }
}
