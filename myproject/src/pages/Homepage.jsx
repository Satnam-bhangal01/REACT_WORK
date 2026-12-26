import React from 'react'
const Homepage = ({name , age , userName}) => {
  return (
    <div>
      <h1 style={{color:'blue'}}>How are you ?</h1>
      <h1>Welcome <span id='names'>{name}</span></h1>
      <h1>Your age is <span style={{color: 'red'}}>{age}</span></h1>
      <h1>UserName is <span style={{color: 'red'}}>{userName}</span></h1>
    </div>
  )
}
export default Homepage
