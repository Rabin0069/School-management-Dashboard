"use client";

import { faBell, faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { useState } from "react";

export default function LogOut() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>
        <FontAwesomeIcon icon={faRightFromBracket} className="text-lg cursor-pointer" />
      </button>

      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">

        <div className="fixed flex justify-start items-baseline top-14 inset-0 p-4">
          <DialogPanel className="max-w-md w-full space-y-4 border  bg-gray-200 p-4 rounded shadow-lg">
            <DialogTitle className="font-normal">Are you sure you want to logout ?</DialogTitle>
            

            <div className="flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
              >
                Yes
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 ml-2 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                No
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
