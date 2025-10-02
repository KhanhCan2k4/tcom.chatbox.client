import { Direction } from "@chat-widget/constants/enum";
import { formatRelativeTime, getSnippet } from "@chat-widget/helper";
import { useSearchConversation } from "@chat-widget/hooks/message/use-message";
import useDebounce from "@chat-widget/hooks/use-debounce";
import { Message } from "@chat-widget/models/message";
import { useChat } from "@chat-widget/providers/chat-provider";
import { useMessageProvider } from "@chat-widget/providers/messages-provider";
import { useUser } from "@chat-widget/providers/user-provider";
import { useScope } from "@chat-widget/providers/scope-provider";
import { useEffect, useRef, useState } from "react";
import Highlighter from "react-highlight-words";
import Notfound from "./not-found";
import ButtonCustom from "@chat-widget/components/button";
import Icons from "@chat-widget/constants/icons";
import InputCustom from "@chat-widget/components/input-custom";
import DateDropdown from "./date-dropdown";

export default function SearchSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { user } = useUser();
  const { currentChat } = useChat();
  const { fetchMessages, setTargetMessageId } = useMessageProvider();
  const [keyword, setKeyword] = useState("");
  const [senderId, setSenderId] = useState<string | undefined>(undefined);
  const [timeRange, setTimeRange] = useState<{ startedDate?: string; endedDate?: string }>({});
  const [openFilter, setOpenFilter] = useState<"time" | "sender" | null>(null);
  const debouncedKeyword = useDebounce(keyword, 500);
  const [page, setPage] = useState(1);
  const [listSearch, setListSearch] = useState<Message[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const listRef = useRef<HTMLDivElement | null>(null);
  const { scope } = useScope();
  const { data, isLoading } = useSearchConversation(
    currentChat?.id || "",
    {
      size: 20,
      page,
      keyword: debouncedKeyword.trim() || "",
      senderId,
      startedDate: timeRange.startedDate,
      endedDate: timeRange.endedDate,
    },
    {
      enabled: !!debouncedKeyword || !!senderId || !!timeRange.startedDate || !!timeRange.endedDate,
    }
  );
  useEffect(() => {
    if (data?.data?.data) {
      if (page === 1) {
        setListSearch(data.data.data);
      } else {
        setListSearch((prev) => [...prev, ...data.data.data]);
      }
      setHasMore(page < data.data.totalPage);
    }
  }, [data]);

  useEffect(() => {
    setPage(1);
    setListSearch([]);
  }, [debouncedKeyword, senderId, timeRange]);

  const handleScroll = () => {
    if (!listRef.current || isLoading || !hasMore) return;
    const { scrollTop, scrollHeight, clientHeight } = listRef.current;

    if (scrollHeight - scrollTop - clientHeight < 50) {
      setPage((p) => p + 1);
    }
  };

  const handleJumpMessage = async (m: Message) => {
    const el = document.getElementById(m.id);
    if (el) {
      el.classList.add("highlight");
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => {
        el.classList.remove("highlight");
      }, 5000);
    } else {
      setTargetMessageId(m.id);
      await fetchMessages(currentChat?.id, m.createdAt.toString(), Direction.Both);
    }
    onClose();
  };

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose} />}
      <div
        className={`fixed top-0 right-0 z-50 ${scope === "external" ? "max-w-[500px]" : "md:w-1/4"} w-full h-screen bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
            Search in Conversation
          </h2>
          <ButtonCustom
            icon={<Icons.FiX size={20} />}
            onClick={onClose}
            variant="icon"
            color="gray"
          />
        </div>
        <div className="flex flex-col h-[calc(100%-56px)]">
          <div className="p-3 border-b border-gray-100 dark:border-gray-700">
            <div className="relative">
              <InputCustom
                value={keyword}
                label="Type to search"
                onChange={(e) => setKeyword(e.target.value)}
                type="text"
                className="pr-8"
                inputSize="sm"
              />
              {keyword && (
                <button
                  type="button"
                  onClick={() => setKeyword("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 
                                        w-5 h-5 flex items-center justify-center cursor-pointer
                                        rounded-full bg-gray-300 hover:bg-gray-400 
                                        dark:bg-gray-600 dark:hover:bg-gray-500 
                                        text-white transition"
                >
                  <Icons.FiX size={12} />
                </button>
              )}
            </div>
            <div className="flex items-center gap-2 mt-3">
              <span className="text-sm text-gray-500">
                <Icons.FilterIcon />
              </span>
              <div className="relative">
                <ButtonCustom
                  variant="outline"
                  size="sm"
                  label="Time"
                  icon={<Icons.ChevronDownIcon />}
                  onClick={() => setOpenFilter(openFilter === "time" ? null : "time")}
                />
                {openFilter === "time" && (
                  <DateDropdown
                    open
                    onClose={() => setOpenFilter(null)}
                    value={timeRange}
                    onChange={(range) => setTimeRange(range)}
                  />
                )}
              </div>
              <div className="relative">
                <ButtonCustom
                  variant="outline"
                  size="sm"
                  label={
                    senderId
                      ? senderId === user?.sub
                        ? "You"
                        : currentChat?.receiver?.fullname
                      : "Sender"
                  }
                  icon={<Icons.ChevronDownIcon />}
                  onClick={() => setOpenFilter(openFilter === "sender" ? null : "sender")}
                />
                {openFilter === "sender" && (
                  <div className="absolute mt-2 w-40 bg-white dark:bg-gray-700 rounded-lg shadow-lg z-50">
                    <div
                      className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                      onClick={() => {
                        setSenderId(user?.sub);
                        setOpenFilter(null);
                      }}
                    >
                      You
                    </div>
                    <div
                      className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                      onClick={() => {
                        setSenderId(currentChat?.receiver?.id);
                        setOpenFilter(null);
                      }}
                    >
                      {currentChat?.receiver?.fullname}
                    </div>
                    <div
                      className="px-3 py-2 text-sm cursor-pointer text-red-500 hover:bg-gray-100 dark:hover:bg-gray-600"
                      onClick={() => {
                        setSenderId(undefined);
                        setOpenFilter(null);
                      }}
                    >
                      Clear
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto" ref={listRef} onScroll={handleScroll}>
            {isLoading && page === 1 ? (
              <p className="text-sm text-gray-500">Loading...</p>
            ) : listSearch.length ? (
              <ul>
                {listSearch.map((m) => {
                  const isMe = m.createdByUserId === user?.sub;
                  const sender = isMe
                    ? { fullname: "You", avatar: user?.email }
                    : {
                        fullname: currentChat?.receiver?.fullname,
                        avatar: currentChat?.receiver?.fullname,
                      };
                  return (
                    <li
                      key={m.id}
                      onClick={() => handleJumpMessage(m)}
                      className="flex items-start gap-3 cursor-pointer p-3 border-b border-gray-200 dark:border-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors"
                    >
                      {/* <Image
                        src={`https://avatar.iran.liara.run/username?username=${sender.avatar || "U"}`}
                        alt={sender.fullname || ""}
                        width={40}
                        height={40}
                        className="rounded-full shadow-sm border border-gray-200"
                      /> */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                            {sender.fullname}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {formatRelativeTime(m.updatedAt)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">
                          <Highlighter
                            highlightClassName="font-semibold text-blue-600 bg-blue-100/60 dark:text-blue-400 dark:bg-blue-500/20 rounded px-0.5"
                            searchWords={[debouncedKeyword]}
                            autoEscape={true}
                            textToHighlight={getSnippet(m.content, debouncedKeyword)}
                          />
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <Notfound />
            )}
            {isLoading && page > 1 && (
              <div className="w-6 h-6 border-3 border-t-blue-500 border-gray-300 rounded-full animate-spin"></div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
