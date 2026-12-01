import Link from "next/link";
export default async function Home() {
  return (
    <main className="min-h-screen bg-[#f1f5f9] py-10 px-4 text-black">
      <div className="w-[1000px] mx-auto p-5 mt-10 flex flex-col justify-center">
        <h1 className="text-[50px]">Multi-step form</h1>
        <Link
          href={`./register`}
          className="p-5 rounded-lg bg-white mt-4 flex flex-col justify-center"
        >
          <span>📝 Pinecone-д бүртгүүлэх</span>
          <span className="text-slate-400">demo</span>
        </Link>
        <Link
          href={`./pinetour`}
          className="p-5 rounded-lg bg-white mt-4 flex flex-col justify-center"
        >
          <span>✈️ PineTour захиалга</span>
          <span className="text-slate-400">demo</span>
        </Link>
      </div>
    </main>
  );
}
