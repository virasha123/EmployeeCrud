namespace EmployeeApi.Models
{
    public class Employee
    {
        public int Id { get; set; }             // primary key
        public string Name { get; set; }        // required in frontend validation
        public string Position { get; set; }
        public string Department { get; set; }
        public decimal Salary { get; set; }
    }
}
