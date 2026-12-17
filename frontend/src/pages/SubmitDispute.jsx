import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Scale,
  LayoutDashboard,
  FilePlus2,
  ClipboardList,
  MessageSquareText,
  FileCheck2,
  Upload,
  ArrowLeft,
  ArrowRight,
  FileText,
  Info,
  X,
} from "lucide-react";

function SubmitDispute() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    claimant: "",
    respondent: "",
    email: "",
    description: "",
    desiredOutcome: "",
  });

  const [evidence, setEvidence] = useState([]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle evidence upload
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    setEvidence((previous) => [...previous, ...files]);

    e.target.value = "";
  };

  // Remove uploaded evidence
  const removeFile = (index) => {
    setEvidence((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  // Submit dispute
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.category) {
      alert("Please select a dispute category.");
      return;
    }

    const disputeData = {
      ...formData,

      evidence: evidence.map((file) => ({
        name: file.name,
        size: file.size,
        type: file.type,
      })),

      submittedAt: new Date().toISOString(),

      status: "Submitted",
    };

    // Save dispute information
    localStorage.setItem(
      "currentDispute",
      JSON.stringify(disputeData)
    );

    alert("Dispute submitted successfully!");

    // Navigate to AI Analysis
    navigate("/ai-analysis");
  };

  const inputStyle =
    "w-full border border-slate-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition";

  const labelStyle =
    "block text-sm font-semibold text-[#12304A] mb-2";

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-[#12304A] text-white flex-col p-6">

        <div className="flex items-center gap-3 mb-12">
          <div className="bg-teal-500 p-2 rounded-lg">
            <Scale size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold">AIDR</h1>
            <p className="text-xs text-slate-300">
              Artificial Dispute Resolution
            </p>
          </div>
        </div>

        <nav className="space-y-3">

          <Link
            to="/dashboard"
            className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-white/10"
          >
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link
            to="/submit-dispute"
            className="flex items-center gap-3 bg-teal-600 p-3 rounded-lg"
          >
            <FilePlus2 size={19} />
            Submit Dispute
          </Link>

          <Link
            to="/analysis"
            className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-white/10"
          >
            <ClipboardList size={19} />
            Dispute Analysis
          </Link>

          <Link
            to="/mediation"
            className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-white/10"
          >
            <MessageSquareText size={19} />
            Mediation Room
          </Link>

          <Link
            to="/agreement"
            className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-white/10"
          >
            <FileCheck2 size={19} />
            Agreements
          </Link>

        </nav>

        <div className="mt-auto">
          <Link
            to="/"
            className="flex items-center gap-3 p-3 text-slate-300 hover:bg-white/10 rounded-lg"
          >
            <ArrowLeft size={19} />
            Back to Home
          </Link>
        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-5 md:px-10 py-5">

          <h2 className="text-xl font-bold text-[#12304A]">
            Submit a Dispute
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Provide the necessary information to initiate your dispute resolution process.
          </p>

        </header>

        <div className="max-w-5xl mx-auto p-5 md:p-10">

          {/* Page Heading */}
          <div className="mb-8">

            <h1 className="text-2xl md:text-3xl font-bold text-[#12304A]">
              Dispute Information
            </h1>

            <p className="text-slate-500 mt-2">
              Fill in the details below so AIDR can understand your dispute.
            </p>

          </div>

          {/* Information Notice */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 flex gap-3 mb-8">

            <Info className="text-blue-600 shrink-0" size={22} />

            <p className="text-sm text-slate-600 leading-relaxed">
              Please provide accurate information. Your details and
              supporting documents will help the dispute resolution
              process. Avoid uploading unnecessary sensitive information.
            </p>

          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 md:p-8 space-y-8"
          >

            {/* Section 1 */}
            <section>

              <div className="flex items-center gap-3 mb-6">

                <div className="bg-teal-50 text-teal-700 p-2 rounded-lg">
                  <FileText size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#12304A]">
                    Basic Dispute Details
                  </h2>

                  <p className="text-xs text-slate-500">
                    Tell us what the dispute is about.
                  </p>
                </div>

              </div>

              <div className="space-y-5">

                <div>
                  <label className={labelStyle}>
                    Dispute Title *
                  </label>

                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter a short title for your dispute"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className={labelStyle}>
                    Dispute Category *
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={inputStyle}
                    required
                  >
                    <option value="">Select a category</option>
                    <option value="Consumer Dispute">Consumer Dispute</option>
                    <option value="Property Dispute">Property Dispute</option>
                    <option value="Financial Dispute">Financial Dispute</option>
                    <option value="Employment Dispute">Employment Dispute</option>
                    <option value="Business Dispute">Business Dispute</option>
                    <option value="Contract Dispute">Contract Dispute</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className={labelStyle}>
                    Describe Your Dispute *
                  </label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Explain what happened, when it happened, and why you are raising this dispute..."
                    className={inputStyle}
                    required
                  />
                </div>

              </div>

            </section>

            <hr className="border-slate-100" />

            {/* Section 2 */}
            <section>

              <div className="mb-6">

                <h2 className="text-lg font-bold text-[#12304A]">
                  Parties Involved
                </h2>

                <p className="text-xs text-slate-500 mt-1">
                  Provide information about the parties involved in the dispute.
                </p>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <label className={labelStyle}>
                    Your Name *
                  </label>

                  <input
                    type="text"
                    name="claimant"
                    value={formData.claimant}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className={labelStyle}>
                    Other Party's Name *
                  </label>

                  <input
                    type="text"
                    name="respondent"
                    value={formData.respondent}
                    onChange={handleChange}
                    placeholder="Enter the other party's name"
                    className={inputStyle}
                    required
                  />
                </div>

                <div className="md:col-span-2">

                  <label className={labelStyle}>
                    Contact Email *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    className={inputStyle}
                    required
                  />

                </div>

              </div>

            </section>

            <hr className="border-slate-100" />

            {/* Section 3 */}
            <section>

              <div className="mb-6">

                <h2 className="text-lg font-bold text-[#12304A]">
                  Desired Resolution
                </h2>

                <p className="text-xs text-slate-500 mt-1">
                  Explain what outcome you are hoping to achieve.
                </p>

              </div>

              <textarea
                name="desiredOutcome"
                value={formData.desiredOutcome}
                onChange={handleChange}
                rows="4"
                placeholder="Describe the solution or settlement you would consider acceptable..."
                className={inputStyle}
                required
              />

            </section>

            <hr className="border-slate-100" />

            {/* Section 4 */}
            <section>

              <div className="flex items-center gap-3 mb-6">

                <div className="bg-teal-50 text-teal-700 p-2 rounded-lg">
                  <Upload size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#12304A]">
                    Supporting Evidence
                  </h2>

                  <p className="text-xs text-slate-500">
                    Upload documents that support your claim.
                  </p>
                </div>

              </div>

              <label className="border-2 border-dashed border-slate-200 hover:border-teal-500 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition">

                <div className="bg-teal-50 text-teal-700 p-4 rounded-full mb-4">
                  <Upload size={25} />
                </div>

                <p className="font-semibold text-[#12304A]">
                  Click to upload evidence
                </p>

                <p className="text-xs text-slate-400 mt-2">
                  PDF, DOC, DOCX, JPG or PNG
                </p>

                <input
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  className="hidden"
                />

              </label>

              {/* Uploaded Files */}
              {evidence.length > 0 && (

                <div className="mt-5 space-y-3">

                  {evidence.map((file, index) => (

                    <div
                      key={`${file.name}-${index}`}
                      className="flex items-center justify-between bg-slate-50 border border-slate-200 p-3 rounded-lg"
                    >

                      <div className="flex items-center gap-3 min-w-0">

                        <FileText
                          size={20}
                          className="text-teal-600 shrink-0"
                        />

                        <div className="min-w-0">

                          <p className="text-sm font-medium text-[#12304A] truncate">
                            {file.name}
                          </p>

                          <p className="text-xs text-slate-400">
                            {(file.size / 1024).toFixed(1)} KB
                          </p>

                        </div>

                      </div>

                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X size={19} />
                      </button>

                    </div>

                  ))}

                </div>

              )}

            </section>

            {/* Submit Buttons */}
            <div className="flex flex-col sm:flex-row justify-between gap-4 pt-5 border-t border-slate-100">

              <Link
                to="/dashboard"
                className="flex items-center justify-center gap-2 border border-slate-200 text-slate-600 px-6 py-3 rounded-lg hover:bg-slate-50 font-semibold"
              >
                <ArrowLeft size={18} />
                Cancel
              </Link>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-7 py-3 rounded-lg font-semibold transition"
              >
                Submit Dispute
                <ArrowRight size={18} />
              </button>

            </div>

          </form>

        </div>

      </main>

    </div>
  );
}

export default SubmitDispute;