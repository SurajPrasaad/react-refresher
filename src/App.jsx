import React from "react";
import UnControlForm from "./UnControlForm";

function App() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    password: "",
  });

  const handleFormData = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // console.log(formData);
  };

  return (
    <>
      <h2>Welcome to controlled form data</h2>
      <br />
      <input
        type="text"
        name="name"
        placeholder="enter name"
        value={formData.name}
        onChange={handleFormData}
      />
      <br />
      <br />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={handleFormData}
      />

      <br />
      <br />

      <input
        type="password"
        name="password"
        placeholder="Enter Password"
        value={formData.password}
        onChange={handleFormData}
      />

      <br />
      <br />

      <pre>{JSON.stringify(formData, null, 2)}</pre>

      <br/>
       <br />
      <br />
      <UnControlForm/>
    </>
  );
}

export default App;
