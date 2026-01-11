import axios from "axios";
import { useRef, useState } from "react"
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

const Signup = () => {
    const [loading, setLoading] = useState(false);

    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

    const navigate = useNavigate();

    function signup(){
        setLoading(true);
        const name = nameRef.current?.value;
        const email = emailRef.current?.value;
        const password = passwordRef.current?.value;
        console.log(name, email, password);

        axios.post(`${BACKEND_URL}/api/v1/signup`, {
            name,
            email,
            password
        }).then((res) => {
            console.log(res);
            setLoading(false);
            navigate("/signin");
        }).catch((err) => {
            console.log(err);
            setLoading(false);
        })
    }

  return (
    <div className="flex w-screen h-screen items-center justify-center bg-(--gray-dark)">
    <div className="flex items-center justify-center h-full min-w-96 transform -translate-y-8">
      <div className="bg-white rounded-md shadow-md outline-slate-200 p-8 max-w-md w-full border border-gray-100 ">
        <h1 className="text-3xl font-bold text-center mb-8">Sign Up</h1>
        <form className="flex flex-col gap-4">
          <label className="block text-sm font-medium text-gray-700" htmlFor="name">
            Name
          </label>
          <input ref={nameRef} className="w-full rounded-md border border-gray-300 p-2" type="text" id="name" name="name" placeholder="Name" />
          <label className="block text-sm font-medium text-gray-700" htmlFor="email">
            Email
          </label>
          <input ref={emailRef} className="w-full rounded-md border border-gray-300 p-2" type="email" id="email" name="email" placeholder="Email" />
          <label className="block text-sm font-medium text-gray-700" htmlFor="password">
            Password
          </label>
          <input ref={passwordRef} className="w-full rounded-md border border-gray-300 p-2" type="password" id="password" name="password" placeholder="Password" />
          <button onClick={signup} className="bg-(--purple-dark) text-white hover:opacity-90 w-full rounded-md px-4 py-2 mt-4" type="submit" disabled={loading}>{loading ? <Spinner /> : "Sign Up"}</button>
        </form>
      </div>
    </div>
    </div>
  )
}

const Spinner = () => (
    <div className="w-full flex items-center justify-center">
        <div className="flex-col gap-4 w-full flex items-center justify-center">
        <div
            className="w-10 h-10 border-4 border-transparent text-(--purple-light) text-4xl animate-spin flex items-center justify-center border-t-(--purple-light) rounded-full"
        >
            <div
            className="w-7 h-7 border-4 border-transparent text-white text-2xl animate-spin flex items-center justify-center border-t-white rounded-full"
            ></div>
        </div>
        </div>

    </div>
)

export default Signup