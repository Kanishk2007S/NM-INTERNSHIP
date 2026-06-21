import React, { useState } from "react";

function RegistrationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [participants, setParticipants] = useState([]);
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check duplicate email
    const exists = participants.some(
      (participant) =>
        participant.email.toLowerCase() === email.toLowerCase()
    );

    if (exists) {
      setMessage("❌ Participant already registered!");
      return;
    }

    const newParticipant = {
      name,
      email,
    };

    setParticipants([...participants, newParticipant]);

    setMessage(`✅ Registration Successful! Welcome ${name}`);

    setName("");
    setEmail("");
  };

  return (
    <div className="container">
      <h2>Register for Workshop</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          required
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Register</button>
      </form>

      {message && <h3>{message}</h3>}

      <h2>Participant List</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {participants.map((participant, index) => (
            <tr key={index}>
              <td>{participant.name}</td>
              <td>{participant.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  {message && (
  <div className={message.includes("Successful") ? "success" : "error"}>
    {message}
  </div>
)}

}


export default RegistrationForm;