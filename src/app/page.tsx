import Link from "next/link";

export default function IntroPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black">
      <h1 className="text-4xl font-bold mb-4 text-red-600">Welcome!</h1>
      <p className="mb-6 text-center text-white">
        This is the introduction page before accessing My Personal NextJS Web App.
      </p>
      <Link
        href="/home"
        className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
      >
        Enter Site
      </Link>
    </div>
  );
}
