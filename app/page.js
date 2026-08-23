import Sidebar from "@/components/Sidebar";
import Feed from "@/components/Feed";
import Rightbar from "@/components/Rightbar";

export default function Page() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="flex max-w-7xl mx-auto">
        <Sidebar />
        <Feed />
        <Rightbar />
      </div>
    </main>
  );
}