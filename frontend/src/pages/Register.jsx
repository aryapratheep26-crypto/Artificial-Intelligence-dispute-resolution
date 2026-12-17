import { useState } from "react";
import { Link } from "react-router-dom";
import { Scale, User, Mail, Lock, ArrowRight } from "lucide-react";

function Register() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Registration interface working! Backend will be connected later.");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-6 py-12">

      <div className="w-full max-w-xl bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100">

        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <Scale size={30} className="text-teal-700" />
          <h1 className="text-3xl font-bold text-[#12304A]">
            AI<span className="text-teal-600">DR</span>
          </h1>
        </Link>

        <div className="text-center mb-9">
          <p className="text-teal-700 font-semibold text-sm tracking-widest">
            JOIN AIDR
          </p>

          <h2 className="text-3xl font-bold text-[#12304A] mt-3">
            Create Your Account
          </h2>

          <p className="text-gray-500 mt-3">
            Start your journey towards simpler dispute resolution.
          </p>
        </div>


        <form onSubmit={handleSubmit} className="space-y-5">

          {[
            { label: "Full Name", key: "name", icon: User, type: "text", placeholder: "Enter your full name" },
            { label: "Email Address", key: "email", icon: Mail, type: "email", placeholder: "Enter your email" },
            { label: "Password", key: "password", icon: Lock, type: "password", placeholder: "Create a password" },
            { label: "Confirm Password", key: "confirmPassword", icon: Lock, type: "password", placeholder: "Confirm your password" },
          ].map((field) => {

            const Icon = field.icon;

            return (
              <div key={field.key}>

                <label className="block text-sm font-semibold mb-2">
                  {field.label}
                </label>

                <div className="flex items-center border border-gray-200 rounded-xl px-4">
                  <Icon size={19} className="text-gray-400" />

                  <input
                    type={field.type}
                    required
                    placeholder={field.placeholder}
                    className="w-full p-4 outline-none"
                    value={formData[field.key]}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        [field.key]: e.target.value,
                      })
                    }
                  />

                </div>

              </div>
            );
          })}


          <button
            type="submit"
            className="w-full flex items-center justify-center gap-3 bg-[#12304A] text-white py-4 rounded-xl font-semibold hover:bg-teal-700 transition"
          >
            Create Account
            <ArrowRight size={19} />
          </button>

        </form>


        <p className="text-center text-gray-500 mt-8">
          Already have an account?{" "}
          <Link to="/login" className="text-teal-700 font-bold">
            Sign In
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Register;