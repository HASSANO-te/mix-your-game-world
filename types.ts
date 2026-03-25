import React from 'react';

export interface FeatureItem {
  title: string;
  description: string;
  icon: string;
}

export interface ImageEditState {
  originalImage: string | null;
  editedImage: string | null;
  prompt: string;
  isLoading: boolean;
  error: string | null;
}

export type Language = 'en' | 'ar';

export interface Translation {
  heroTitle: React.ReactNode;
  heroDesc: string;
  heroBtnEditor: string;
  heroBtnFeatures: string;
  heroLevel: string;
  
  navAiStudio: string;
  navFeatures: string;
  navAbout: string;
  navPlay: string;

  editorTitle: string;
  editorSubtitle: string;
  editorDesc: React.ReactNode;
  editorUploadLabel: string;
  editorUploadPlaceholder: string;
  editorPromptLabel: string;
  editorPromptPlaceholder: string;
  editorIdeasLabel: string;
  editorBtn: string;
  editorProcessing: string;
  editorResultTitle: string;
  editorOriginal: string;
  editorRemixed: string;
  editorDownload: string;
  editorPresets: string[];

  featuresTitle: string;
  featuresSubtitle: string;
  featuresDesc: string;
  featureItems: FeatureItem[];

  footerDesc: string;
  footerQuickLinks: string;
  footerHome: string;
  footerSupport: string;
  footerGetGame: string;
  footerDisclaimer: string;
}