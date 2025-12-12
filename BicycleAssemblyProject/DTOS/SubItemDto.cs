namespace BicycleAssemblyProject.DTOS
{
    public class SubItemDto
    {
        public int SubItemId { get; set; }
        public int BicycleId { get; set; }
        public string Name { get; set; }
        public int Quantity { get; set; }
        public string Stage { get; set; }
    }
}
