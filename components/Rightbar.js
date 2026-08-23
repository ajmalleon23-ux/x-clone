export default function Rightbar(){

  return (
    <aside className="hidden md:block w-[25%] p-4">

      <input
        className="bg-[#16181c] rounded-full px-4 py-3 w-full"
        placeholder="Search"
      />


      <div className="bg-[#16181c] rounded-xl mt-5 p-5">

        <h2 className="font-bold text-xl">
          What's Happening
        </h2>

        <div className="mt-5">
          #Orry
          <p className="text-gray-500">
            40.2k Posts
          </p>
        </div>


        <div className="mt-5">
          #Coding
          <p className="text-gray-500">
            40.2k Posts
          </p>
        </div>

      </div>



      <div className="bg-[#16181c] rounded-xl mt-5 p-5">

        <h2 className="font-bold text-xl">
          Who To Follow
        </h2>


        <button className="bg-white text-black rounded-full px-5 py-2 mt-5">
          Follow
        </button>

      </div>

    </aside>
  );
}