import { TPostProps } from "@/constants/types";
import { useUser } from "@/providers/user-provider";

export default function PostContainer({ postId, socket, author, content, isLast }: TPostProps) {
  const { user } = useUser();
  const isMe = author === user?.sub;

  return (
    <div
      className={`flex gap-2 w-full ${isMe ? "justify-end" : "justify-start"} ${isLast ? "mb-10" : "m-2"}`}
    >
      <div className="flex flex-col max-w-xs min-w-fit">
        <div
          className={`relative rounded-2xl border px-3 py-2
      ${
        isMe
          ? "bg-blue-500 text-white border-blue-400 dark:bg-blue-600 dark:border-blue-500"
          : "bg-gray-200 text-black border-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
      }
      break-words break-all whitespace-pre-wrap
    `}
        >
          {content}
        </div>
      </div>
    </div>
  );
}
