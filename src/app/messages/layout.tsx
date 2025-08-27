import { MessageSidebarContainer } from "@/views/message/sidebar";

export default function MessagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full">
      <aside className="w-full md:w-1/5 min-h-screen">
        <MessageSidebarContainer />
      </aside>

      <main className="flex-1 hidden md:block">{children}</main>
    </div>
  );
}
