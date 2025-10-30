
export type Tone = 'Professional' | 'Witty' | 'Urgent';

export type SocialPlatform = 'LinkedIn' | 'Twitter' | 'Instagram';

export interface SocialPost {
  text: string;
  imagePrompt: string;
  imageUrl?: string;
}

export interface GeneratedContent {
  linkedin: SocialPost;
  twitter: SocialPost;
  instagram: SocialPost;
}
