
import React, { useState, useMemo } from 'react';
import type { SocialPlatform, SocialPost } from '../types';
import { LinkedInIcon, TwitterIcon, InstagramIcon, CopyIcon, CheckIcon } from './Icon';

interface SocialPostCardProps {
  platform: SocialPlatform;
  content: SocialPost;
}

const platformConfig = {
  LinkedIn: {
    icon: <LinkedInIcon />,
    color: 'border-sky-500',
  },
  Twitter: {
    icon: <TwitterIcon />,
    color: 'border-blue-400',
  },
  Instagram: {
    icon: <InstagramIcon />,
    color: 'border-pink-500',
  },
};

const SocialPostCard: React.FC<SocialPostCardProps> = ({ platform, content }) => {
  const [copied, setCopied] = useState(false);
  const config = useMemo(() => platformConfig[platform], [platform]);

  const handleCopy = () => {
    navigator.clipboard.writeText(content.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`bg-gray-800 rounded-2xl overflow-hidden shadow-lg border-t-4 ${config.color} animate-slide-up`} style={{animationDelay: '0.2s'}}>
      <div className="p-5">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-3">
            {config.icon}
            <h2 className="text-2xl font-bold text-white">{platform}</h2>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 bg-gray-700 text-gray-300 px-3 py-1.5 rounded-md text-xs font-medium hover:bg-gray-600 transition-colors"
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
            {copied ? 'Copied!' : 'Copy Text'}
          </button>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-5 p-5 pt-0">
        <div className="space-y-3">
           <h3 className="font-semibold text-gray-400 text-sm">Generated Text</h3>
           <div className="bg-gray-900/50 p-4 rounded-lg whitespace-pre-wrap text-gray-300 text-sm max-h-60 overflow-y-auto">
             {content.text}
           </div>
        </div>
        <div className="space-y-3">
            <h3 className="font-semibold text-gray-400 text-sm">Generated Image</h3>
            {content.imageUrl ? (
                <img
                    src={content.imageUrl}
                    alt={`${platform} post image`}
                    className="rounded-lg w-full h-auto object-cover aspect-auto"
                />
            ) : (
                <div className="w-full aspect-square bg-gray-700 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500">Image not available</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default SocialPostCard;
