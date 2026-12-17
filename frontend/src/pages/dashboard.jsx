import {
  Scale,
  LayoutDashboard,
  FilePlus2,
  ClipboardList,
  MessageSquareText,
  FileCheck2,
  Settings,
  Bell,
  Search,
  ChevronRight,
  Clock3,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Plus,
} from "lucide-react";

import { Link } from "react-router-dom";

function Dashboard() {
  const disputes = [
    {
      id: "ADR-2026-001",
      title: "Property Rental Disagreement",
      category: "Property",
      date: "Dec 15, 2026",
      status: "Under Review",
    },
    {
      id: "ADR-2026-002",
      title: "Online Purchase Refund",
      category: "Consumer",
      date: "Dec 12, 2026",
      status: "In Mediation",
    },
    {
      id: "ADR-2026-003",
      title: "Service Payment Dispute",
      category: "Financial",
      date: "Dec 08, 2026",
      status: "Resolved",
    },
  ];

  const stats = [
    {
      title: "Total Disputes",
      value: "12",
      description: "All submitted disputes",
      icon: ClipboardList,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Pending Disputes",
      value: "05",
      description: "Awaiting resolution",
      icon: Clock3,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Resolved Disputes",
      value: "07",
      description: "Successfully resolved",
      icon: CheckCircle2,
      color: "bg-green-50 text-green-600",
    },
  ];

  const getStatusStyle = (status) => {
    if (status === "Resolved") {
      return "bg-green-50 text-green-700";
    }

    if (status === "In Mediation") {
      return "bg-blue-50 text-blue-700";
    }

    return "bg-amber-50 text-amber-700";
  };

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
            className="flex items-center gap-3 bg-teal-600 p-3 rounded-lg"
          >
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link
            to="/submit-dispute"
            className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-white/10"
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

        <div className="mt-auto space-y-3">

          <Link
            to="/"
            className="flex items-center gap-3 p-3 text-slate-300 hover:bg-white/10 rounded-lg"
          >
            <Settings size={19} />
            Back to Home
          </Link>

          <div className="border-t border-white/20 pt-5">
            <p className="text-sm font-semibold">AIDR Platform</p>
            <p className="text-xs text-slate-400 mt-1">
              AI-assisted dispute resolution
            </p>
          </div>

        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Top Navbar */}
        <header className="bg-white border-b border-slate-200 px-5 md:px-10 py-5 flex items-center justify-between">

          <div>
            <h2 className="text-xl font-bold text-[#12304A]">
              Dashboard
            </h2>
            <p className="text-sm text-slate-500">
              Manage and track your disputes
            </p>
          </div>

          <div className="flex items-center gap-5">

            <button className="text-slate-500 hover:text-[#12304A]">
              <Bell size={21} />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
                U
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-[#12304A]">
                  User
                </p>
                <p className="text-xs text-slate-500">
                  Account Holder
                </p>
              </div>
            </div>

          </div>
        </header>

        {/* Dashboard Body */}
        <div className="p-5 md:p-10">

          {/* Welcome Section */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">

            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#12304A]">
                Welcome Back!
              </h1>

              <p className="text-slate-500 mt-2">
                Here's an overview of your dispute resolution activities.
              </p>
            </div>

            <Link
              to="/submit-dispute"
              className="flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-5 py-3 rounded-lg font-semibold transition"
            >
              <Plus size={19} />
              Submit New Dispute
            </Link>

          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">

            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm"
                >
                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-sm text-slate-500">
                        {stat.title}
                      </p>

                      <h2 className="text-3xl font-bold text-[#12304A] mt-3">
                        {stat.value}
                      </h2>
                    </div>

                    <div className={`p-4 rounded-xl ${stat.color}`}>
                      <Icon size={25} />
                    </div>

                  </div>

                  <p className="text-xs text-slate-400 mt-4">
                    {stat.description}
                  </p>
                </div>
              );
            })}

          </div>

          {/* Recent Disputes */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm">

            <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

              <div>
                <h2 className="text-lg font-bold text-[#12304A]">
                  Recent Disputes
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Track the progress of your submitted disputes.
                </p>
              </div>

              <button className="flex items-center gap-2 text-teal-700 text-sm font-semibold">
                View All
                <ArrowUpRight size={17} />
              </button>

            </div>

            {/* Search */}
            <div className="p-6">

              <div className="relative mb-6">

                <Search
                  size={18}
                  className="absolute left-4 top-3.5 text-slate-400"
                />

                <input
                  type="text"
                  placeholder="Search disputes..."
                  className="w-full border border-slate-200 rounded-lg pl-11 pr-4 py-3 text-sm outline-none focus:border-teal-500"
                />

              </div>

              {/* Dispute List */}
              <div className="overflow-x-auto">

                <table className="w-full text-left min-w-[650px]">

                  <thead>
                    <tr className="text-xs text-slate-400 border-b border-slate-100">
                      <th className="pb-4 font-semibold">DISPUTE</th>
                      <th className="pb-4 font-semibold">CATEGORY</th>
                      <th className="pb-4 font-semibold">DATE</th>
                      <th className="pb-4 font-semibold">STATUS</th>
                      <th className="pb-4 font-semibold">ACTION</th>
                    </tr>
                  </thead>

                  <tbody>

                    {disputes.map((dispute) => (
                      <tr
                        key={dispute.id}
                        className="border-b border-slate-100 last:border-0"
                      >

                        <td className="py-5">
                          <p className="text-sm font-semibold text-[#12304A]">
                            {dispute.title}
                          </p>

                          <p className="text-xs text-slate-400 mt-1">
                            {dispute.id}
                          </p>
                        </td>

                        <td className="py-5 text-sm text-slate-600">
                          {dispute.category}
                        </td>

                        <td className="py-5 text-sm text-slate-600">
                          {dispute.date}
                        </td>

                        <td className="py-5">
                          <span
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold ${getStatusStyle(dispute.status)}`}
                          >
                            {dispute.status}
                          </span>
                        </td>

                        <td className="py-5">
                          <Link
                            to="/analysis"
                            className="text-teal-700 hover:text-teal-900"
                          >
                            <ChevronRight size={20} />
                          </Link>
                        </td>

                      </tr>
                    ))}

                  </tbody>

                </table>

              </div>

            </div>
          </div>

          {/* Information Card */}
          <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-6 flex gap-4">

            <div className="text-blue-600 mt-1">
              <AlertCircle size={22} />
            </div>

            <div>
              <h3 className="font-semibold text-[#12304A]">
                About AI-Assisted Resolution
              </h3>

              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                AIDR helps parties understand their disputes, explore
                possible settlement options, and participate in
                structured mediation. AI-generated suggestions are
                informational and do not replace professional legal advice.
              </p>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}

export default Dashboard;
