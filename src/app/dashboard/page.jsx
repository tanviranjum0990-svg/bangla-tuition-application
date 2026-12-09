'use client';

import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  FileText,
  CreditCard,
  Calendar,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  Menu,
  X,
  TrendingUp,
  Award,
  CheckSquare,
  Trash2,
} from 'lucide-react';

// Sample Mock Data for Bangla Tuition
const initialStudents = [
  {
    id: 1,
    name: 'তানভীর আহমেদ (Tanvir)',
    classLevel: 'SSC 2026',
    batch: 'সকালের ব্যাচ (Morning)',
    paper1Progress: 80,
    paper2Progress: 65,
    lastExamScore: '86/100',
    fee: 2500,
    status: 'Paid',
  },
  {
    id: 2,
    name: 'নুসরাত জাহান (Nusrat)',
    classLevel: 'HSC 1st Year',
    batch: 'বিকালের ব্যাচ (Evening)',
    paper1Progress: 60,
    paper2Progress: 50,
    lastExamScore: '78/100',
    fee: 3000,
    status: 'Pending',
  },
  {
    id: 3,
    name: 'আয়ান রহমান (Ayaan)',
    classLevel: 'Class 9',
    batch: 'সকালের ব্যাচ (Morning)',
    paper1Progress: 90,
    paper2Progress: 85,
    lastExamScore: '92/100',
    fee: 2000,
    status: 'Paid',
  },
  {
    id: 4,
    name: 'সাদিয়া ইসলাম (Sadia)',
    classLevel: 'SSC 2026',
    batch: 'বিকালের ব্যাচ (Evening)',
    paper1Progress: 45,
    paper2Progress: 40,
    lastExamScore: '68/100',
    fee: 2500,
    status: 'Overdue',
  },
];

// Initial Bangla Syllabus Topics Tracker
const initialSyllabus = [
  { id: 1, paper: '১ম পত্র (গদ্য)', topic: 'সুবহা (রবীন্দ্রনাথ ঠাকুর)', completed: true },
  { id: 2, paper: '১ম পত্র (পদ্য)', topic: 'কপোতাক্ষ নদ (মাইকেল মধুসূদন দত্ত)', completed: true },
  { id: 3, paper: '২য় পত্র (ব্যাকরণ)', topic: 'সমাস ও কারক-বিভক্তি', completed: false },
  { id: 4, paper: '২য় পত্র (নির্মিতি)', topic: 'ভাব-সম্প্রসারণ ও প্রতিবেদন লিখন', completed: false },
];

