"use client";

import ChatInput from "@/components/ChatInput";
import ChatMessages from "@/components/ChatMessages";
import LogoutButton from "@/components/LogoutButton";

export default function ChatPage() {
  return (
    <h1>
      <LogoutButton />
      <ChatMessages />
      <ChatInput />
    </h1>
  );
}
