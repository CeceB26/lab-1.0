import EmployeeListItem from "./EmployeeListItem";  
import SearchBar from "./SearchBar";
function EmployeeList() {
  return (
    <div className="employee-list">
          <h2>{"Employee Directory"}</h2>
      <SearchBar></SearchBar>
      <EmployeeListItem name="James King" title="President and CEO"></EmployeeListItem>
      <EmployeeListItem name="Julie Taylor" title="VP of Marketing"></EmployeeListItem>
      <EmployeeListItem name="Eugene Lee" title="CFO"></EmployeeListItem>
      <EmployeeListItem name="John Williams" title="VP of Engineering"></EmployeeListItem>
      <EmployeeListItem name="Ray Moore" title="VP of Sales"></EmployeeListItem>
      <EmployeeListItem name="Paul Jones" title="QA Manager"></EmployeeListItem>
    </div>       
  );
}

export default EmployeeList;  