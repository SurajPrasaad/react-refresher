import { useState } from "react";

function UnControlForm() {

  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = new FormData(e.target);

    const data = {
      name: form.get("name"),
      email: form.get("email"),
      password: form.get("password"),
    };

    setSubmittedData(data);

    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
      />

      <br />
      <br />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
      />

      <br />
      <br />

      <input
        type="password"
        name="password"
        placeholder="Enter Password"
      />

      <br />
      <br />

      <button type="submit">
        Submit
      </button>

      <br />
      <br />

      {submittedData && (
        <pre>
          {JSON.stringify(submittedData, null, 2)}
        </pre>
      )}
    </form>
  );
}

export default UnControlForm;