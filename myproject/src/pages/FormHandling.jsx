import React, { useState } from 'react'

const FormHandling = () => {




    // **Q1. Student Registration Form**

    // const [Name , setName] =useState("")
    // const [email , setemail] =useState("")
    // const [Age , setAge] =useState("")
    // const [Course , setCourse] =useState("")
    // const [Names , setNames] =useState("")
    // const [Emails , setEmails] =useState("")
    // const [Ages , setAges] =useState("")
    // const [Courses , setCourses] =useState("")


    // const Submit = (e) =>{
    //     e.preventDefault()
    //     if (!Name || !email || !Age || !Course) {
    //         setNames("Fill All Field")

    //     }
    //     else{
    //         setNames("Name :" + Name)
    //          setEmails("Email :" + email)
    //           setAges("Age :" + Age)
    //            setCourses("Course :" + Course)
    //     }
    // }










        //  **Q2. Login Form**


    //  const [Email , setEmail] =useState("")
    //  const [Pass , setPass] =useState("")
    //  const [Result , setResult] =useState("")
    //  const Login = (e) =>{
    //     e.preventDefault()
    //     if (!Email || !Pass) {
    //         setResult("Fill Detail")

    //     }
    //     else{
    //         setResult("Login Successfully")
    //     }
    // }












//    **Q3. Contact Form**



    // const [Naming , setNaming] =useState("")
    // const [emailing , setemailing] =useState("")
    // const [number , setnumber] =useState("")
    // const [Message , setMessage] =useState("")
    // const [Names , setNames] =useState("")
    // const [Emails , setEmails] =useState("")
    // const [Ages , setAges] =useState("")
    // const [Courses , setCourses] =useState("")


    // const Submit = (e) =>{
    //     e.preventDefault()
    //     if (!Naming || !emailing || !number || !Message) {
    //         setNames("Fill All Field")

    //     }
    //     else{
    //         setNames("Name :" + Naming)
    //          setEmails("Email :" + emailing)
    //           setAges("Number :" + number)
    //            setCourses("Message :" + Message)
    //     }
    // }












    //    **Q4. Gender Selection Form**


    // const [Naming , setNaming] =useState("")
    // const [gender , setgender] =useState("")
    // const [Names , setNames] =useState("")
    // const [Gender , setGender] =useState("")

    // const click =(e) =>{
    //     e.preventDefault()
    //    if (!Naming || !gender) {
    //       setNames("Fill detail")
    //    }
    //    else{
    //     setNames("Name :" + Naming)
    //     setGender("Gender :" +gender)
    //    }
    // }
















    //  **Q5. Course Selection Form**


    // const [Name, setName] = useState("")
    // const [Course, setCourse] = useState("")
    // const [showName, setshowName] = useState("")
    // const [showCourse, setshowCourse] = useState("")
    // const [Result, setResult] = useState("")

    // const Submit = (e) => {
    //     e.preventDefault()

    //     if (!Name || !Course) {
    //         setResult("Fill All Fields")
    //     }
    //     else {
    //         setshowName("Name :" +Name)
    //         setshowCourse("Course :" +Course)
    //         setResult("")
    //     }
    // }










    // **Q6. Checkbox Form**



// const [Name, setName] = useState("")
//     const [html, setHtml] = useState(false)
//     const [css, setCss] = useState(false)
//     const [js, setJs] = useState(false)
//     const [react, setReact] = useState(false)
//     const [node, setNode] = useState(false)

//     const [Result, setResult] = useState("")

//     const Submit = (e) => {
//         e.preventDefault()

//         let tech = ""

//         if (html) {
//             tech = tech + "HTML , "
//         }

//         if (css) {
//             tech = tech + "CSS , "
//         }

//         if (js) {
//             tech = tech + "JavaScript , "
//         }

//         if (react) {
//             tech = tech + "React ,"
//         }

//         if (node) {
//             tech = tech + "Node.js "
//         }

//         if (!Name || !tech) {
//             setResult("Fill All Fields")
//         }
//         else {
//             setResult(Name + " - " + tech)
//         }
//     }



















    //  **Q7. Password Validation Form**


// const [Password ,setPassword] =useState("")
// const [ConfirmPassword , setConfirmpassword] = useState("")

// const Check = (e) =>{
//     if(!Password || !ConfirmPassword){
//         alert("Please fill the details")
//         return false
//     }
//     if(Password === ConfirmPassword){
//         alert("Your Now Registered")
//     }
//     else{
//         alert("Password and Confirm Password not matched")
//     }
// }












    

        //  **Q8. Employee Details Form**


    // const [Name ,setName] = useState("")
    // const [Department ,setDepartment] = useState("")
    // const [Salary ,setSalary] = useState("")
    // const [City ,setCity] = useState("")

    // const [ShowName ,setShowName] = useState("")
    // const [ShowDepartment ,setShowDepartment] = useState("")
    // const [ShowSalary ,setShowSalary] = useState("")
    // const [ShowCity ,setShowCity] = useState("")

    // const [Show ,setShow] = useState(false)

    // const Check = () => {

    //     if(!Name || !Department || !Salary || !City){
    //         alert("Please fill the details")
    //         return false
    //     }

    //     setShowName(Name)
    //     setShowDepartment(Department)
    //     setShowSalary(Salary)
    //     setShowCity(City)

    //     setShow(true)
    // }















    //  **Q9. Feedback Form**


    // const [Name ,setName] = useState("")
    // const [Rating ,setRating] = useState("")
    // const [Comments ,setComments] = useState("")

    // const [ShowName ,setShowName] = useState("")
    // const [ShowRating ,setShowRating] = useState("")
    // const [ShowComments ,setShowComments] = useState("")

    // const [Show ,setShow] = useState(false)

    // const Check = () => {

    //     if(!Name || !Rating || !Comments){
    //         alert("Please fill the details")
    //         return false
    //     }

    //     setShowName(Name)
    //     setShowRating(Rating)
    //     setShowComments(Comments)

    //     setShow(true)
    // }












    //  **Q10. Form Reset Application**


    // const [Name ,setName] = useState("")
    // const [Email ,setEmail] = useState("")
    // const [Phone ,setPhone] = useState("")
    // const [Course ,setCourse] = useState("")

    // const [ShowName ,setShowName] = useState("")
    // const [ShowEmail ,setShowEmail] = useState("")
    // const [ShowPhone ,setShowPhone] = useState("")
    // const [ShowCourse ,setShowCourse] = useState("")

    // const [Show ,setShow] = useState(false)

    // const Submit = () => {

    //     if(!Name || !Email || !Phone || !Course){
    //         alert("Please fill the details")
    //         return false
    //     }

    //     setShowName(Name)
    //     setShowEmail(Email)
    //     setShowPhone(Phone)
    //     setShowCourse(Course)

    //     setShow(true)
    // }

    // const Reset = () => {
    //     setName("")
    //     setEmail("")
    //     setPhone("")
    //     setCourse("")

    //     setShowName("")
    //     setShowEmail("")
    //     setShowPhone("")
    //     setShowCourse("")

    //     setShow(false)
    // }

    return (
        <div>
            {/* <h1>Student Registration Form</h1>

      <form action="">
        <input type="text" name="" placeholder="Enter Name"
         value={Name} onChange={(e) =>setName(e.target.value)} /> <br /><br />
        <input type="email" name="" placeholder="Enter Email"
         value={email} onChange={(e) =>setemail(e.target.value)} /> <br /><br />
        <input type="number" name="" placeholder="Enter Age"
         value={Age} onChange={(e) =>setAge(e.target.value)} /> <br /><br />
        <input type="text" name="" placeholder="Enter Course Name"
         value={Course} onChange={(e) =>setCourse(e.target.value)} /> <br /><br />

         <button onClick={Submit}>Submit</button>


         <p>{Names}</p>
         <p>{Emails}</p>
         <p>{Ages}</p>
         <p>{Courses}</p>
      </form> */}











            {/* <br /><br /><br /> */}
            {/* <form action="">
        <input type="text" name="" placeholder="Enter Email"
         value={Email} onChange={(e) =>setEmail(e.target.value)} /> <br /><br />
        <input type="password" name="" placeholder="Enter Password"
         value={Pass} onChange={(e) =>setPass(e.target.value)} /> 
         <br /><br />
         <button onClick={Login}>Login</button>
         <p>{Result}</p>
         </form> */}




















            {/* <form action="">
        <input type="text" name="" placeholder="Enter Name"
         value={Naming} onChange={(e) =>setNaming(e.target.value)} /> <br /><br />
        <input type="email" name="" placeholder="Enter Email"
         value={emailing} onChange={(e) =>setemailing(e.target.value)} /> <br /><br />
        <input type="tel" name="" placeholder="Enter Mobile Num"
         value={number} onChange={(e) =>setnumber(e.target.value)} /> <br /><br />
        <input type="text" name="" placeholder="Enter Message"
         value={Message} onChange={(e) =>setMessage(e.target.value)} /> <br /><br />

         <button onClick={Submit}>Submit</button>


         <p>{Names}</p>
         <p>{Emails}</p>
         <p>{Ages}</p>
         <p>{Courses}</p>
      </form>  */}



















            {/* <form action="">
        <input type="text" name="" placeholder="Enter Name"
         value={Naming} onChange={(e) =>setNaming(e.target.value)} /><br /><br />
         <h5>Select Gender :</h5>
         <label>Male </label> 
         <input type="radio" name="gender" value="Male" onChange={(e) =>setgender(e.target.value)} /> <br />
         <label>Female </label> 
         <input type="radio" name="gender" value="Female" onChange={(e) =>setgender(e.target.value)} /> <br />
         <label>Other </label> 
         <input type="radio" name="gender" value="Other" onChange={(e) =>setgender(e.target.value)} /> <br />
         <button onClick={click}>Click</button>
         <p>{Names}</p>
         <p>{Gender}</p>
         </form> */}














            {/* <input type="text" placeholder="Enter Student Name" value={Name}
         onChange={(e) => setName(e.target.value)}/> <br /><br />
         <select value={Course} onChange={(e) => setCourse(e.target.value)}>
                    <option value="">Select Course</option>
                    <option value="BCA">BCA</option>
                    <option value="BBA">BBA</option>
                    <option value="MCA">MCA</option>
                    <option value="B.Com">B.Com</option>
                    <option value="BA">BA</option>
                </select><br /><br />
                <button onClick={Submit}>Submit</button>
                <p>{Result}</p>
                <p>{showName}</p>
                <p>{showCourse}</p> */}








                 {/* <form onSubmit={Submit}>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={Name}
                    onChange={(e) => setName(e.target.value)}
                />

                <br /><br />

                <label>HTML</label>
                <input type="checkbox" checked={html}
                    onChange={(e) => setHtml(e.target.checked)} />
                <br />

                <label>CSS</label>
                <input type="checkbox" checked={css}
                    onChange={(e) => setCss(e.target.checked)} />
                <br />

                <label>JavaScript</label>
                <input type="checkbox" checked={js}
                    onChange={(e) => setJs(e.target.checked)} />
                <br />

                <label>React</label>
                <input type="checkbox" checked={react}
                    onChange={(e) => setReact(e.target.checked)} />
                <br />

                <label>Node.js</label>
                <input type="checkbox" checked={node}
                    onChange={(e) => setNode(e.target.checked)} />

                <br /><br />

                <button type="submit">Submit</button>

                <p>{Result}</p>

            </form> */}












          {/* <label>Password</label>
          <input type="password" name="Password" value={Password} 
          onChange={(e) =>setPassword(e.target.value)}/> <br /> <br />
          <label>Confirm Password</label>
          <input type="text" name="ConfirmPassword" value={ConfirmPassword}
          onChange={(e) =>setConfirmpassword(e.target.value)} /> <br /> <br />

          <button onClick={Check}>Check</button> */}








          {/* <label>Name</label>
            <input type="text" value={Name}
            onChange={(e) =>setName(e.target.value)}/> <br /> <br />

            <label>Department</label>
            <input type="text" value={Department}
            onChange={(e) =>setDepartment(e.target.value)}/> <br /> <br />

            <label>Salary</label>
            <input type="number" value={Salary}
            onChange={(e) =>setSalary(e.target.value)}/> <br /> <br />

            <label>City</label>
            <input type="text" value={City}
            onChange={(e) =>setCity(e.target.value)}/> <br /> <br />

            <button onClick={Check}>Submit</button>

            {Show && (
                <table border="1">
                    <tr>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>City</th>
                    </tr>

                    <tr>
                        <td>{ShowName}</td>
                        <td>{ShowDepartment}</td>
                        <td>{ShowSalary}</td>
                        <td>{ShowCity}</td>
                    </tr>
                </table>
            )} */}




















           {/* <label>Name</label>
            <input type="text" value={Name}
            onChange={(e) =>setName(e.target.value)}/> <br /> <br />

            <label>Rating</label>
            <select value={Rating}
            onChange={(e) =>setRating(e.target.value)}>
                <option value="">Select Rating</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
            </select> <br /> <br />

            <label>Comments</label>
            <textarea value={Comments}
            onChange={(e) =>setComments(e.target.value)}/> <br /> <br />

            <button onClick={Check}>Submit</button>

            {Show && (
                <div>
                    <h3>Submitted Feedback</h3>
                    <p>Name: {ShowName}</p>
                    <p>Rating: {ShowRating}</p>
                    <p>Comments: {ShowComments}</p>
                </div>
            )} */}











            {/* <label>Name</label>
            <input type="text" value={Name}
            onChange={(e) =>setName(e.target.value)}/> <br /> <br />

            <label>Email</label>
            <input type="email" value={Email}
            onChange={(e) =>setEmail(e.target.value)}/> <br /> <br />

            <label>Phone</label>
            <input type="number" value={Phone}
            onChange={(e) =>setPhone(e.target.value)}/> <br /> <br />

            <label>Course</label>
            <input type="text" value={Course}
            onChange={(e) =>setCourse(e.target.value)}/> <br /> <br />

            <button onClick={Submit}>Submit</button>
            <button onClick={Reset}>Reset</button>

            {Show && (
                <div>
                    <h3>Student Details</h3>
                    <p>Name: {ShowName}</p>
                    <p>Email: {ShowEmail}</p>
                    <p>Phone: {ShowPhone}</p>
                    <p>Course: {ShowCourse}</p>
                </div>
            )} */}











        </div>
    )
}

export default FormHandling
