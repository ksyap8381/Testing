
import React from 'react';
import { Project, Service, PRDData } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Pulse E-Commerce Platform',
    description: 'A scalable e-commerce solution built with React and Node.js, featuring real-time inventory tracking and dynamic checkout flows.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    imageUrl: 'https://picsum.photos/seed/project1/800/600'
  },
  {
    id: '2',
    title: 'CloudSentry Dashboard',
    description: 'Cloud monitoring system providing granular insights into server health and application performance metrics.',
    tags: ['TypeScript', 'GraphQL', 'AWS', 'D3.js'],
    imageUrl: 'https://picsum.photos/seed/project2/800/600'
  },
  {
    id: '3',
    title: 'HealthTrack Pro',
    description: 'Mobile-first health tracker using machine learning to predict wellness trends based on biometric data.',
    tags: ['React Native', 'Firebase', 'TensorFlow.js'],
    imageUrl: 'https://picsum.photos/seed/project3/800/600'
  }
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Full-Stack Web Development',
    description: 'Building end-to-end web applications with modern stacks, focusing on performance, SEO, and scalability.',
    icon: 'code'
  },
  {
    id: '2',
    title: 'Cloud Infrastructure & DevOps',
    description: 'Optimizing deployment pipelines and managing cloud resources (AWS/GCP) for maximum uptime.',
    icon: 'cloud'
  },
  {
    id: '3',
    title: 'API Integration & Design',
    description: 'Creating robust, secure REST and GraphQL APIs that serve as the backbone for your digital products.',
    icon: 'database'
  }
];

export const PRD_CONTENT: PRDData = {
  overview: "A sleek, high-conversion landing page designed for freelance software developers to showcase their expertise and acquire high-value leads.",
  targetUsers: "Potential clients including startup founders, CTOs of small businesses, and technical product managers seeking specialized freelance talent.",
  problemStatement: "Clients often struggle to quickly evaluate a developer's specific skill set, verify their quality of work through past projects, and find a frictionless way to initiate contact.",
  goals: [
    "Establish immediate professional credibility.",
    "Showcase a curated selection of high-impact work.",
    "Convert visitors into leads via a simplified inquiry funnel.",
    "Provide an interactive 'AI Assistant' to answer technical questions about the developer's stack."
  ],
  keyFeatures: [
    "Responsive Hero Section with a clear value proposition.",
    "Services section detailing core developer offerings.",
    "Projects showcase highlighting 2-3 key technical achievements.",
    "AI-Powered Portfolio Assistant (Gemini) for instant Q&A.",
    "Streamlined Contact Form for client inquiries."
  ],
  userStories: [
    "As a busy startup founder, I want to see a developer's stack immediately so I don't waste time on a mismatch.",
    "As a technical lead, I want to see live code or deep technical project descriptions to verify the developer's competence.",
    "As a potential client, I want a simple way to leave my contact details and a brief project overview."
  ],
  scopeIn: [
    "Single-page responsive layout.",
    "Intro/About section.",
    "Services & Pricing overview.",
    "Portfolio/Projects display.",
    "Contact form UI.",
    "Gemini AI integration for portfolio queries."
  ],
  scopeOut: [
    "Backend CMS for project management.",
    "User authentication.",
    "Client dashboard or project portal.",
    "Payment processing integration."
  ]
};
