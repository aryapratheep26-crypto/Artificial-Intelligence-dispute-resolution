import {
  Scale,
  ShieldCheck,
  BrainCircuit,
  FileSearch,
  MessageSquareText,
  ArrowRight,
  CheckCircle2,
  Gavel,
  Users,
  Clock,
  ChevronRight
} from "lucide-react";

import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#14243A]">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 md:px-16 py-6 bg-white border-b border-gray-100">

        <Link to="/" className="flex items-center gap-2">
          <div className="bg-[#12304A] p-2 rounded-xl">
            <Scale className="text-white" size={25} />
          </div>

          <h1 className="text-2xl font-bold tracking-tight">
            AI<span className="text-teal-600">DR</span>
          </h1>
        </Link>

        <div className="hidden md:flex items-center gap-9 text-sm font-medium text-gray-600">
          <a href="#home" className="hover:text-teal-600">Home</a>
          <a href="#about" className="hover:text-teal-600">About</a>
          <a href="#features" className="hover:text-teal-600">Features</a>
          <a href="#process" className="hover:text-teal-600">How It Works</a>
        </div>

        <div className="flex items-center gap-4">

          <Link
            to="/login"
            className="hidden sm:block font-semibold text-sm hover:text-teal-600"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-[#12304A] text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-teal-700 transition"
          >
            Get Started
          </Link>

        </div>
      </nav>


      {/* HERO SECTION */}
      <section id="home" className="px-8 md:px-16 py-20 md:py-28">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          <div>

            <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-2 rounded-full text-sm font-semibold mb-7">
              <ShieldCheck size={17} />
              Intelligent Dispute Resolution
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-tight">
              Resolve Disputes.
              <span className="block text-teal-600">
                Restore Trust.
              </span>
            </h1>

            <p className="text-gray-500 text-lg leading-8 mt-7 max-w-lg">
              AIDR uses Artificial Intelligence to simplify dispute
              resolution, facilitate fair communication and help
              individuals discover mutually acceptable solutions.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">

              <Link
                to="/register"
                className="flex items-center gap-3 bg-[#12304A] text-white px-7 py-4 rounded-xl font-semibold hover:bg-teal-700 transition"
              >
                Start a Dispute
                <ArrowRight size={19} />
              </Link>

              <a
                href="#features"
                className="flex items-center gap-2 border border-gray-300 px-7 py-4 rounded-xl font-semibold hover:bg-white transition"
              >
                Explore Platform
                <ChevronRight size={19} />
              </a>

            </div>

            <div className="flex items-center gap-3 mt-10 text-sm text-gray-500">
              <CheckCircle2 className="text-teal-600" size={19} />
              AI-assisted • Accessible • Transparent
            </div>

          </div>


          {/* HERO VISUAL */}
          <div className="relative">

            <div className="absolute -inset-5 bg-teal-100 rounded-[40px] blur-2xl opacity-50"></div>

            <div className="relative bg-[#12304A] rounded-3xl p-9 md:p-12 text-white shadow-2xl">

              <div className="flex justify-between items-center mb-12">

                <div>
                  <p className="text-teal-300 text-sm font-medium">
                    AIDR INTELLIGENCE
                  </p>

                  <h2 className="text-2xl font-bold mt-2">
                    Mediation Overview
                  </h2>
                </div>

                <BrainCircuit size={42} className="text-teal-300" />

              </div>


              <div className="bg-white/10 rounded-2xl p-6 mb-5">

                <div className="flex items-center gap-3">

                  <FileSearch className="text-teal-300" size={25} />

                  <div>
                    <p className="font-semibold">Dispute Analysis</p>

                    <p className="text-gray-300 text-xs mt-1">
                      Understanding both parties' concerns
                    </p>
                  </div>

                </div>

                <div className="h-2 bg-white/20 rounded-full mt-5">
                  <div className="h-2 w-4/5 bg-teal-400 rounded-full"></div>
                </div>

              </div>


              <div className="grid grid-cols-2 gap-4">

                <div className="bg-white/10 rounded-2xl p-5">
                  <Users className="text-teal-300 mb-3" size={25} />

                  <p className="font-semibold">Two Parties</p>

                  <p className="text-xs text-gray-300 mt-1">
                    Balanced perspectives
                  </p>
                </div>

                <div className="bg-white/10 rounded-2xl p-5">
                  <MessageSquareText className="text-teal-300 mb-3" size={25} />

                  <p className="font-semibold">AI Mediation</p>

                  <p className="text-xs text-gray-300 mt-1">
                    Settlement exploration
                  </p>
                </div>

              </div>


              <div className="mt-5 bg-teal-500/20 border border-teal-400/30 rounded-xl p-4 flex items-center gap-3">

                <ShieldCheck className="text-teal-300" />

                <p className="text-sm text-teal-100">
                  Supporting informed and fair resolutions
                </p>

              </div>

            </div>
          </div>

        </div>
      </section>


      {/* ABOUT SECTION */}
      <section id="about" className="bg-white py-20 px-8 md:px-16">

        <div className="max-w-4xl mx-auto text-center">

          <p className="text-teal-600 font-bold tracking-widest text-sm">
            ABOUT AIDR
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-4">
            Making Dispute Resolution
            <span className="text-teal-600">
              {" "}Accessible to Everyone
            </span>
          </h2>

          <p className="text-gray-500 text-lg leading-8 mt-6">
            Traditional dispute resolution can be complicated,
            expensive and time-consuming. AIDR brings intelligent
            technology into the process, helping people understand
            disputes, communicate effectively and explore possible
            settlements.
          </p>

        </div>
      </section>


      {/* FEATURES SECTION */}
      <section id="features" className="py-20 px-8 md:px-16">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">

            <p className="text-teal-600 font-bold text-sm tracking-widest">
              OUR CAPABILITIES
            </p>

            <h2 className="text-4xl font-bold mt-4">
              Intelligent Features
            </h2>

            <p className="text-gray-500 mt-4">
              Technology designed to simplify every stage of dispute resolution.
            </p>

          </div>


          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {[
              {
                icon: BrainCircuit,
                title: "AI Dispute Analysis",
                desc: "Analyze dispute descriptions and identify important issues."
              },
              {
                icon: Scale,
                title: "Dispute Classification",
                desc: "Automatically categorize disputes based on their nature."
              },
              {
                icon: FileSearch,
                title: "Evidence Analysis",
                desc: "Extract and examine relevant information from uploaded documents."
              },
              {
                icon: MessageSquareText,
                title: "AI Mediation",
                desc: "Help both parties explore possible mutually acceptable settlements."
              },
              {
                icon: ShieldCheck,
                title: "Legal Information",
                desc: "Provide understandable information about relevant legal concepts."
              },
              {
                icon: Gavel,
                title: "Agreement Generation",
                desc: "Prepare draft settlement agreements for review and approval."
              }
            ].map((feature, index) => {

              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >

                  <div className="bg-teal-50 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                    <Icon size={27} className="text-teal-700" />
                  </div>

                  <h3 className="text-xl font-bold mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-gray-500 leading-7">
                    {feature.desc}
                  </p>

                </div>
              );

            })}

          </div>

        </div>
      </section>


      {/* HOW IT WORKS */}
      <section id="process" className="bg-[#12304A] text-white py-20 px-8 md:px-16">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">

            <p className="text-teal-300 font-bold tracking-widest text-sm">
              SIMPLE PROCESS
            </p>

            <h2 className="text-4xl font-bold mt-4">
              How AIDR Works
            </h2>

          </div>


          <div className="grid md:grid-cols-4 gap-10">

            {[
              {
                number: "01",
                title: "Submit Dispute",
                desc: "Describe your issue and provide relevant evidence."
              },
              {
                number: "02",
                title: "AI Analysis",
                desc: "AI examines the dispute and identifies key concerns."
              },
              {
                number: "03",
                title: "Explore Solutions",
                desc: "Both parties review possible settlement options."
              },
              {
                number: "04",
                title: "Reach Agreement",
                desc: "Prepare a draft agreement for both parties to review."
              }
            ].map((step, index) => (

              <div key={index} className="text-center">

                <div className="text-5xl font-bold text-teal-400 mb-6">
                  {step.number}
                </div>

                <h3 className="text-xl font-bold mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-300 leading-7">
                  {step.desc}
                </p>

              </div>

            ))}

          </div>

        </div>
      </section>


      {/* CTA SECTION */}
      <section className="py-20 px-8">

        <div className="max-w-5xl mx-auto bg-teal-50 rounded-3xl p-10 md:p-16 text-center">

          <Clock size={40} className="text-teal-700 mx-auto mb-5" />

          <h2 className="text-3xl md:text-4xl font-bold">
            Every Dispute Deserves a Fair Opportunity for Resolution.
          </h2>

          <p className="text-gray-500 mt-5 max-w-2xl mx-auto leading-7">
            Take the first step towards understanding your dispute
            and exploring possible solutions.
          </p>

          <Link
            to="/register"
            className="inline-flex items-center mt-8 bg-[#12304A] text-white px-8 py-4 rounded-xl font-semibold hover:bg-teal-700 transition"
          >
            Get Started
            <ArrowRight className="ml-2" size={18} />
          </Link>

        </div>
      </section>


      {/* FOOTER */}
      <footer className="bg-[#0B1E30] text-white px-8 md:px-16 py-10">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">

          <div>

            <h2 className="text-2xl font-bold">
              AI<span className="text-teal-400">DR</span>
            </h2>

            <p className="text-gray-400 mt-3 text-sm">
              Intelligent Dispute Resolution.
            </p>

          </div>

          <p className="text-gray-400 text-sm self-center">
            © 2026 AIDR. All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Home;