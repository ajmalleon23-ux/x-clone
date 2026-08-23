export default function Sidebar() {
  const menu = [
    "home",
    "search",
    "notifications",
    "message",
    "lists",
    "bookmarks",
    "groups",
    "box",
    "person",
    "more",
  ];

  return (
    <aside className="w-20 md:w-[25%]">
      <div className="sticky top-0 flex flex-col items-center md:items-start p-4">

        <div className="text-4xl mb-6">
          𝕏
        </div>

        <ul className="space-y-3 text-xl font-bold">
          {menu.map((item) => (
            <li
              key={item}
              className="flex gap-4 items-center hover:bg-gray-900 rounded-full px-4 py-3 cursor-pointer"
            >
              <span className="material-symbols-outlined">
                {item}
              </span>

              <span className="hidden md:block capitalize">
                {item}
              </span>
            </li>
          ))}
        </ul>


        <button className="hidden md:block mt-6 bg-blue-500 rounded-full px-20 py-3 font-bold">
          Post
        </button>

      </div>
    </aside>
  );
}