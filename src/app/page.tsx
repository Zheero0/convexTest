"use client";

import React, { use } from "react";

import Image from "next/image";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function Home() {
  const tasks = useQuery(api.tasks.get);

  //text document mutation
  const mutateText = useMutation(api.texts.myMutation);

  //text doc query
  const textMessages = useQuery(api.texts.getTexts);

  //text state for th input field
  const [text, setText] = React.useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();
      mutateText({ text: text });
    } catch (error) {
      console.error("Error submitting text:", error);
    } finally{
      // Clear the input field after submission
      setText("");
    }
  };

  return (
    <main className="flex min-h-screen flex-col  items-center justify-center">
      <>
        <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
          <input
            type="text"
            className="px-2 py-1 rounded-sm border border-gray-300"
            placeholder="Add a task"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
            }}
          />
          <button
            className="px-2 py-1 cursor-pointer rounded-sm text-black bg-gray-300 hover:opacity-80 duration-[.5s]"
            type="submit"
          >
            Add Task
          </button>
        </form>
      </>
      <div>
        {textMessages?.map(({ _id, text }) => <div key={_id}>{text}</div>)}
      </div>
    </main>
  );
}
