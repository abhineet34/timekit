"use client";

import { DateTimePicker, DateRangePicker } from "@abhineet-labs/timekit";
import "@abhineet-labs/timekit/styles.css";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-24 bg-gray-50 text-black">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex mb-12">
        <h1 className="text-4xl font-bold">TimeKit</h1>
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-white pb-6 pt-8 lg:static lg:w-auto lg:border lg:bg-transparent lg:p-4 rounded-xl">
          The Modern Date-Time Picker
        </p>
      </div>

      <div className="relative flex flex-col items-center gap-12 w-full">
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-center">Google-Style Date Range Picker</h2>
          <div className="flex justify-center w-full shadow-2xl rounded-xl">
             <DateRangePicker />
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-xl font-semibold mb-4 text-center text-gray-500">Standard Single Picker</h2>
          <div className="flex justify-center">
             <DateTimePicker />
          </div>
        </div>
      </div>
    </main>
  );
}
