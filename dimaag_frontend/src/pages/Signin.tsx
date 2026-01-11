import axios from "axios";
import { useRef, useState } from "react"
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

const Signin = () => {
        const [loading, setLoading] = useState(false);

        const emailRef = useRef<HTMLInputElement>(null);
        const passwordRef = useRef<HTMLInputElement>(null);
        const navigate = useNavigate();

        function signin(){
            setLoading(true);
            const email = emailRef.current?.value;
            const password = passwordRef.current?.value;
            console.log(email, password);

            axios.post(`${BACKEND_URL}/api/v1/signin`, {
                email,
                password
            }).then((res) => {
                console.log(res);
                const token = res.data.token;
                setLoading(false);
                localStorage.setItem("brainly_token", token);
                navigate("/dashboard");
            }).catch((err) => {
                console.log(err);
                setLoading(false);
            })
        }

  return (
    <div className="flex w-screen h-screen items-center justify-center bg-(--gray-dark)">
    <div className="flex items-center justify-center h-full min-w-96 transform -translate-y-8">
      <div className="bg-white rounded-md shadow-md outline-slate-200 p-8 max-w-md w-full  border border-gray-100 shadow-md">
        <h1 className="text-3xl font-bold text-center mb-8">Sign In</h1>
        <form className="flex flex-col gap-4">
          <label className="block text-sm font-medium text-gray-700" htmlFor="email">
            Email
          </label>
          <input ref={emailRef} className="w-full rounded-md border border-gray-300 p-2" type="email" id="email" name="email" placeholder="Email" />
          <label className="block text-sm font-medium text-gray-700" htmlFor="password">
            Password
          </label>
          <input ref={passwordRef} className="w-full rounded-md border border-gray-300 p-2" type="password" id="password" name="password" placeholder="Password" />
          <button onClick={signin} className="bg-(--purple-dark) text-white hover:opacity-90 w-full rounded-md px-4 py-2 mt-4" type="submit" disabled={loading}>{loading ? <Spinner /> : "Sign In"}</button>
        </form>

        <p className="mt-4 text-sm text-center">Don't have an account? <a href="/signup" className="text-(--purple-dark) underline">Sign Up</a></p>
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

export default Signin;