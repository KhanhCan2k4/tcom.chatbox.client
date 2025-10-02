import ChatContainer from "@chat-widget/views/message/chat/index";
import LoadContainer from "@chat-widget/views/message/load/index";
import MessageContainer from "@chat-widget/views/message";
import Providers from "@chat-widget/providers/providers";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { Scope } from "@chat-widget/providers/scope-provider";

export type ChatWidgetProps = {
  scope?: Scope;
  topSideBar?: React.ReactElement;
  bottomSideBar?: React.ReactElement;
};

export default function ChatWidget({
  scope = "intenal",
  topSideBar,
  bottomSideBar,
}: ChatWidgetProps) {
  return (
    <Router>
      <Providers>
        <Routes>
          <Route
            path="/messages/:slug"
            element={
              <MessageContainer scope={scope} topSideBar={topSideBar} bottomSideBar={bottomSideBar}>
                <ChatContainer />
              </MessageContainer>
            }
          />
          <Route
            path="/messages"
            element={
              <MessageContainer scope={scope} topSideBar={topSideBar} bottomSideBar={bottomSideBar}>
                <LoadContainer />
              </MessageContainer>
            }
          />
        </Routes>
      </Providers>
    </Router>
  );
}
