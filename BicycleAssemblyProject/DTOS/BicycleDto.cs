namespace BicycleAssemblyProject.DTOS
{
    public class BicycleDto
    {
        public int BicycleId { get; set; }
        public string Name { get; set; }

        public string Description { get; set; }
        public DateTime CreatedAt { get; set; }
        public string Status { get; set; }
        public List<SubItemDto> SubItems { get; set; }
    }
}
