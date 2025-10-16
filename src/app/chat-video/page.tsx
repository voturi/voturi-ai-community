'use client';

import React, { useState } from 'react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import ChatWindow from '@/components/chat-video/ChatWindow';
import VideoPlayer from '@/components/chat-video/VideoPlayer';
import ChatControls from '@/components/chat-video/ChatControls';
import VideoControls from '@/components/chat-video/VideoControls';

export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  type?: 'text' | 'image';
  imageUrl?: string;
}

const ChatVideoPage = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      content: 'Welcome to the Chat & Video Interface! How can I help you today?',
      sender: 'ai',
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  const [videoSource, setVideoSource] = useState<string | null>(null);

  const handleSendMessage = (content: string, type: 'text' | 'image' = 'text', imageUrl?: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      content,
      sender: 'user',
      timestamp: new Date(),
      type,
      imageUrl
    };
    
    setMessages(prev => [...prev, newMessage]);
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: type === 'image' 
          ? 'I can see the image you shared. How can I help you with it?'
          : `Thanks for your message: "${content}". How else can I assist you?`,
        sender: 'ai',
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const handleImageUpload = (file: File) => {
    const imageUrl = URL.createObjectURL(file);
    handleSendMessage(`Uploaded image: ${file.name}`, 'image', imageUrl);
  };

  const handleVideoLoad = (source: string) => {
    setVideoSource(source);
  };

  return (
    <main className="h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex flex-col p-4">
      {/* Main Content Container */}
      <div className="flex-1 flex flex-col bg-background rounded-xl shadow-2xl ring-1 overflow-hidden"
           style={{
             boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(241, 242, 181, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 0 30px -10px rgba(241, 242, 181, 0.2), 0 0 30px -10px rgba(19, 80, 88, 0.1)'
           }}>
        {/* Content Panels */}
        <div className="flex-1">
          <PanelGroup direction="horizontal">
            {/* Section 1: Chat Window */}
            <Panel 
              defaultSize={50} 
              minSize={20} 
              maxSize={80}
              className="bg-background"
            >
              <div className="h-full flex flex-col relative">
                <div className="absolute inset-0 bg-gradient-to-b from-gray-50/5 to-transparent pointer-events-none"></div>
                <ChatWindow 
                  messages={messages}
                  onSendMessage={handleSendMessage}
                />
                {/* Chat Controls Bar */}
                <div className="h-12 bg-gray-900/95 px-3 shadow-inner">
                  <ChatControls 
                    onImageUpload={handleImageUpload} 
                    onSendMessage={(content) => handleSendMessage(content)}
                  />
                </div>
              </div>
            </Panel>
            
            <PanelResizeHandle className="w-1 transition-all duration-300" style={{
              background: 'linear-gradient(to bottom, rgba(107, 114, 128, 0.3), rgba(241, 242, 181, 0.4), rgba(19, 80, 88, 0.4), rgba(107, 114, 128, 0.3))',
              filter: 'drop-shadow(0 0 6px rgba(19, 80, 88, 0.3))'
            }} />
            
            {/* Video Player Panel */}
            <Panel 
              defaultSize={50} 
              minSize={20} 
              maxSize={80}
              className="bg-background"
            >
              <div className="h-full flex flex-col relative">
                <div className="absolute inset-0 bg-gradient-to-b from-gray-900/5 via-transparent to-gray-900/10 pointer-events-none"></div>
                <VideoPlayer 
                  videoSource={videoSource}
                  onVideoLoad={handleVideoLoad}
                />
                {/* Video Controls Bar */}
                <div className="h-12 bg-gray-900/95 px-3 shadow-inner">
                  <VideoControls />
                </div>
              </div>
            </Panel>
          </PanelGroup>
        </div>
      </div>
    </main>
  );
};

export default ChatVideoPage;