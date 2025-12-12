namespace BicycleAssemblyProject.Models
{
 
    public class SubItem
    {
        public int SubItemId { get; set; }
        public int BicycleId { get; set; }
        public string Name { get; set; }
        public int Quantity { get; set; } = 1;
        public string Stage { get; set; } = "Procurement";

        public Bicycle Bicycle { get; set; }
    }

}
