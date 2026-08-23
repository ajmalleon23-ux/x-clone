export default function Navbar() {
  return (
    <div className="sticky top-0 bg-black flex p-3 border-b border-gray-700">

      <div className="w-1/2 text-center font-bold">
        For You
      </div>

      <div className="w-1/2 text-center font-bold">
        Following
      </div>

      <span className="material-symbols-outlined">
        settings
      </span>

    </div>
  );
}