function EmployeePage() {
  return (
<div>
    <div className="employee-page">
      <h2>Employee</h2>
    
    <div className="employee-details">
        <div className="employee-avatar-large">
            <img src="https://www.w3schools.com/w3images/avatar2.png" alt="Avatar" />
        </div>

        <h2 className="header">Julie Taylor</h2>
        <button className="header-back">←</button>
        <p className="header-title">VP of Marketing</p>

    <ul className="employee-detail">
        <li>Call Office: 555 555 5555</li>
        <li>Call Mobile: 777 777 7777</li>
        <li>SMS: 777 777 7777</li>
        <li>mail: jtaylor@email.com</li>
    </ul>
    </div>
    </div>
</div>
  );
}

export default EmployeePage;        