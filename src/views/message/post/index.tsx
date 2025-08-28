import { TPostProps } from "@/constants/types";

export default function PostContainer({ postId, socket, author, content, isLast }: TPostProps) {
  const isMe = author === socket.id;

  return (
    <div
      className={`flex gap-2 w-fit ${isMe ? "mr-0 ml-auto" : "ml-0"} ${isLast ? "mb-10" : "m-2"}`}
    >
      <div className="flex flex-col sm:max-w-[400px] max-w-[75%] min-w-[50px]">
        <div
          className={`break-words relative rounded-2xl border px-3 py-2
            ${
              isMe
                ? "bg-blue-500 text-white border-blue-400 dark:bg-blue-600 dark:border-blue-500"
                : "bg-gray-200 text-black border-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
            }
          `}
        >
          {content}
        </div>
      </div>
    </div>
  );
}
