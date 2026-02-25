# Project Specification: I Ching Oracle & Zen Tarot Generator

## 1. Project Overview
This project is a modern, mystical web application that combines the ancient wisdom of the **I Ching (Book of Changes)** with the generative power of **Google Gemini AI**. It offers two primary experiences:
1.  **I Ching Divination (易經占卜)**: Users can ask a question, receive a hexagram, and get a personalized interpretation from an AI-powered oracle.
2.  **Zen Tarot / I Ching Generator (卦象生圖)**: Users can generate artistic, Zen Tarot-style visualizations for each of the 64 hexagrams using AI image generation.

## 2. Tech Stack
-   **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
-   **AI Integration**: [Google Gemini API](https://ai.google.dev/) (`@google/genai` SDK)
    -   **Text Generation**: `gemini-3-flash-preview` (for divination interpretation)
    -   **Image Generation**: `gemini-2.5-flash-image` (for generating hexagram imagery)
-   **Animations**: [Motion](https://motion.dev/) (`motion/react`)
-   **Icons**: [Lucide React](https://lucide.dev/)

## 3. Core Features

### 3.1. I Ching Divination (易經占卜)
-   **User Input**: Users enter a question or focus on a situation.
-   **Hexagram Selection**: The app randomly selects one of the 64 hexagrams.
-   **AI Interpretation**:
    -   The app constructs a prompt including the user's question and the selected hexagram's details (Name, Symbol, Structure, Judgment, Nature, and **Image Imagery**).
    -   **Gemini 3 Flash** acts as an I Ching master to provide guidance.
    -   The interpretation explains the symbolism and offers practical advice in **Traditional Chinese (繁體中文)**, using modern, accessible language.
-   **Visuals**: Displays the hexagram symbol and attempts to load a pre-generated image from `/public/hexagrams/`.

### 3.2. I Ching Image Generator (卦象生圖)
-   **Hexagram Gallery**: Users can browse through the 64 hexagrams.
-   **AI Image Generation**:
    -   Uses **Gemini 2.5 Flash Image** to generate a "Zen Tarot" style illustration for the current hexagram.
    -   **Prompt Engineering**: Combines a master style prompt (Osho Zen Tarot style, abstract, spiritual) with the specific "Subject" description of the hexagram.
-   **Edit Mode**: Users can refine the generated image by providing additional text prompts (e.g., "add a retro filter").
-   **Download**: Users can save the generated images locally.

## 4. Data Structure
The application relies on a structured dataset of the 64 I Ching hexagrams, located in `app/data/hexagrams.ts`.

### Hexagram Interface
```typescript
export interface Hexagram {
  id: number;       // e.g., 1
  name: string;     // e.g., "乾為天"
  symbol: string;   // e.g., "䷀"
  structure: string;// e.g., "乾上乾下"
  judgment: string; // Original I Ching judgment text
  nature: string;   // The nature/essence of the hexagram
  subject: string;  // Visual imagery description for AI generation
}
```

## 5. Environment Variables
The application requires the following environment variable to access the Google Gemini API:

```env
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

## 6. Directory Structure
```
/
├── app/
│   ├── components/
│   │   ├── Divination.tsx       # Main component for the Divination feature
│   │   ├── Generator.tsx        # (Optional) Generic image generator component
│   │   ├── IChingGenerator.tsx  # Main component for the I Ching Image Generator feature
│   │   └── TarotCard.tsx        # Component to display the generated card
│   ├── data/
│   │   └── hexagrams.ts         # Data file containing the 64 hexagrams
│   ├── globals.css              # Global styles (Tailwind imports)
│   ├── layout.tsx               # Root layout with fonts and metadata
│   └── page.tsx                 # Home page with navigation between modes
├── public/
│   └── hexagrams/               # Directory for storing static hexagram images
├── .env.example                 # Example environment variables
├── next.config.ts               # Next.js configuration
├── package.json                 # Dependencies and scripts
└── project_spec.md              # This specification file
```

## 7. Future Enhancements (Roadmap)
-   **Save Readings**: Allow users to save their divination history to local storage or a database.
-   **Share Functionality**: Enable sharing of readings and generated images on social media.
-   **Advanced Divination**: Implement the coin toss method (3 coins thrown 6 times) for a more authentic hexagram generation process, including changing lines.
-   **Soundscapes**: Add ambient background music or sound effects to enhance the meditative atmosphere.
