import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';

export function ChatArea() {
  return (
    <main className="flex-1 flex flex-col bg-background relative overflow-hidden">
      <MessageList />
      <ChatInput />
    </main>
  );
}
