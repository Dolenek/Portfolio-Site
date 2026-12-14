export type ResponsiveImageSource = {
  type: string;
  srcSet: string;
};

export type ResponsiveImage = {
  src: string;
  width: number;
  height: number;
  sizes: string;
  sources: readonly ResponsiveImageSource[];
};

export const projectPreviewImages = {
  chatContext: {
    src: "/assets/generated/projects/chat-context-1600.jpeg?v=b50696c5e9b1",
    width: 1600,
    height: 833,
    sizes: "(max-width: 900px) calc(100vw - 2rem), 720px",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/chat-context-480.avif?v=b50696c5e9b1 480w, /assets/generated/projects/chat-context-800.avif?v=b50696c5e9b1 800w, /assets/generated/projects/chat-context-1200.avif?v=b50696c5e9b1 1200w, /assets/generated/projects/chat-context-1600.avif?v=b50696c5e9b1 1600w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/chat-context-480.webp?v=b50696c5e9b1 480w, /assets/generated/projects/chat-context-800.webp?v=b50696c5e9b1 800w, /assets/generated/projects/chat-context-1200.webp?v=b50696c5e9b1 1200w, /assets/generated/projects/chat-context-1600.webp?v=b50696c5e9b1 1600w"
      }
    ]
  },
  deadlockPatchNotes: {
    src: "/assets/generated/projects/deadlock-patch-notes-1600.jpeg?v=96cce61289e6",
    width: 1600,
    height: 840,
    sizes: "(max-width: 900px) calc(100vw - 2rem), 720px",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/deadlock-patch-notes-480.avif?v=96cce61289e6 480w, /assets/generated/projects/deadlock-patch-notes-800.avif?v=96cce61289e6 800w, /assets/generated/projects/deadlock-patch-notes-1200.avif?v=96cce61289e6 1200w, /assets/generated/projects/deadlock-patch-notes-1600.avif?v=96cce61289e6 1600w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/deadlock-patch-notes-480.webp?v=96cce61289e6 480w, /assets/generated/projects/deadlock-patch-notes-800.webp?v=96cce61289e6 800w, /assets/generated/projects/deadlock-patch-notes-1200.webp?v=96cce61289e6 1200w, /assets/generated/projects/deadlock-patch-notes-1600.webp?v=96cce61289e6 1600w"
      }
    ]
  },
  levneDeskovky: {
    src: "/assets/generated/projects/levne-deskovky-1600.jpeg?v=ea1e5c19d17b",
    width: 1600,
    height: 881,
    sizes: "(max-width: 900px) calc(100vw - 2rem), 720px",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/levne-deskovky-480.avif?v=ea1e5c19d17b 480w, /assets/generated/projects/levne-deskovky-800.avif?v=ea1e5c19d17b 800w, /assets/generated/projects/levne-deskovky-1200.avif?v=ea1e5c19d17b 1200w, /assets/generated/projects/levne-deskovky-1600.avif?v=ea1e5c19d17b 1600w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/levne-deskovky-480.webp?v=ea1e5c19d17b 480w, /assets/generated/projects/levne-deskovky-800.webp?v=ea1e5c19d17b 800w, /assets/generated/projects/levne-deskovky-1200.webp?v=ea1e5c19d17b 1200w, /assets/generated/projects/levne-deskovky-1600.webp?v=ea1e5c19d17b 1600w"
      }
    ]
  },
  naProdej: {
    src: "/assets/generated/projects/naprodej-1200.jpeg?v=b1978856c7df",
    width: 1200,
    height: 750,
    sizes: "(max-width: 900px) calc(100vw - 2rem), 720px",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/naprodej-480.avif?v=b1978856c7df 480w, /assets/generated/projects/naprodej-800.avif?v=b1978856c7df 800w, /assets/generated/projects/naprodej-1200.avif?v=b1978856c7df 1200w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/naprodej-480.webp?v=b1978856c7df 480w, /assets/generated/projects/naprodej-800.webp?v=b1978856c7df 800w, /assets/generated/projects/naprodej-1200.webp?v=b1978856c7df 1200w"
      }
    ]
  },
  dobryFarmar: {
    src: "/assets/generated/projects/dobry-farmar-800.jpeg?v=b75f1fb70666",
    width: 800,
    height: 600,
    sizes: "(max-width: 900px) calc(100vw - 2rem), 720px",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/dobry-farmar-480.avif?v=b75f1fb70666 480w, /assets/generated/projects/dobry-farmar-800.avif?v=b75f1fb70666 800w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/dobry-farmar-480.webp?v=b75f1fb70666 480w, /assets/generated/projects/dobry-farmar-800.webp?v=b75f1fb70666 800w"
      }
    ]
  },
  kucharVAkci: {
    src: "/assets/generated/projects/kuchar-v-akci-1200.jpeg?v=777a9c2e77ed",
    width: 1200,
    height: 921,
    sizes: "(max-width: 900px) calc(100vw - 2rem), 720px",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/kuchar-v-akci-480.avif?v=777a9c2e77ed 480w, /assets/generated/projects/kuchar-v-akci-800.avif?v=777a9c2e77ed 800w, /assets/generated/projects/kuchar-v-akci-1200.avif?v=777a9c2e77ed 1200w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/kuchar-v-akci-480.webp?v=777a9c2e77ed 480w, /assets/generated/projects/kuchar-v-akci-800.webp?v=777a9c2e77ed 800w, /assets/generated/projects/kuchar-v-akci-1200.webp?v=777a9c2e77ed 1200w"
      }
    ]
  },
  portfolio: {
    src: "/assets/generated/projects/portfolio-1600.jpeg?v=2cb74271b74b",
    width: 1600,
    height: 923,
    sizes: "(max-width: 900px) calc(100vw - 2rem), 720px",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/portfolio-480.avif?v=2cb74271b74b 480w, /assets/generated/projects/portfolio-800.avif?v=2cb74271b74b 800w, /assets/generated/projects/portfolio-1200.avif?v=2cb74271b74b 1200w, /assets/generated/projects/portfolio-1600.avif?v=2cb74271b74b 1600w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/portfolio-480.webp?v=2cb74271b74b 480w, /assets/generated/projects/portfolio-800.webp?v=2cb74271b74b 800w, /assets/generated/projects/portfolio-1200.webp?v=2cb74271b74b 1200w, /assets/generated/projects/portfolio-1600.webp?v=2cb74271b74b 1600w"
      }
    ]
  },
  discordAutomation: {
    src: "/assets/generated/projects/discord-automation-1200.jpeg?v=d51b1a53e680",
    width: 1200,
    height: 710,
    sizes: "(max-width: 900px) calc(100vw - 2rem), 720px",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/discord-automation-480.avif?v=d51b1a53e680 480w, /assets/generated/projects/discord-automation-800.avif?v=d51b1a53e680 800w, /assets/generated/projects/discord-automation-1200.avif?v=d51b1a53e680 1200w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/discord-automation-480.webp?v=d51b1a53e680 480w, /assets/generated/projects/discord-automation-800.webp?v=d51b1a53e680 800w, /assets/generated/projects/discord-automation-1200.webp?v=d51b1a53e680 1200w"
      }
    ]
  },
  mobileGameUnity: {
    src: "/assets/generated/projects/mobile-game-unity-1200.jpeg?v=177bd586150f",
    width: 1200,
    height: 675,
    sizes: "(max-width: 900px) calc(100vw - 2rem), 720px",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/mobile-game-unity-480.avif?v=177bd586150f 480w, /assets/generated/projects/mobile-game-unity-800.avif?v=177bd586150f 800w, /assets/generated/projects/mobile-game-unity-1200.avif?v=177bd586150f 1200w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/mobile-game-unity-480.webp?v=177bd586150f 480w, /assets/generated/projects/mobile-game-unity-800.webp?v=177bd586150f 800w, /assets/generated/projects/mobile-game-unity-1200.webp?v=177bd586150f 1200w"
      }
    ]
  }
} as const;

export const siteImages = {
  favicon32: "/assets/generated/brand/favicon-32.png",
  appleTouchIcon: "/assets/generated/brand/apple-touch-icon.png",
  socialImage: "/assets/generated/brand/social-1024.jpg",
  profilePortrait: "/assets/generated/brand/social-1024.jpg"
} as const;

export const skillImages = {
  aiAssistedEngineering: "/assets/generated/skills/ai-assisted-engineering-96.webp"
} as const;
