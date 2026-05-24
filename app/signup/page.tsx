"use client";

import { useState } from "react";

import axios from "axios";

export default function Signup() {
  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  async function handleSignup() {
    await axios.post("/api/signup", {
      name,
      email,
      password,
    });

    setName("");
    setEmail("");
    setPassword("");
  }

  return (
    <div className="signupContainer">
      <div className="signupCard">
        <h1>Signup</h1>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <button onClick={handleSignup}>
          Signup
        </button>
      </div>
    </div>
  );
}