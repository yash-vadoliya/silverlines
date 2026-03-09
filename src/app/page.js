"use client";
import Image from "next/image";

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10">

      <h1 className="text-3xl font-bold">
        Welcome To
        <span className="text-blue-600 hover:text-red-800 ml-2">
          SilverLines
        </span>
      </h1>

      <div className="mt-6 text-lg text-gray-700 space-y-4">

        <p>
          SilverLines has always been interested in providing their clients the
          best and easy communication solutions. With the advancement in
          emerging technologies, there is also a need for rapid communication
          so that results and reports can be accessed easily and at the
          required time.
        </p>

        <p>
          In the rapidly changing world, there is a need for fast and easy
          communication. Communication has become a major factor in every
          field, and we are interested in providing our clients the best
          communication solutions for their needs.
        </p>

        <p className="font-semibold">
          We have expertise in the field of communication with the help of the
          following facilities:
        </p>

        <ul className="mt-4 space-y-2">
          <li className="flex items-center gap-2">
            <span className="text-green-500">✔</span> Universal Recharge System
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✔</span> Telecom Recharge System
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✔</span> DTH Recharge System
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✔</span> Assets Tracking System
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✔</span> Online Billing System (PGVCL Billing)
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✔</span> Home Automation System
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✔</span> Cloud Based Integration
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✔</span> Stock Management System
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✔</span> Bulk SMS
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✔</span> Bulk Email
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✔</span> Customized SMS & Email Integration
          </li>
        </ul>


      </div>

    </div>
  );
}
