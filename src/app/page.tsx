import React from "react";
import Image from "next/image";

const Home: React.FC = () => (
  <main className="max-w-6xl mx-auto px-6 py-20">
    <h1 className="text-5xl font-bold text-blue-600 text-center mb-10">
      Learn Anytime, Anywhere
    </h1>
    <p className="text-lg text-gray-700 text-center mb-16">
      EduVision brings world-class online courses to your fingertips. 
      Build skills, grow your career, and achieve your goals.
    </p>

    <div className="grid md:grid-cols-2 gap-10">
      <div className="bg-white rounded-xl shadow-md p-6 text-center">
        <Image src="/online-class.jpg" alt="Online Class" width={500} height={300} className="rounded-lg mx-auto" />
        <h2 className="mt-4 text-xl font-semibold">Interactive Classes</h2>
        <p className="text-gray-600">
          Live sessions with expert instructors and real-time Q&A.
        </p>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6 text-center">
        <Image src="/certificate.jpg" alt="Certificate" width={500} height={300} className="rounded-lg mx-auto" />
        <h2 className="mt-4 text-xl font-semibold">Certified Courses</h2>
        <p className="text-gray-600">
          Earn globally recognized certificates to boost your career.
        </p>
      </div>
    </div>
  </main>
);

export default Home;
