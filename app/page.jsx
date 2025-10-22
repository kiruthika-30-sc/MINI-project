"use client";
import {useState} from "react"
import "./css/register_.css";

const register = () =>
{
    let [datas,setDatas] = useState({ name: "", email: "", password: "" });
    let [res_db,setres_db] = useState("");

    const callApi = async (e) => {
    e.preventDefault();
    setres_db(""); // clear message

    try {
        const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" }, // ✅ fixed key
        body: JSON.stringify(datas),
        });

        const response_json = await response.json(); // ✅ declare with const

        if (!response.ok) {
        setres_db(response_json.message || "❌ Registration failed");
        return;
        }

        setres_db(response_json.message || "✅ Registered successfully!");
    } catch (error) {
        console.error("Error:", error);
        setres_db("⚠️ Server error. Try again later.");
    }
    };

    return(
        <>
            <div>
                <div className="container">
                <form onSubmit={callApi} >
                    <h1 style={{ textAlign: "center" }}>REGISTER FORM</h1>
                    <label >Name</label>
                    <input id="in"
                        type="text"
                        value={datas.name}
                        onChange={(e)=>setDatas({...datas,name: e.target.value} )}
                        placeholder="Enter your name"
                        required
                    />

                    <label >Email</label>
                    <input
                        type="email"
                        value={datas.email}
                        onChange={(e)=>setDatas({...datas,email: e.target.value} )}
                        placeholder="you@example.com"
                        required
                    />

                    <label >Password</label>
                    <input id="pass"
                        type="password"
                        value={datas.password}
                        onChange={(e)=>setDatas({...datas,password: e.target.value} )}
                        placeholder="••••••••"
                        required
                    />
                    <br/>
                    <button type="submit">Register</button>
                    {res_db && (
                    <p
                    className={`mt-4 text-center text-sm font-medium ${
                    res_db.includes("✅") ? "text-green-600" : "text-red-500"
                    }`}
                    >
                    {res_db}
                </p>
                )}     
                <p className="my-text">
                Already have an account?{" "}
                <a href="/login" className="login-link">
                    Login
                </a>
                </p>               
                </form>
            </div>
        </div>
        </>
    );
}

export default register