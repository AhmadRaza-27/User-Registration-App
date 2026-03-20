import { useState } from "react";

//component
function Form() {

  // state to store name and email inputs
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // state to store all users in an array
  const [users, setUsers] = useState([]);

  // function that is triggered when register button is clicked on
  const handleSubmit = (e) => {
    e.preventDefault(); // stop page refresh

    if (name === "" || email === "") return;// in case of empty input fields, return.

{/*create a new object */}
    const newUser = {
      name: name,
      email: email
    };

    setUsers([...users, newUser]); // append to list

    setName("");   // clear input fields once registered 
    setEmail("");
  };

  return (
    <div>
      <h1>Registration Form</h1>

      {/* when  submit button is clicked on
      then handleSubmit function is called */}
      <form onSubmit={handleSubmit}>

       
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
        />

        
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
        />

        <button type="submit">Register</button>
      </form>

      <h2>Users:</h2>

      {/*
      loop through the users according to their index
      and display their details in form of cards */}
      <div>
        {users.map((user, index) => (
          <div key={index} style={{
            border: "2px solid red",
            margin: "20px",
            padding: "20px"
          }}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Form;