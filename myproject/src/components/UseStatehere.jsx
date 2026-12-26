import React, { use, useState } from 'react'

const UseStatehere = () => {
    // const [count , setcount] = useState(0)

    // const reset = () =>{
    //     setcount(0)
    // }
    // const descrease = () =>{
    //      setcount(count - 1)
    // }







        // const [show , setshow] = useState(false)
        // const toggle =() =>{
        //     setshow(!show)
        // }












        // const[change , setchange] = useState("purple")

        // const green = () =>{
        // setchange("Green")

        // }
        // const red = () => {
        // setchange("red")
        // }

        // const blue = () => {
        // setchange("blue")
        // }
        // const reset = () =>{
        //     setchange("purple")
        // }










        // const [show , setshow] = useState(false)
        // const see =() =>{
        //     setshow(!show)
        // }













        //  const [name, setName] = useState("")
        //  const getName = (a) =>{
        //     setName(a.target.value)
        //  }














    // const [username, setUsername] = useState("")
    // const [password, setPassword] = useState("")
    // const [message, setMessage] = useState("")

    // const login = () => {

    //     if (username !== "" && password !== "") {
    //         setMessage("Login Successful")
    //     }
    //     else {
    //         setMessage("Please fill all fields")
    //     }

    // }















    //  const [age, setAge] = useState("")
    // const [message, setMessage] = useState("")

    // const checkAge = () => {

    //     if (Number(age) >= 18) {
    //         setMessage("You are eligible to vote")
    //     }
    //     else {
    //         setMessage("You are not eligible to vote")
    //     }
    // }















    // const [liked, setLiked] = useState(false)
    // const [count, setCount] = useState(0)

    // const like = () => {

    //     if (liked === false) {
    //         setLiked(true)
    //         setCount(count + 1)
    //     }
    //     else {
    //         setLiked(false)
    //         setCount(count - 1)
    //     }

    // }




















    //  const [quantity, setQuantity] = useState(0)

    // const addToCart = () => {
    //     setQuantity(quantity + 1)
    // }
















    const [marks, setMarks] = useState("")
    const [result, setResult] = useState("")

    const checkResult = () => {

        if (marks === "") {
            setResult("Please enter marks")
        }
        else if (Number(marks) >= 90) {
            setResult("Grade A")
        }
        else if (Number(marks) >= 75) {
            setResult("Grade B")
        }
        else if (Number(marks) >= 60) {
            setResult("Grade C")
        }
        else if (Number(marks) >= 40) {
            setResult("Grade D")
        }
        else {
            setResult("Fail")
        }

    }





    return (
        <div>
            {/* <h1>this is UseClass</h1>

            <h1>Count : {count}</h1>
            <button onClick={ () => setcount(count + 1)}>Increase </button>
            <button onClick={descrease}>Decrease </button>
            <button onClick={reset}>Reset </button> */}














             {/* <h1>Show Hide Password</h1>

            <input type={show ? "text" : "password" } />
            <button onClick={toggle}>
                {show ? "hide" : "show"}
            </button> */}










            {/* <div style={{height: 200 , width: 200 , background: change}}>hey</div>
            <button onClick={green}>Green</button>
            <button onClick={red}>Red</button>
            <button onClick={blue}>Blue</button>
            <button onClick={reset}>Reset</button> */}











              {/* <h1>Message</h1>
               {show ? <h2>Welcome!</h2> : null}
              <button onClick={see}>
                { show ? "Hide Message" : "Show Message" }
                </button> */}










                {/* <h1>Enter Your Name</h1>

            <input
                type="text"
                value={name}
                onChange={getName}
            />

            <h2>Your Name: {name}</h2> */}














            {/* <h1>Login Form</h1>

            <input
                type="text"
                onChange={(e) => setUsername(e.target.value)}
            />

            <br /><br />

            <input
                type="password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <br /><br />

            <button onClick={login}>Login</button>

            <h2>{message}</h2> */}

















            {/* <h1>Age Checker</h1>

            <input
                type="number"
                onChange={(e) => setAge(e.target.value)}
            />

            <button onClick={checkAge}>Check Age</button>

            <h2>{message}</h2> */}

















            {/* <h1>Like Check</h1>
            <h2>Likes: {count}</h2>
            <button onClick={like}>
                {liked ? "Liked" : "Like"}
            </button> */}








            







            {/* <h1>Shopping Cart</h1>
            <h2>Product: Mobile Phone</h2>
            <h3>Price: ₹15000</h3>
            <button onClick={addToCart}>Add to Cart</button>
            <h2>Cart Quantity: {quantity}</h2> */}














            <h1>Student Result</h1>

            <input
                type="number"
                onChange={(e) => setMarks(e.target.value)}
            />

            <button onClick={checkResult}>Check Result</button>

            {result && <h2>{result}</h2>}







        </div>
    )
}

export default UseStatehere
