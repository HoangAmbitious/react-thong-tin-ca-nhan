import './App.css';

function App() {
  const user = {
    name: "Lê Xuân Hoàng",
    age: 28,
    job: "Lập trình viên",
    hobbies: ["Code", "Đọc sách", "Nghe nhạc"]
  };

  return (
    <div className="container">
      <h1>Thông Tin Cá Nhân</h1>

      <div className="card">
        <p><strong>Họ và tên:</strong> {user.name}</p>
        <p><strong>Tuổi:</strong> {user.age}</p>
        <p><strong>Nghề nghiệp:</strong> {user.job}</p>

        <p><strong>Sở thích:</strong></p>
        <ul>
          {user.hobbies.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default App;
