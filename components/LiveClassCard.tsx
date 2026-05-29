export default function LiveClassCard() {
  return (
    <div className="bg-white rounded-3xl p-6 border shadow-sm">
      <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm">
        LIVE NOW
      </span>

      <h2 className="text-2xl font-bold mt-4">
        Advanced Cyber Security
      </h2>

      <p className="text-slate-500 mt-2">
        Learn ethical hacking and penetration testing.
      </p>

      <button className="mt-5 bg-blue-600 text-white px-5 py-3 rounded-2xl">
        Join Class
      </button>
    </div>
  );
}