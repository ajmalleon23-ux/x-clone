const posts = [
  {
    name: "Elon Musk",
    username: "@ElonMusk",
    text:
      "I spent $44 billion for this app and now Lizard boy decided to hit copy and paste.",
  },
  {
    name: "Ali Khan",
    username: "@alikhan",
    text: "Living legend",
    image: "/images/img.jpg",
  },
  {
    name: "Coding Memes",
    username: "@CodingMemes",
    text: "This is amazing coding meme",
    image:
      "https://s3.amazonaws.com/rails-camp-tutorials/blog/programming+memes/works-doesnt-work.jpg",
  },
];


export default function Feed() {

  return (
    <section className="w-full md:w-[50%] border-x border-gray-700">

      <div className="sticky top-0 bg-black/80 backdrop-blur p-4 flex justify-around font-bold">
        <span>For You</span>
        <span>Following</span>
      </div>


      <div className="border-b border-gray-700 p-4">

        <div className="flex gap-3">

          <img
            src="/images/img.jpg"
            className="w-12 h-12 rounded-full"
            alt="profile"
          />

          <div className="flex-1">

            <input
              className="bg-black text-white text-xl outline-none w-full"
              placeholder="What is happening?!"
            />


            <div className="text-blue-400 my-4">
              Everyone can reply
            </div>


            <button className="bg-blue-500 rounded-full px-6 py-2 float-right font-bold">
              Post
            </button>

          </div>

        </div>

      </div>



      {posts.map((post,index)=>(
        <article
          key={index}
          className="border-b border-gray-700 p-4"
        >

          <div className="flex gap-4">

            <img
              src="/images/img.jpg"
              alt="profile"
              className="w-12 h-12 rounded-full"
            />


            <div>

              <div>
                <span className="font-bold">
                  {post.name}
                </span>

                <span className="text-gray-500 ml-2">
                  {post.username} · 6h
                </span>
              </div>


              <p className="my-3">
                {post.text}
              </p>


              {post.image && (
                <img
                  src={post.image}
                  alt="post"
                  className="rounded-xl max-w-full"
                />
              )}


              <div className="flex justify-between text-gray-500 mt-4">

                <span>💬 1k</span>
                <span>🔁 1k</span>
                <span>❤️ 1k</span>
                <span>📊 1k</span>

              </div>

            </div>

          </div>

        </article>
      ))}

    </section>
  );
}