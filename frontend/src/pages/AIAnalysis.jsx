import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  BrainCircuit,
  Scale,
  FileText,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  Lightbulb,
  User,
  Calendar,
  ClipboardList,
  MessageSquareText,
  FileCheck2,
  LayoutDashboard,
  Upload,
  Loader2,
} from "lucide-react";

function AIAnalysis() {
  // Retrieve submitted dispute
  const dispute = JSON.parse(
    localStorage.getItem("currentDispute") || "null"
  );

  // Analysis states
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Connect to Flask backend
  useEffect(() => {
    if (!dispute) return;

    const analyzeDispute = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("http://127.0.0.1:5000/analyze", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(dispute),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Analysis failed");
        }

        setAnalysis(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    analyzeDispute();
  }, []);

  // Handle missing dispute
  if (!dispute) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
        <AlertTriangle size={50} className="text-yellow-500 mb-4" />

        <h1 className="text-2xl font-bold text-[#12304A]">
          No Dispute Found
        </h1>

        <p className="text-slate-500 mt-2 mb-6">
          Please submit a dispute before viewing its analysis.
        </p>

        <Link
          to="/submit-dispute"
          className="bg-teal-600 text-white px-6 py-3 rounded-lg"
        >
          Submit Dispute
        </Link>
      </div>
    );
  }

  const formattedDate = new Date(
    dispute.submittedAt
  ).toLocaleDateString();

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
            className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-white/10"
          >
            <Upload size={19} />
            Submit Dispute
          </Link>

          <Link
            to="/ai-analysis"
            className="flex items-center gap-3 bg-teal-600 p-3 rounded-lg"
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
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-5 md:px-10 py-5">
          <h2 className="text-xl font-bold text-[#12304A]">
            AI Dispute Analysis
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Review your submitted dispute and analysis.
          </p>
        </header>

        <div className="max-w-6xl mx-auto p-5 md:p-10">

          {/* Page Heading */}
          <div className="flex items-center gap-3 mb-8">

            <div className="bg-teal-100 text-teal-700 p-3 rounded-xl">
              <BrainCircuit size={32} />
            </div>

            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#12304A]">
                Dispute Overview
              </h1>

              <p className="text-slate-500 text-sm mt-1">
                Review your submitted case information and analysis.
              </p>
            </div>

          </div>

          {/* Submission Status */}
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-5 mb-7">

            <div className="flex items-center gap-3">
              <CheckCircle className="text-teal-600" size={25} />

              <div>
                <h2 className="font-semibold text-teal-800">
                  Dispute Submitted Successfully
                </h2>

                <p className="text-sm text-slate-600">
                  Your dispute information has been saved.
                </p>
              </div>
            </div>

          </div>

          {/* AI Analysis Section */}
          <div className="bg-white border border-teal-200 rounded-xl p-6 mb-7 shadow-sm">

            <h2 className="text-xl font-bold text-[#12304A] flex items-center gap-2 mb-5">
              <BrainCircuit className="text-teal-600" />
              AI Dispute Analysis
            </h2>

            {loading && (
              <div className="flex items-center gap-3 text-teal-700">
                <Loader2 className="animate-spin" />
                <p>Analyzing your dispute. Please wait...</p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
                <p className="font-semibold">Analysis Error</p>
                <p className="text-sm mt-1">{error}</p>
              </div>
            )}

            {analysis && (
              <div className="space-y-5">

                <div className="bg-slate-50 rounded-lg p-4">
                  <h3 className="font-semibold text-[#12304A] mb-2">
                    Dispute Category
                  </h3>
                  <p className="text-slate-600">
                    {analysis.category}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-lg p-4">
                  <h3 className="font-semibold text-[#12304A] mb-2">
                    Case Summary
                  </h3>
                  <p className="text-slate-600 leading-7">
                    {analysis.summary}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-lg p-4">
                  <h3 className="font-semibold text-[#12304A] mb-2">
                    Case Strength
                  </h3>
                  <p className="text-slate-600">
                    {analysis.strength}
                  </p>
                </div>

                <div className="bg-teal-50 rounded-lg p-4">
                  <h3 className="font-semibold text-teal-800 mb-2">
                    Recommendation
                  </h3>
                  <p className="text-teal-700 leading-7">
                    {analysis.recommendation}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-green-700 font-semibold">
                  <CheckCircle size={19} />
                  {analysis.status}
                </div>

              </div>
            )}

          </div>

          {/* Dispute Summary */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6 shadow-sm">

            <h2 className="text-xl font-bold text-[#12304A] flex items-center gap-2 mb-5">
              <FileText className="text-teal-600" />
              Dispute Summary
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <p className="text-sm text-slate-400">Dispute Title</p>
                <p className="font-semibold text-[#12304A] mt-1">
                  {dispute.title}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-400">Category</p>
                <p className="font-semibold text-[#12304A] mt-1">
                  {dispute.category}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-400">Submission Date</p>
                <p className="font-semibold text-[#12304A] mt-1 flex items-center gap-2">
                  <Calendar size={16} />
                  {formattedDate}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-400">Status</p>
                <span className="inline-block mt-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                  {dispute.status}
                </span>
              </div>

            </div>

            <hr className="my-5 border-slate-100" />

            <h3 className="font-semibold text-[#12304A] mb-2">
              Description
            </h3>

            <p className="text-slate-600 leading-7">
              {dispute.description}
            </p>

          </div>

          {/* Parties */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="font-bold text-teal-700 mb-4 flex items-center gap-2">
                <User size={20} />
                Claimant
              </h2>

              <p className="text-xl font-semibold text-[#12304A]">
                {dispute.claimant}
              </p>

              <p className="text-sm text-slate-500 mt-2">
                {dispute.email}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="font-bold text-blue-700 mb-4 flex items-center gap-2">
                <User size={20} />
                Respondent
              </h2>

              <p className="text-xl font-semibold text-[#12304A]">
                {dispute.respondent}
              </p>
            </div>

          </div>

          {/* Case Information */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6">

            <h2 className="text-xl font-bold text-[#12304A] mb-5 flex items-center gap-2">
              <AlertTriangle className="text-yellow-500" />
              Case Information
            </h2>

            <div className="bg-slate-50 rounded-lg p-5 mb-5">
              <p className="font-semibold text-[#12304A] mb-2">
                Dispute Category
              </p>
              <p className="text-slate-600">
                {dispute.category}
              </p>
            </div>

            <div className="bg-slate-50 rounded-lg p-5">
              <p className="font-semibold text-[#12304A] mb-2">
                Desired Resolution
              </p>
              <p className="text-slate-600 leading-7">
                {dispute.desiredOutcome}
              </p>
            </div>

          </div>

          {/* Evidence */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6">

            <h2 className="text-xl font-bold text-[#12304A] flex items-center gap-2 mb-4">
              <FileText className="text-teal-600" />
              Supporting Evidence
            </h2>

            {dispute.evidence && dispute.evidence.length > 0 ? (
              <div className="space-y-3">
                {dispute.evidence.map((file, index) => (
                  <div
                    key={index}
                    className="bg-slate-50 border border-slate-200 p-4 rounded-lg flex justify-between"
                  >
                    <p className="text-sm font-medium text-[#12304A]">
                      {file.name}
                    </p>

                    <p className="text-xs text-slate-400">
                      {(file.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-500 text-sm">
                No supporting documents uploaded.
              </p>
            )}

          </div>

          {/* Desired Settlement */}
          <div className="bg-white border border-teal-200 rounded-xl p-6 mb-7">

            <h2 className="text-xl font-bold text-[#12304A] flex items-center gap-2 mb-4">
              <Lightbulb className="text-yellow-500" />
              Desired Settlement
            </h2>

            <p className="text-slate-600 leading-7">
              The claimant is seeking the following resolution:
            </p>

            <div className="bg-teal-50 rounded-lg p-5 mt-4">
              <p className="text-teal-800 font-medium">
                {dispute.desiredOutcome}
              </p>
            </div>

          </div>

          {/* Disclaimer */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-7">
            <p className="text-sm text-blue-800">
              This prototype provides a basic rule-based dispute assessment.
              It is not a verified AI legal opinion or a legal determination.
              Consult a qualified legal professional for legal advice.
            </p>
          </div>

          {/* Next Step */}
          <div className="flex flex-col sm:flex-row justify-between gap-4">

            <Link
              to="/dashboard"
              className="border border-slate-300 text-slate-600 px-6 py-3 rounded-lg text-center font-semibold hover:bg-slate-100"
            >
              Back to Dashboard
            </Link>

            <Link
              to="/mediation"
              className="flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              Proceed to Mediation
              <ArrowRight size={19} />
            </Link>

          </div>

        </div>
      </main>
    </div>
  );
}

export default AIAnalysis;