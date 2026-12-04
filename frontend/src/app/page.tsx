import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[calc(100vh-73px)] p-6 text-center">
      <h1 className="text-5xl font-extrabold tracking-tight mb-6 max-w-3xl">
        Land your dream job with <span className="text-blue-600">AI precision</span>.
      </h1>
      <p className="text-lg text-gray-600 mb-8 max-w-xl">
        Upload your resume, paste a job description, and instantly see your match score, missing skills, and interview prep.
      </p>
      <div className="flex gap-4">
        <Link 
          href="/login"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Get Started
        </Link>
        <button 
          className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition cursor-not-allowed opacity-70"
          title="Coming soon!"
        >
          Learn More
        </button>
      </div>
    </main>
  );
}