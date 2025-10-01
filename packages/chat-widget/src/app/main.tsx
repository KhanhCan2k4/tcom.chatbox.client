import ChatContainer from "@views/message/chat/index";
import LoadContainer from "@views/message/load/index";
import MessageContainer from "@views/message";
import Providers from "@/providers/providers";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { Scope, useScope } from "@/providers/scope-provider";

export type ChatWidgetProps = {
  scope?: Scope;
};

export default function ChatWidget({ scope = "intenal" }: ChatWidgetProps) {
  const { setScope } = useScope();
  setScope(scope);
  return (
    <Router>
      <Providers>
        <Routes>
          <Route
            path="/messages/:slug"
            element={
              <MessageContainer scope={scope}>
                <ChatContainer />
              </MessageContainer>
            }
          />
          <Route
            path="/messages"
            element={
              <MessageContainer scope={scope}>
                <LoadContainer />
              </MessageContainer>
            }
          />
        </Routes>
      </Providers>
    </Router>
  );
}
