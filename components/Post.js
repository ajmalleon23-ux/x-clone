export default function Post({
  avatar,
  name,
  username,
  time,
  text,
  image,
}) {
  return (
    <div className="border-b border-gray-700 p-4">

      <div className="flex">

        <img
          src={avatar}
          className="w-12 h-12 rounded-full"
        />

        <div className="ml-4 w-full">

          <div>

            <span className="font-bold">
              {name}
            </span>

            <span className="text-gray-500 ml-2">
              {username} · {time}
            </span>

          </div>

          <p className="mt-2">
            {text}
          </p>

          {image && (
            <img
              src={image}
              className="rounded-xl mt-4"
            />
          )}

          <div className="flex justify-between mt-4 text-gray-500">

            <span className="material-symbols-outlined">
              chat_bubble
            </span>

            <span className="material-symbols-outlined">
              repeat
            </span>

            <span className="material-symbols-outlined">
              favorite
            </span>

            <span className="material-symbols-outlined">
              bar_chart
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}