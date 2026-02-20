function EmployeeListItem({avatar, name, title }) {
return (
    <div className="employee-list-item">
      <div className="employee-avatar"></div>
      <div className="employee-info">
        <div>{name}</div>
        <div>{title}</div>
      </div>
    </div>       
  );
}

export default EmployeeListItem;