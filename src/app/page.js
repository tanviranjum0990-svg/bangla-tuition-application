import { BookOpen, GraduationCap, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 md:px-20 py-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-green-800">
            বাংলা অন্বেষণ
          </h1>
          <p className="text-sm text-gray-500">
            প্রাইভেট কোচিং সেন্টার
          </p>
        </div>

        <div className="hidden md:flex gap-8 font-medium text-gray-700">
          <a href="#">হোম</a>
          <a href="#about">আমাদের সম্পর্কে</a>
          <a href="#contact">যোগাযোগ</a>
        </div>

        <a
          href="#contact"
          className="bg-green-700 text-white px-5 py-3 rounded-lg"
        >
          ভর্তি হোন
        </a>
      </nav>

      {/* Banner */}
      <section className="bg-green-50">
        <div className="max-w-7xl mx-auto px-8 md:px-20 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm">
              ✨ শিক্ষাই জাতির মেরুদণ্ড
            </span>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mt-8">
              শিক্ষার আলোয়
              <span className="text-green-700"> গড়ি আগামীর স্বপ্ন</span>
            </h1>

            <p className="text-gray-600 text-lg leading-8 mt-6">
              বাংলা অন্বেষণ প্রাইভেট কোচিং সেন্টারে
              আপনাকে স্বাগতম। অভিজ্ঞ শিক্ষকমণ্ডলী ও
              মানসম্মত পাঠদানের মাধ্যমে আমরা নিশ্চিত
              করতে চাই আপনার সন্তানের উজ্জ্বল ভবিষ্যৎ।
            </p>

            <div className="flex gap-4 mt-8">
              <a
                href="#contact"
                className="bg-green-700 text-white px-7 py-4 rounded-lg flex items-center gap-2 hover:bg-green-800"
              >
                ভর্তি তথ্য <ArrowRight size={20} />
              </a>

              <a
                href="#about"
                className="border border-green-700 text-green-800 px-7 py-4 rounded-lg"
              >
                বিস্তারিত
              </a>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1000"
              alt="Students in classroom"
              className="w-full h-[350px] md:h-[450px] object-cover rounded-2xl shadow-xl"
            />
          </div>

        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-8 text-center">
        <BookOpen className="mx-auto text-green-700" size={45} />

        <h2 className="text-3xl font-bold mt-5">
          আমাদের সম্পর্কে
        </h2>

        <p className="max-w-2xl mx-auto text-gray-600 leading-8 mt-5">
          বাংলা অন্বেষণ একটি আধুনিক শিক্ষা প্রতিষ্ঠান।
          শিক্ষার্থীদের মেধা বিকাশ, সৃজনশীলতা এবং
          ভালো ফলাফল অর্জনে আমরা প্রতিশ্রুতিবদ্ধ।
        </p>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-16 px-8">
        <h2 className="text-3xl font-bold text-center mb-12">
          আমাদের বিশেষত্ব
        </h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">

          {[
            "অভিজ্ঞ শিক্ষকমণ্ডলী",
            "নিয়মিত পরীক্ষা",
            "যত্নসহকারে পাঠদান",
          ].map((item) => (
            <div
              key={item}
              className="bg-white p-8 rounded-xl shadow-sm text-center"
            >
              <GraduationCap
                size={40}
                className="mx-auto text-green-700"
              />
              <h3 className="font-bold text-xl mt-5">{item}</h3>
            </div>
          ))}

        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-green-800 text-white py-16 text-center px-6">
        <h2 className="text-3xl font-bold">
          আজই ভর্তি কার্যক্রম শুরু করুন
        </h2>

        <p className="mt-4 text-green-100">
          আপনার সন্তানের সুন্দর ভবিষ্যৎ গড়তে আমাদের সাথে যোগাযোগ করুন।
        </p>

        <p className="mt-6 font-semibold">
          যোগাযোগ: 01XXXXXXXXX
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-white text-center py-6">
        <h2 className="font-bold text-lg">বাংলা অন্বেষণ</h2>
        <p className="text-gray-400 text-sm mt-2">
          © ২০২৬ বাংলা অন্বেষণ প্রাইভেট কোচিং সেন্টার
        </p>
      </footer>

    </main>
  );
}