'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  ImageIcon, 
  FileTextIcon, 
  MicIcon, 
  SettingsIcon,
  UploadIcon,
  SendIcon,
  PlusIcon
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface ChatControlsProps {
  onImageUpload: (file: File) => void;
  onSendMessage?: (content: string) => void;
}

type ModalType = 'image-upload' | 'voice-settings' | 'chat-settings' | 'file-upload' | null;

const ChatControls: React.FC<ChatControlsProps> = ({ onImageUpload, onSendMessage }) => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [inputValue, setInputValue] = useState('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file);
      setActiveModal(null);
    }
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && onSendMessage) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  const controlButtons = [
    {
      id: 'image-upload',
      icon: ImageIcon,
      label: 'Upload Image',
      color: 'text-blue-600 dark:text-blue-400',
      action: () => setActiveModal('image-upload')
    },
    {
      id: 'file-upload',
      icon: FileTextIcon,
      label: 'Upload File',
      color: 'text-green-600 dark:text-green-400',
      action: () => setActiveModal('file-upload')
    },
    {
      id: 'voice-settings',
      icon: MicIcon,
      label: 'Voice Settings',
      color: 'text-purple-600 dark:text-purple-400',
      action: () => setActiveModal('voice-settings')
    },
    {
      id: 'chat-settings',
      icon: SettingsIcon,
      label: 'Chat Settings',
      color: 'text-orange-600 dark:text-orange-400',
      action: () => setActiveModal('chat-settings')
    }
  ];

  const renderModal = () => {
    switch (activeModal) {
      case 'image-upload':
        return (
          <Dialog open={true} onOpenChange={closeModal}>
            <DialogContent className="max-w-md" style={{
              background: 'linear-gradient(135deg, rgba(241, 242, 181, 0.1), rgba(19, 80, 88, 0.2))',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5 text-blue-600" />
                  Upload Image
                </DialogTitle>
                <DialogDescription>
                  Choose an image file to share in the conversation
                </DialogDescription>
              </DialogHeader>
              
              <div className="py-6">
                <label className="block cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                    <UploadIcon className="h-8 w-8 mx-auto mb-3 text-muted-foreground" />
                    <p className="text-sm font-medium mb-1">Click to upload image</p>
                    <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
                  </div>
                </label>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={closeModal}>
                  Cancel
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      case 'file-upload':
        return (
          <Dialog open={true} onOpenChange={closeModal}>
            <DialogContent className="max-w-md" style={{
              background: 'linear-gradient(135deg, rgba(241, 242, 181, 0.1), rgba(19, 80, 88, 0.2))',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <FileTextIcon className="h-5 w-5 text-green-600" />
                  Upload Document
                </DialogTitle>
                <DialogDescription>
                  Upload documents for AI analysis and discussion
                </DialogDescription>
              </DialogHeader>
              
              <div className="py-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <FileTextIcon className="h-6 w-6" />
                    <span className="text-xs">PDF Document</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <FileTextIcon className="h-6 w-6" />
                    <span className="text-xs">Text File</span>
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground text-center">
                  Feature coming soon • AI document analysis capabilities
                </p>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={closeModal}>
                  Close
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      case 'voice-settings':
        return (
          <Dialog open={true} onOpenChange={closeModal}>
            <DialogContent className="max-w-md" style={{
              background: 'linear-gradient(135deg, rgba(241, 242, 181, 0.1), rgba(19, 80, 88, 0.2))',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <MicIcon className="h-5 w-5 text-purple-600" />
                  Voice Settings
                </DialogTitle>
                <DialogDescription>
                  Configure voice input and speech features
                </DialogDescription>
              </DialogHeader>
              
              <div className="py-6 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="text-sm font-medium">Voice Input</p>
                      <p className="text-xs text-muted-foreground">Enable microphone for voice messages</p>
                    </div>
                    <Button variant="outline" size="sm" disabled>
                      Coming Soon
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="text-sm font-medium">Text-to-Speech</p>
                      <p className="text-xs text-muted-foreground">Hear AI responses aloud</p>
                    </div>
                    <Button variant="outline" size="sm" disabled>
                      Coming Soon
                    </Button>
                  </div>
                </div>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={closeModal}>
                  Close
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      case 'chat-settings':
        return (
          <Dialog open={true} onOpenChange={closeModal}>
            <DialogContent className="max-w-md" style={{
              background: 'linear-gradient(135deg, rgba(241, 242, 181, 0.1), rgba(19, 80, 88, 0.2))',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <SettingsIcon className="h-5 w-5 text-orange-600" />
                  Chat Settings
                </DialogTitle>
                <DialogDescription>
                  Customize your chat experience and preferences
                </DialogDescription>
              </DialogHeader>
              
              <div className="py-6 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="text-sm font-medium">Auto-scroll</p>
                      <p className="text-xs text-muted-foreground">Automatically scroll to new messages</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Enabled
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="text-sm font-medium">Timestamps</p>
                      <p className="text-xs text-muted-foreground">Show message timestamps</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Enabled
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="text-sm font-medium">Typing Indicators</p>
                      <p className="text-xs text-muted-foreground">Show when AI is typing</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Enabled
                    </Button>
                  </div>
                </div>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={closeModal}>
                  Save Settings
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <div className="h-full flex items-center space-x-2">
        {/* Add Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setActiveModal('image-upload')}
          className="h-8 w-8 p-0 rounded-full text-white transition-all duration-200 border-0"
          title="Add content"
          style={{
            background: 'linear-gradient(40deg, #f1f2b5, #135058)',
            filter: 'drop-shadow(0 4px 12px rgba(19, 80, 88, 0.4))'
          }}
        >
          <PlusIcon className="h-4 w-4" />
        </Button>
        
        {/* Message Input */}
        <form onSubmit={handleSendMessage} className="flex-1 flex space-x-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Describe your video..."
            className="flex-1 bg-transparent border-none text-white placeholder:text-gray-400 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
            autoComplete="off"
          />
          <Button 
            type="submit" 
            variant="ghost"
            size="sm"
            disabled={!inputValue.trim()}
            className="h-8 w-8 p-0 rounded-full text-white disabled:opacity-50 border-0"
            style={{
              background: 'linear-gradient(40deg, #f1f2b5, #135058)',
              filter: 'drop-shadow(0 4px 12px rgba(19, 80, 88, 0.4))'
            }}
          >
            <SendIcon className="h-3 w-3" />
          </Button>
        </form>
        
        {/* Control Buttons */}
        <div className="flex items-center space-x-1">
          {controlButtons.slice(1).map((button) => {
            const IconComponent = button.icon;
            return (
              <Button
                key={button.id}
                variant="ghost"
                size="sm"
                onClick={button.action}
                className="h-8 w-8 p-0 rounded bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white"
                title={button.label}
              >
                <IconComponent className="h-3 w-3" />
              </Button>
            );
          })}
        </div>
      </div>
      
      {renderModal()}
    </>
  );
};

export default ChatControls;