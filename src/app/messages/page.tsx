import MessagesContainer from "../../../packages/chat-widget/src/views/message";
import LoadContainer from "../../../packages/chat-widget/src/views/message/load";

export default function MessagePage() {
  return (
    <MessagesContainer>
      <LoadContainer />
    </MessagesContainer>
  );
}