export default function BanglaTuitionDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Overview');
  const [students, setStudents] = useState(initialStudents);
  const [syllabus, setSyllabus] = useState(initialSyllabus);
  const [filterBatch, setFilterBatch] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Syllabus Form States
  const [showSyllabusForm, setShowSyllabusForm] = useState(false);
  const [newTopic, setNewTopic] = useState({
    paper: '১ম পত্র (গদ্য)',
    topic: '',
  });

  const [newStudent, setNewStudent] = useState({
    name: '',
    classLevel: 'SSC 2026',
    batch: 'সকালের ব্যাচ (Morning)',
    fee: '',
    status: 'Pending',
  });

  // Filtered Students
  const filteredStudents = students.filter((student) => {
    const matchesBatch = filterBatch === 'All' || student.batch.includes(filterBatch);
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.classLevel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBatch && matchesSearch;
  });

  // KPIs
  const totalCollected = students
    .filter((s) => s.status === 'Paid')
    .reduce((sum, s) => sum + Number(s.fee), 0);

  const pendingFees = students
    .filter((s) => s.status !== 'Paid')
    .reduce((sum, s) => sum + Number(s.fee), 0);

  // Syllabus Handlers
  const toggleSyllabusItem = (id) => {
    setSyllabus(
      syllabus.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleAddSyllabus = (e) => {
    e.preventDefault();
    if (!newTopic.topic.trim()) return;

    setSyllabus([
      ...syllabus,

       { id: Date.now(),
        paper: newTopic.paper,
        topic: newTopic.topic.trim(),
        completed: false,
      },
    ]);
    setNewTopic({ paper: 'দ্বিতীয়-পত্র (শিলেবাস)', topic: '' });
    setShowSyllabusForm(false);
  };

  const handleDeleteSyllabus = (e, id) => {
    e.stopPropagation(); // Prevent toggling check state when deleting
    setSyllabus(syllabus.filter((item) => item.id !== id));
  };

  // Payment Status Toggle
  const togglePaymentStatus = (id) => {
    setStudents(
      students.map((s) =>
        s.id === id
          ? { ...s, status: s.status === 'Paid' ? 'Pending' : 'Paid' }
          : s
      )
    );
  };

  // Add Student Handler
  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.fee) return;
    setStudents([
      ...students,
      {
        id: Date.now(),
        ...newStudent,
        fee: Number(newStudent.fee),
        paper1Progress: 10,
        paper2Progress: 10,
        lastExamScore: 'N/A',
      },
    ]);
    setNewStudent({
      name: '',
      classLevel: 'SSC 2026',
      batch: 'সকালের ব্যাচ (Morning)',
      fee: '',
      status: 'Pending',
    });
    setIsModalOpen(false);
  };

  const navItems = [
    { name: 'Overview', label: 'ড্যাশবোর্ড (Overview)', icon: LayoutDashboard },
    { name: 'Students', label: 'শিক্ষার্থী (Students)', icon: Users },
    { name: 'Syllabus', label: 'বাংলা সিলেবাস (Syllabus)', icon: BookOpen },
    { name: 'Exams', label: 'মডেল টেস্ট (Model Tests)', icon: FileText },
    { name: 'Fees', label: 'বেতন ও ফি (Tuition Fees)', icon: CreditCard },
  ];

  const completedCount = syllabus.filter((item) => item.completed).length;

  return (
    <div className="min-h-screen bg-stone-50 flex text-slate-800">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-emerald-950 text-white transform transition-transform duration-200 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-emerald-900">
          <div>
            <span className="text-xl font-bold tracking-wide text-emerald-300">
              বাংলা<span className="text-white">অন্বেষ</span>
            </span>
            <p className="text-[11px] text-emerald-400">Bangla Tuition Portal</p>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-emerald-300 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => {
                  setActiveTab(item.name);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-emerald-200 hover:bg-emerald-900 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 m-4 rounded-xl bg-emerald-900/60 border border-emerald-800">
          <p className="text-xs text-emerald-300 font-semibold">বিষয় (Subject)</p>
          <p className="text-sm font-bold text-white mt-0.5">বাংলা ১ম ও ২য় পত্র</p>
          <p className="text-xs text-emerald-400 mt-1">Class 8 – HSC (All Boards)</p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="শিক্ষার্থীর নাম বা শ্রেণি খুঁজুন..."
                className="pl-9 pr-4 py-2 bg-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 w-72"
              />
            </div>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>নতুন শিক্ষার্থী (Add Student)</span>
          </button>
        </header>

        {/* Dashboard Body */}
        <main className="p-4 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                বাংলা টিউশন ড্যাশবোর্ড (Bangla Tuition)
              </h1>
              <p className="text-sm text-slate-500">
                গদ্য, পদ্য, ব্যাকরণ সিলেবাস অগ্রগতি এবং মাসিক বেতনের হিসাব
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-200 self-start">
              <Calendar className="w-3.5 h-3.5" />
              চলতি মাস: ডিসেম্বর ২০২৬
            </span>
          </div>

          {/* KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="মোট শিক্ষার্থী (Students)"
              value={students.length}
              subtitle="২টি ব্যাচে বিভক্ত"
              icon={Users}
              color="bg-emerald-50 text-emerald-600"
            />
            <StatCard
              title="আদায়কৃত বেতন (Collected)"
              value={`৳${totalCollected.toLocaleString()}`}
              subtitle="চলতি মাসের পরিশোধিত ফি"
              icon={TrendingUp}
              color="bg-teal-50 text-teal-600"
            />
            <StatCard
              title="বকেয়া বেতন (Pending)"
              value={`৳${pendingFees.toLocaleString()}`}
              subtitle="অপরিশোধিত টিউশন ফি"
              icon={AlertCircle}
              color="bg-amber-50 text-amber-600"
            />
            <StatCard
              title="গড় মডেল টেস্ট স্কোর"
              value="81%"
              subtitle="সৃজনশীল ও বহুনির্বাচনি"
              icon={Award}
              color="bg-rose-50 text-rose-600"
            />
          </div>

          {/* Main Grid: Student Progress Table + Bangla Syllabus Tracker */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Student List & Paper 1 / Paper 2 Progress */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-semibold text-slate-800">
                  শিক্ষার্থী ও সিলেবাস অগ্রগতি (Student Progress)
                </h2>
                <div className="flex gap-2">
                  {['All', 'Morning', 'Evening'].map((batch) => (
                    <button
                      key={batch}
                      onClick={() => setFilterBatch(batch)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                        filterBatch === batch
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {batch === 'All'
                        ? 'সব ব্যাচ (All)'
                        : batch === 'Morning'
                        ? 'সকাল (Morning)'
                        : 'বিকাল (Evening)'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs uppercase border-b border-slate-200">
                      <th className="py-3 px-5">শিক্ষার্থী (Student)</th>
                      <th className="py-3 px-5">১ম ও ২য় পত্র অগ্রগতি</th>
                      <th className="py-3 px-5">মডেল টেস্ট</th>
                      <th className="py-3 px-5">মাসিক ফি</th>
                      <th className="py-3 px-5 text-right">স্ট্যাটাস</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredStudents.map((student) => (
                      <tr key={student.id} className="hover:bg-slate-50">
                        <td className="py-3.5 px-5">
                          <div className="font-semibold text-slate-900">
                            {student.name}
                          </div>
                          <div className="text-xs text-slate-500">
                            {student.classLevel} • {student.batch}
                          </div>
                        </td>
                        <td className="py-3.5 px-5 space-y-1.5 min-w-[160px]">
                          <div>
                            <div className="flex justify-between text-[11px] text-slate-600 mb-0.5">
                              <span>১ম পত্র (গদ্য/পদ্য)</span>
                              <span>{student.paper1Progress}%</span>
                            </div>
                            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                              <div
                                className="bg-emerald-500 h-full rounded-full"
                                style={{ width: `${student.paper1Progress}%` }}
                              />
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-[11px] text-slate-600 mb-0.5">
                              <span>২য় পত্র (ব্যাকরণ)</span>
                              <span>{student.paper2Progress}%</span>
                            </div>
                            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                              <div
                                className="bg-teal-500 h-full rounded-full"
                                style={{ width: `${student.paper2Progress}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-5 font-medium text-slate-700">
                          {student.lastExamScore}
                        </td>
                        <td className="py-3.5 px-5 font-medium">
                          ৳{student.fee.toLocaleString()}
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <button
                            onClick={() => togglePaymentStatus(student.id)}
                            title="Click to toggle payment status"
                          >
                            <StatusBadge status={student.status} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bangla Syllabus Checklist Widget with Add Topic Form */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-semibold text-slate-800">
                    চলমান পাঠ্যসূচি (Syllabus)
                  </h2>
                  <p className="text-xs text-slate-500">
                    সম্পন্ন: {completedCount}/{syllabus.length} টি টপিক
                  </p>
                </div>
                <button
                  onClick={() => setShowSyllabusForm(!showSyllabusForm)}
                  className="inline-flex items-center gap-1 text-xs font-medium bg-emerald-50 text-emerald-700 hover:bg-emerald-100 px-2.5 py-1.5 rounded-lg border border-emerald-200 transition"
                >
                  {showSyllabusForm ? (
                    <>
                      <X className="w-3.5 h-3.5" />
                      <span>বন্ধ করুন</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>টপিক যোগ</span>
                    </>
                  )}
                </button>
              </div>

              {/* Add Syllabus Topic Form */}
              {showSyllabusForm && (
                <form
                  onSubmit={handleAddSyllabus}
                  className="mb-4 p-3.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-3"
                >
                  <div>
                    <label className="block text-[11px] font-semibold text-emerald-900 mb-1">
                      পত্র ও বিভাগ (Paper & Section)
                    </label>
                    <select
                      value={newTopic.paper}
                      onChange={(e) =>
                        setNewTopic({ ...newTopic, paper: e.target.value })
                      }
                      className="w-full px-2.5 py-1.5 bg-white border border-emerald-300 rounded-md text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
                    >
                      <option value="১ম পত্র (গদ্য)">১ম পত্র (গদ্য)</option>
                      <option value="১ম পত্র (পদ্য)">১ম পত্র (পদ্য)</option>
                      <option value="১ম পত্র (সহপাঠ)">১ম পত্র (সহপাঠ - উপন্যাস/নাটক)</option>
                      <option value="২য় পত্র (ব্যাকরণ)">২য় পত্র (ব্যাকরণ)</option>
                      <option value="২য় পত্র (নির্মিতি)">২য় পত্র (নির্মিতি)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-emerald-900 mb-1">
                      পাঠ বা টপিকের নাম (Topic Title)
                    </label>
                    <input
                      type="text"
                      required
                      value={newTopic.topic}
                      onChange={(e) =>
                        setNewTopic({ ...newTopic, topic: e.target.value })
                      }
                      placeholder="যেমন: অপরিচিতা (রবীন্দ্রনাথ ঠাকুর)"
                      className="w-full px-2.5 py-1.5 bg-white border border-emerald-300 rounded-md text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowSyllabusForm(false)}
                      className="px-2.5 py-1 text-xs text-slate-600 hover:bg-white rounded"
                    >
                      বাতিল
                    </button>
                    <button
                      type="submit"
                      className="px-3 py-1 text-xs bg-emerald-600 text-white rounded hover:bg-emerald-700 font-medium"
                    >
                      যুক্ত করুন
                    </button>
                  </div>
                </form>
              )}

              {/* Syllabus List */}
              <div className="space-y-2.5 flex-1 max-h-[340px] overflow-y-auto pr-1">
                {syllabus.length === 0 ? (
                  <p className="text-xs text-center text-slate-400 py-8">
                    কোনো পাঠ্যসূচি যোগ করা হয়নি। উপরে &quot;টপিক যোগ&quot; বাটনে ক্লিক করুন।
                  </p>
                ) : (
                  syllabus.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => toggleSyllabusItem(item.id)}
                      className={`group p-3 rounded-lg border cursor-pointer transition flex items-start justify-between gap-2 ${
                        item.completed
                          ? 'bg-emerald-50/50 border-emerald-200'
                          : 'bg-slate-50 border-slate-200 hover:border-emerald-300'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckSquare
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            item.completed ? 'text-emerald-600' : 'text-slate-400'
                          }`}
                        />
                        <div>
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                            {item.paper}
                          </span>
                          <p
                            className={`text-sm font-medium mt-1 ${
                              item.completed
                                ? 'line-through text-slate-400'
                                : 'text-slate-800'
                            }`}
                          >
                            {item.topic}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={(e) => handleDeleteSyllabus(e, item.id)}
                        title="মুছে ফেলুন"
                        className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-600 p-1 rounded transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-500 flex justify-between">
                <span>পরবর্তী সাপ্তাহিক পরীক্ষা:</span>
                <span className="font-semibold text-slate-800">শুক্রবার, সকাল ১০:০০</span>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Add New Student Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-900">
                নতুন শিক্ষার্থী যুক্ত করুন
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddStudent} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  শিক্ষার্থীর নাম (Student Name)
                </label>
                <input
                  type="text"
                  required
                  value={newStudent.name}
                  onChange={(e) =>
                    setNewStudent({ ...newStudent, name: e.target.value })
                  }
                  placeholder="যেমন: রাফিউল হাসান (Rafiul)"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    শ্রেণি (Class)
                  </label>
                  <select
                    value={newStudent.classLevel}
                    onChange={(e) =>
                      setNewStudent({ ...newStudent, classLevel: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                  >
                    <option value="Class 8">Class 8</option>
                    <option value="Class 9">Class 9</option>
                    <option value="SSC 2026">SSC 2026</option>
                    <option value="HSC 1st Year">HSC 1st Year</option>
                    <option value="HSC 2nd Year">HSC 2nd Year</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    মাসিক বেতন (৳)
                  </label>
                  <input
                    type="number"
                    required
                    value={newStudent.fee}
                    onChange={(e) =>
                      setNewStudent({ ...newStudent, fee: e.target.value })
                    }
                    placeholder="2500"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  ব্যাচ নির্বাচন করুন (Batch)
                </label>
                <select
                  value={newStudent.batch}
                  onChange={(e) =>
                    setNewStudent({ ...newStudent, batch: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="সকালের ব্যাচ (Morning)">সকালের ব্যাচ (Morning)</option>
                  <option value="বিকালের ব্যাচ (Evening)">বিকালের ব্যাচ (Evening)</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  বাতিল (Cancel)
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium"
                >
                  সংরক্ষণ করুন (Save)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between">
      <div>
        <p className="text-xs font-medium text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
        <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Paid: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Pending: 'bg-amber-50 text-amber-700 border-amber-200',
    Overdue: 'bg-rose-50 text-rose-700 border-rose-200',
  };

  const labels = {
    Paid: 'পরিশোধিত (Paid)',
    Pending: 'বকেয়া (Pending)',
    Overdue: 'বিলম্বিত (Overdue)',
  };

  const icons = {
    Paid: CheckCircle2,
    Pending: Clock,
    Overdue: AlertCircle,
  };

  const Icon = icons[status] || Clock;

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${
        styles[status] || styles.Pending
      }`}
    >
      <Icon className="w-3 h-3" />
      {labels[status] || status}
    </span>
  );
}