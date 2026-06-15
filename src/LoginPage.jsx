import React from 'react'

export default function LoginPage() {

    function handleLogin() {
          localStorage.setItem("token", true);
    }
  return (
    <div>
        <button onClick={handleLogin}>Log In</button>
    </div>
  )
}
