import React, { Children } from 'react'

export default function ProtectedRoute(props) {
    const isLogin =localStorage.getItem("token")

    if(isLogin){
        return props.children
    }
  return (
    <div>
      <h1>please Login first</h1>
    </div>
  )
}


// props = {children}
// props ={addDoctor}