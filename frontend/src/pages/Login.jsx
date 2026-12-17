import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Scale, Mail, Lock, ArrowRight, ShieldCheck } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login interface working! Authentication will be connected later.");
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-[#F8FAFC]">

      {/* LEFT SECTION */}
      <div className="hidden md:flex flex-col justify-between bg-[#12304A] p-14 text-white">

        <Link to="/" className="flex items-center gap-3">
          <Scale size={32} className="text-teal-400" />
          <span className="text-3xl font-bold">
            AI<span className="text-teal-400">DR</span>
          </span>
        </Link>

        <div>
          <h1 className="text-5xl font-bold leading-tight">
            Resolve Conflicts.
            <span className="block text-teal-400">
              Build Understanding.
            </span>
          </h1>

          <p className="text-gray-300 text-lg leading-8 mt-7 max-w-md">
            Access intelligent dispute analysis and explore
            fair solutions through AI-assisted mediation.
          </p>

          <div className="mt-10 flex items-center gap-3 text-teal-300">
            <ShieldCheck size={23} />
            <span>Secure and transparent dispute management</span>
          </div>
        </div>

        <p className="text-gray-400 text-sm">
          © 2026 AIDR. All rights reserved.
        </p>

      </div>


      {/* RIGHT SECTION */}
      <div className="flex items-center justify-center px-7 py-14">

        <div className="w-full max-w-md">

          <Link to="/" className="md:hidden flex items-center gap-2 mb-12">
            <Scale className="text-teal-700" size={28} />
            <span className="text-2xl font-bold">
              AI<span className="text-teal-600">DR</span>
            </span>
          </Link>

          <p className="text-teal-700 font-semibold text-sm tracking-wider">
            WELCOME BACK
          </p>

          <h2 className="text-4xl font-bold mt-3 text-[#12304A]">
            Sign in to AIDR
          </h2>

          <p className="text-gray-500 mt-3">
            Enter your credentials to access your account.
          </p>


          <form onSubmit={handleSubmit} className="mt-9 space-y-6">

            <div>
              <label className="block font-semibold text-sm mb-2">
                Email Address
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 bg-white">
                <Mail size={19} className="text-gray-400" />

                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="w-full p-4 outline-none bg-transparent"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
            </div>


            <div>
              <label className="block font-semibold text-sm mb-2">
                Password
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 bg-white">
                <Lock size={19} className="text-gray-400" />

                <input
                  type="password"
                  required
                  placeholder="Enter your password"
                  className="w-full p-4 outline-none bg-transparent"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
              </div>
            </div>


            <div className="flex justify-end">
              <button type="button" className="text-sm text-teal-700 font-semibold">
                Forgot Password?
              </button>
            </div>


            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 bg-[#12304A] text-white py-4 rounded-xl font-semibold hover:bg-teal-700 transition"
            >
              Sign In
              <ArrowRight size={19} />
            </button>

          </form>


          <p className="text-center text-gray-500 mt-8">
            Don't have an account?{" "}
            <Link to="/register" className="text-teal-700 font-bold">
              Create Account
            </Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;