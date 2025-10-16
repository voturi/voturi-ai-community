'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  ScissorsIcon, 
  PaletteIcon, 
  ZapIcon, 
  FilterIcon,
  WandIcon,
  SparklesIcon 
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type ModalType = 'trim-edit' | 'color-correction' | 'effects' | 'filters' | null;

const VideoControls: React.FC = () => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const closeModal = () => {
    setActiveModal(null);
  };

  const controlButtons = [
    {
      id: 'trim-edit',
      icon: ScissorsIcon,
      label: 'Trim & Edit',
      color: 'text-red-600 dark:text-red-400',
      action: () => setActiveModal('trim-edit')
    },
    {
      id: 'color-correction',
      icon: PaletteIcon,
      label: 'Color Correction',
      color: 'text-pink-600 dark:text-pink-400',
      action: () => setActiveModal('color-correction')
    },
    {
      id: 'effects',
      icon: ZapIcon,
      label: 'Effects',
      color: 'text-yellow-600 dark:text-yellow-400',
      action: () => setActiveModal('effects')
    },
    {
      id: 'filters',
      icon: FilterIcon,
      label: 'Filters',
      color: 'text-cyan-600 dark:text-cyan-400',
      action: () => setActiveModal('filters')
    }
  ];

  const renderModal = () => {
    switch (activeModal) {
      case 'trim-edit':
        return (
          <Dialog open={true} onOpenChange={closeModal}>
            <DialogContent className="max-w-lg" style={{
              background: 'linear-gradient(135deg, rgba(241, 242, 181, 0.1), rgba(19, 80, 88, 0.2))',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <ScissorsIcon className="h-5 w-5 text-red-600" />
                  Video Trim & Edit
                </DialogTitle>
                <DialogDescription>
                  Professional video editing tools for precise trimming and cutting
                </DialogDescription>
              </DialogHeader>
              
              <div className="py-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="h-20 flex-col gap-2" disabled>
                    <ScissorsIcon className="h-6 w-6" />
                    <span className="text-xs">Trim Video</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2" disabled>
                    <WandIcon className="h-6 w-6" />
                    <span className="text-xs">Split Clips</span>
                  </Button>
                </div>
                
                {/* Timeline Placeholder */}
                <div className="bg-muted/50 p-4 rounded-lg border-2 border-dashed">
                  <div className="flex items-center justify-center h-16">
                    <div className="text-center">
                      <p className="text-sm font-medium mb-1">Video Timeline</p>
                      <p className="text-xs text-muted-foreground">Drag to select trim points</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center text-xs text-muted-foreground">
                  <span>Start: 00:00</span>
                  <span>Duration: 00:00</span>
                  <span>End: 00:00</span>
                </div>
                
                <p className="text-xs text-muted-foreground text-center">
                  🚀 Coming Soon • Advanced video editing capabilities with precision trimming
                </p>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={closeModal}>
                  Close
                </Button>
                <Button disabled>
                  Apply Edits
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      case 'color-correction':
        return (
          <Dialog open={true} onOpenChange={closeModal}>
            <DialogContent className="max-w-lg" style={{
              background: 'linear-gradient(135deg, rgba(241, 242, 181, 0.1), rgba(19, 80, 88, 0.2))',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <PaletteIcon className="h-5 w-5 text-pink-600" />
                  Color Correction
                </DialogTitle>
                <DialogDescription>
                  Professional color grading and correction tools
                </DialogDescription>
              </DialogHeader>
              
              <div className="py-6 space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <Button variant="outline" className="flex-col gap-2 py-4" disabled>
                    <div className="w-6 h-6 bg-gradient-to-r from-red-400 to-blue-400 rounded"></div>
                    <span className="text-xs">Brightness</span>
                  </Button>
                  <Button variant="outline" className="flex-col gap-2 py-4" disabled>
                    <div className="w-6 h-6 bg-gradient-to-r from-gray-400 to-white rounded"></div>
                    <span className="text-xs">Contrast</span>
                  </Button>
                  <Button variant="outline" className="flex-col gap-2 py-4" disabled>
                    <div className="w-6 h-6 bg-gradient-to-r from-orange-400 to-purple-400 rounded"></div>
                    <span className="text-xs">Saturation</span>
                  </Button>
                </div>
                
                {/* Color Wheels Placeholder */}
                <div className="bg-muted/50 p-4 rounded-lg border-2 border-dashed">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-2 border-2 border-dashed border-muted-foreground/30 rounded-full flex items-center justify-center">
                        <PaletteIcon className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <p className="text-xs text-muted-foreground">Highlights</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-2 border-2 border-dashed border-muted-foreground/30 rounded-full flex items-center justify-center">
                        <PaletteIcon className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <p className="text-xs text-muted-foreground">Shadows</p>
                    </div>
                  </div>
                </div>
                
                <p className="text-xs text-muted-foreground text-center">
                  🎨 Coming Soon • Professional color grading with real-time preview
                </p>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={closeModal}>
                  Close
                </Button>
                <Button disabled>
                  Apply Colors
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      case 'effects':
        return (
          <Dialog open={true} onOpenChange={closeModal}>
            <DialogContent className="max-w-lg" style={{
              background: 'linear-gradient(135deg, rgba(241, 242, 181, 0.1), rgba(19, 80, 88, 0.2))',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <ZapIcon className="h-5 w-5 text-yellow-600" />
                  Video Effects
                </DialogTitle>
                <DialogDescription>
                  Add dynamic effects and animations to your video
                </DialogDescription>
              </DialogHeader>
              
              <div className="py-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="h-20 flex-col gap-2" disabled>
                    <ZapIcon className="h-6 w-6" />
                    <span className="text-xs">Motion Blur</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2" disabled>
                    <SparklesIcon className="h-6 w-6" />
                    <span className="text-xs">Particles</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2" disabled>
                    <WandIcon className="h-6 w-6" />
                    <span className="text-xs">Transitions</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2" disabled>
                    <FilterIcon className="h-6 w-6" />
                    <span className="text-xs">Distortion</span>
                  </Button>
                </div>
                
                {/* Effects Preview */}
                <div className="bg-muted/50 p-4 rounded-lg border-2 border-dashed">
                  <div className="text-center">
                    <div className="text-4xl mb-2">✨</div>
                    <p className="text-sm font-medium mb-1">Effects Preview</p>
                    <p className="text-xs text-muted-foreground">Select effects to preview in real-time</p>
                  </div>
                </div>
                
                <p className="text-xs text-muted-foreground text-center">
                  ⚡ Coming Soon • Hollywood-grade effects with GPU acceleration
                </p>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={closeModal}>
                  Close
                </Button>
                <Button disabled>
                  Add Effects
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      case 'filters':
        return (
          <Dialog open={true} onOpenChange={closeModal}>
            <DialogContent className="max-w-lg" style={{
              background: 'linear-gradient(135deg, rgba(241, 242, 181, 0.1), rgba(19, 80, 88, 0.2))',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <FilterIcon className="h-5 w-5 text-cyan-600" />
                  Video Filters
                </DialogTitle>
                <DialogDescription>
                  Apply creative filters and styles to your video
                </DialogDescription>
              </DialogHeader>
              
              <div className="py-6 space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <Button variant="outline" className="flex-col gap-2 py-4" disabled>
                    <div className="w-6 h-6 bg-gradient-to-br from-amber-300 to-amber-600 rounded"></div>
                    <span className="text-xs">Vintage</span>
                  </Button>
                  <Button variant="outline" className="flex-col gap-2 py-4" disabled>
                    <div className="w-6 h-6 bg-gradient-to-br from-gray-300 to-gray-600 rounded"></div>
                    <span className="text-xs">B&W</span>
                  </Button>
                  <Button variant="outline" className="flex-col gap-2 py-4" disabled>
                    <div className="w-6 h-6 bg-gradient-to-br from-cyan-300 to-blue-600 rounded"></div>
                    <span className="text-xs">Cool</span>
                  </Button>
                  <Button variant="outline" className="flex-col gap-2 py-4" disabled>
                    <div className="w-6 h-6 bg-gradient-to-br from-pink-300 to-pink-600 rounded"></div>
                    <span className="text-xs">Warm</span>
                  </Button>
                  <Button variant="outline" className="flex-col gap-2 py-4" disabled>
                    <div className="w-6 h-6 bg-gradient-to-br from-purple-300 to-purple-600 rounded"></div>
                    <span className="text-xs">Cinematic</span>
                  </Button>
                  <Button variant="outline" className="flex-col gap-2 py-4" disabled>
                    <div className="w-6 h-6 bg-gradient-to-br from-green-300 to-green-600 rounded"></div>
                    <span className="text-xs">Natural</span>
                  </Button>
                </div>
                
                {/* Filter Intensity */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Filter Intensity</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    defaultValue="50"
                    disabled
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Subtle</span>
                    <span>Intense</span>
                  </div>
                </div>
                
                <p className="text-xs text-muted-foreground text-center">
                  🎬 Coming Soon • Instagram-style filters with custom intensity control
                </p>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={closeModal}>
                  Close
                </Button>
                <Button disabled>
                  Apply Filter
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
      <div className="h-full flex items-center justify-between px-2">
        {/* Video Info */}
        <div className="flex items-center space-x-3 text-white/80">
          <div className="flex items-center space-x-1">
            <span className="text-xs font-medium" style={{
              background: 'linear-gradient(40deg, #f1f2b5, #135058)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.5))'
            }}>Video</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="text-xs" style={{
              background: 'linear-gradient(40deg, #f1f2b5, #135058)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.5))'
            }}>2:3</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="text-xs" style={{
              background: 'linear-gradient(40deg, #f1f2b5, #135058)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.5))'
            }}>480p</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="text-xs" style={{
              background: 'linear-gradient(40deg, #f1f2b5, #135058)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.5))'
            }}>5s</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="text-xs" style={{
              background: 'linear-gradient(40deg, #f1f2b5, #135058)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.5))'
            }}>2v</span>
          </div>
        </div>
        
        {/* Control Buttons */}
        <div className="flex items-center space-x-1">
          {controlButtons.map((button) => {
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
        
        {/* Storyboard Button */}
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium" style={{
            background: 'linear-gradient(40deg, #f1f2b5, #135058)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.5))'
          }}>Storyboard</span>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 rounded text-white"
            title="Show storyboard"
            style={{
              background: 'linear-gradient(40deg, #f1f2b5, #135058)',
              filter: 'drop-shadow(0 2px 8px rgba(19, 80, 88, 0.3))'
            }}
          >
            <span className="text-xs">↑</span>
          </Button>
        </div>
      </div>
      
      {renderModal()}
    </>
  );
};

export default VideoControls;