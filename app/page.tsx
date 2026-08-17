import app from "@/lib/firebase";

export default function Home(){
  return(
    <main className="flex min-h-screen items-center justify-center">
      <div>

        <h1 className="text-3xl font-bold">
          Firebase Task Manager
        </h1>
        <p className="mt-3">
          Firebase connected successfully.
        </p>
      </div>
    </main>
  );
}