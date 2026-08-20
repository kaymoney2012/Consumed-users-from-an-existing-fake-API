// import React from 'react'
import { useEffect, useState } from "react";
import { url } from "../utils/api";
import axios from "axios";

interface User {
  id?: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
  };
  phone: string;
  website: string;
  company: {
    name: string;
  };
}

const Card = () => {
  const [user, setUser] = useState<User[]>([]);

  useEffect(() => {
    axios
      .get(`${url}`)
      .then((res) => {
        setUser(res.data);
        console.log("All Users Infoemation from the API", res.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []); 

  return (
    <div className="w-full p-8 min-h-screen bg-[#C3C6D6]">
      <h4 className="text-[30px] md:text-[20px] font-extrabold mb-5 text-center">
        All Users
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {Array.isArray(user) &&
          user.map((pro) => (
            <div key={pro.id} className="h-full">
              <div className="bg-white rounded-md border border-gray-300 overflow-hidden h-full flex flex-col">

                <div className="p-6 flex-1">
                  <div className="mb-4 pb-3 border-b border-black">
                    <label className="block text-xs font-semibold text-black uppercase tracking-wider mb-1">
                      Full Name:
                    </label>
                    <div className="text-base font-semibold text-gray-500">
                      {pro.name}
                    </div>
                  </div>

                  <div className="mb-4 pb-3 border-b border-black">
                    <label className="block text-xs font-semibold text-black uppercase tracking-wider mb-1">
                      Username:
                    </label>
                    <div className="text-base text-gray-500">
                      @{pro.username}
                    </div>
                  </div>

                  <div className="mb-4 pb-3 border-b border-black">
                    <label className="block text-xs font-semibold text-black uppercase tracking-wider mb-1">
                      Email Address:
                    </label>
                    <div className="text-base text-gray-500 truncate">
                      {pro.email}
                    </div>
                  </div>

                  <div className="mb-4 pb-3 border-b border-black">
                    <label className="block text-xs font-semibold text-black uppercase tracking-wider mb-1">
                      Address:
                    </label>
                    <div className="text-base text-gray-500">
                      {pro.address.street}, {pro.address.suite}
                    </div>
                  </div>

                  <div className="mb-4 pb-3 border-b border-black">
                    <label className="block text-xs font-semibold text-black uppercase tracking-wider mb-1">
                      Phone Number:
                    </label>
                    <div className="text-base text-gray-500">{pro.phone}</div>
                  </div>

                  <div className="mb-4 pb-3 border-b border-black">
                    <label className="block text-xs font-semibold text-black uppercase tracking-wider mb-1">
                      Website:
                    </label>
                    <div className="text-base text-blue-600 truncate">
                      {pro.website}
                    </div>
                  </div>

                  <div className="mb-0">
                    <label className="block text-xs font-semibold text-black uppercase tracking-wider mb-1">
                      Company:
                    </label>
                    <div className="text-base text-gray-500 font-semibold">
                      {pro.company.name}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Card;
