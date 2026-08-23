export default function TweetBox() {
  return (
    <div className="flex p-4 border-b border-gray-700">

      <img
        className="w-12 h-12 rounded-full"
        src="https://pbs.twimg.com/profile_images/1522060025854066688/IZs_lylH_bigger.png"
      />

      <div className="flex-1 ml-4">

        <input
          type="text"
          placeholder="What is happening?!"
          className="bg-black outline-none text-xl w-full"
        />

        <div className="flex justify-between mt-4">

          <div className="text-blue-500 flex gap-2">
            <span className="material-symbols-outlined">
              image
            </span>

            <span className="material-symbols-outlined">
              gif
            </span>

            <span className="material-symbols-outlined">
              ballot
            </span>
          </div>

          <button className="bg-blue-500 rounded-full px-6 py-2">
            Post
          </button>

        </div>

      </div>

    </div>
  );
}