import MessageContainer from "@/views/message";

export default function MessagesLayout({ children }: { children: React.ReactNode }) {
  return <MessageContainer>{children}</MessageContainer>;
}
