function EmployeeListItem({avatar, name, title }) {
return (
    <div className="employee-list-item">
      <div className="employee-avatar">
            <img src="https://www.w3schools.com/w3images/avatar2.png" alt="Avatar" />
      </div>
      <div className="employee-info">
        <div>{name}</div>
        <div>{title}</div>
      </div>
    </div>       
  );
}

export default EmployeeListItem;