import { TPostProps } from "@/constants/types";
import { useUser } from "@/providers/user-provider";

export default function PostContainer({ postId, socket, author, content, isLast }: TPostProps) {
  const { user } = useUser();

  const isMe = author === user?.sub;

  return (
    <div className={`flex min-w-fit pb-1 ${isMe ? "justify-end" : "justify-start mb-2"}`}>
      <div
        id={postId}
        className={`relative rounded-[18px] border px-4 py-1.5 max-w-[90%]
    ${
      isMe
        ? "bg-blue-500 text-white border-blue-400 dark:bg-blue-600 dark:border-blue-500"
        : "bg-gray-200 text-black border-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
    }
    whitespace-pre-wrap
  `}
        style={{
          wordBreak: "normal",
          overflowWrap: "anywhere",
        }}
      >
        {content}
      </div>
    </div>
  );
}
