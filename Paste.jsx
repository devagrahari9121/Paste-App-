import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteslice";
import toast from "react-hot-toast";
import { NavLink } from "react-router-dom";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setsearchTerm] = useState("");
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
  }

  // function copied(){
  //   navigator.clipboard.writeText(pastes?.content)
  //   toast.success("Your content copied")
  // }

  return (
    <div>
      <div className="flex flex-row gap-2 mb-10 mt-10 justify-center">
        <input
          className="bg-black p-3 text-white placeholder:text-white rounded-2xl h-10 w-100"
          placeholder="Search Here..."
          type="search"
          value={searchTerm}
          onChange={(e) => setsearchTerm(e.target.value)}
        ></input>

        <button className="bg-black text-amber-50 h-10 w-50 rounded-4xl hover:cursor-pointer">
          Search
        </button>
      </div>
      <div className="flex flex-col gap-10">
        {filteredData.length > 0 &&
          filteredData.map((paste) => {
            return (
              <div key={paste?._id} className="flex justify-center">
                <div className="border-2 h-30 w-200 flex flex-col justify-between pt-2 pb-2 items-center">
                  <div>{paste.title}</div>

                  <div>{paste.content}</div>

                  <div className="flex flex-row gap4 justify-around w-200 ">
                    <button className="h-8 bg-black text-white w-20 rounded-2xl flex justify-center items-center">
                     <NavLink to={`/?pasteId=${paste?._id}`}>
 Edit
                     </NavLink>
                     
                    </button>

                    <button
                      onClick={() => handleDelete(paste?._id)}
                      className="h-8 bg-black text-white w-20 rounded-2xl flex justify-center items-center"
                    >
                      Delete
                    </button>

                    <button className="h-8 bg-black text-white w-20 rounded-2xl flex justify-center items-center">
                      <NavLink to={`/pastes/${paste?.id}`}>
Preview
                      </NavLink>
                      
                    </button>

                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(paste?.content);
                        toast.success("Your content Copied");
                      }}
                      className="h-8 bg-black text-white w-20 rounded-2xl flex justify-center items-center"
                    >
                      Copy
                    </button>

                    <button className="h-8 bg-black text-white w-20 rounded-2xl flex justify-center items-center">
                      Share
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Paste;
