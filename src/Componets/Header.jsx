import EmployeeList  from "./EmployeeList.jsx"; 
import SearchBar from './SearchBar.jsx';

function Header({ title }) {
  return (
    <div className="header">
    <EmployeeList></EmployeeList>
    </div>       
  );
}

export default Header;  
