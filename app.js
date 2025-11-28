import React, { useEffect } from "react";
import "./App.css";

function App() {
  const students = [
    { name: "Alice", dob: "2003-11-28" },
    { name: "Ravi", dob: "2002-12-01" },
    { name: "John", dob: "2004-11-28" }
  ];

  const checkBirthday = () => {
    const today = new Date();
    const todayMonth = today.getMonth() + 1;
    const todayDate = today.getDate();

    students.forEach((student) => {
      const dob = new Date(student.dob);
      const dobMonth = dob.getMonth() + 1;
      const dobDate = dob.getDate();

      if (todayMonth === dobMonth && todayDate === dobDate) {
        showToast(`🎉 Today is ${student.name}’s Birthday!`);
      }
    });
  };

  const showToast = (message) => {
    const toast = document.getElementById("toast");
    toast.innerText = message;
    toast.className = "show";

    setTimeout(() => {
      toast.className = toast.className.replace("show", "");
    }, 4000);
  };

  useEffect(() => {
    checkBirthday();
  }, []);

  return (
    <div className="container">
      <h2>🎂 Student Birthday Reminder</h2>
      <ul>
        {students.map((s, index) => (
          <li key={index}>
            {s.name} — {s.dob}
          </li>
        ))}
      </ul>
      <div id="toast"></div>
    </div>
  );
}

export default App;
