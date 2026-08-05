import axios  from "axios";


const signup = async (name,dob, contact, email, password) =>{
    try{
       const response = await axios.post("http://localhost:3000/auth/signup",{name,dob, contact, email, password})
       console.log("Signup Response:",response.data);
    } catch(error){
        console.log("Signup Error:", error);
    }
}

const signin = async (email, password) =>{
    try{
        const response = await axios.post("http://localhost:3000/auth/signin",{email, password})
        console.log("Login Response:",response.data);
        if (response.data.authToken) {
            localStorage.setItem("token", response.data.authToken);
        }

        return response.data;   // <-- ADD THIS
    } catch(error){
        console.log("Login Error:", error);
    }
}

export {signup, signin}