export type ResponsiveImageSource = {
  type: string;
  srcSet: string;
};

export type ResponsiveImage = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  sizes: string;
  sources: readonly ResponsiveImageSource[];
};

export const projectPreviewImages = {
  chatContext: {
    src: "/assets/generated/projects/chat-context-1600.jpeg?v=a6935f3d4258",
    srcSet: "/assets/generated/projects/chat-context-384.jpeg?v=a6935f3d4258 384w, /assets/generated/projects/chat-context-480.jpeg?v=a6935f3d4258 480w, /assets/generated/projects/chat-context-640.jpeg?v=a6935f3d4258 640w, /assets/generated/projects/chat-context-800.jpeg?v=a6935f3d4258 800w, /assets/generated/projects/chat-context-1080.jpeg?v=a6935f3d4258 1080w, /assets/generated/projects/chat-context-1200.jpeg?v=a6935f3d4258 1200w, /assets/generated/projects/chat-context-1280.jpeg?v=a6935f3d4258 1280w, /assets/generated/projects/chat-context-1600.jpeg?v=a6935f3d4258 1600w",
    width: 1600,
    height: 833,
    sizes: "(max-width: 400px) calc(100vw - 2rem), (max-width: 768px) 92vw, (max-width: 900px) 90vw, (max-width: 1180px) 43vw, min(44vw, 704px)",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/chat-context-384.avif?v=a6935f3d4258 384w, /assets/generated/projects/chat-context-480.avif?v=a6935f3d4258 480w, /assets/generated/projects/chat-context-640.avif?v=a6935f3d4258 640w, /assets/generated/projects/chat-context-800.avif?v=a6935f3d4258 800w, /assets/generated/projects/chat-context-1080.avif?v=a6935f3d4258 1080w, /assets/generated/projects/chat-context-1200.avif?v=a6935f3d4258 1200w, /assets/generated/projects/chat-context-1280.avif?v=a6935f3d4258 1280w, /assets/generated/projects/chat-context-1600.avif?v=a6935f3d4258 1600w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/chat-context-384.webp?v=a6935f3d4258 384w, /assets/generated/projects/chat-context-480.webp?v=a6935f3d4258 480w, /assets/generated/projects/chat-context-640.webp?v=a6935f3d4258 640w, /assets/generated/projects/chat-context-800.webp?v=a6935f3d4258 800w, /assets/generated/projects/chat-context-1080.webp?v=a6935f3d4258 1080w, /assets/generated/projects/chat-context-1200.webp?v=a6935f3d4258 1200w, /assets/generated/projects/chat-context-1280.webp?v=a6935f3d4258 1280w, /assets/generated/projects/chat-context-1600.webp?v=a6935f3d4258 1600w"
      }
    ]
  },
  deadlockPatchNotes: {
    src: "/assets/generated/projects/deadlock-patch-notes-1600.jpeg?v=37da7f1ef1d0",
    srcSet: "/assets/generated/projects/deadlock-patch-notes-384.jpeg?v=37da7f1ef1d0 384w, /assets/generated/projects/deadlock-patch-notes-480.jpeg?v=37da7f1ef1d0 480w, /assets/generated/projects/deadlock-patch-notes-640.jpeg?v=37da7f1ef1d0 640w, /assets/generated/projects/deadlock-patch-notes-800.jpeg?v=37da7f1ef1d0 800w, /assets/generated/projects/deadlock-patch-notes-1080.jpeg?v=37da7f1ef1d0 1080w, /assets/generated/projects/deadlock-patch-notes-1200.jpeg?v=37da7f1ef1d0 1200w, /assets/generated/projects/deadlock-patch-notes-1280.jpeg?v=37da7f1ef1d0 1280w, /assets/generated/projects/deadlock-patch-notes-1600.jpeg?v=37da7f1ef1d0 1600w",
    width: 1600,
    height: 840,
    sizes: "(max-width: 400px) calc(100vw - 2rem), (max-width: 768px) 92vw, (max-width: 900px) 90vw, (max-width: 1180px) 43vw, min(44vw, 704px)",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/deadlock-patch-notes-384.avif?v=37da7f1ef1d0 384w, /assets/generated/projects/deadlock-patch-notes-480.avif?v=37da7f1ef1d0 480w, /assets/generated/projects/deadlock-patch-notes-640.avif?v=37da7f1ef1d0 640w, /assets/generated/projects/deadlock-patch-notes-800.avif?v=37da7f1ef1d0 800w, /assets/generated/projects/deadlock-patch-notes-1080.avif?v=37da7f1ef1d0 1080w, /assets/generated/projects/deadlock-patch-notes-1200.avif?v=37da7f1ef1d0 1200w, /assets/generated/projects/deadlock-patch-notes-1280.avif?v=37da7f1ef1d0 1280w, /assets/generated/projects/deadlock-patch-notes-1600.avif?v=37da7f1ef1d0 1600w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/deadlock-patch-notes-384.webp?v=37da7f1ef1d0 384w, /assets/generated/projects/deadlock-patch-notes-480.webp?v=37da7f1ef1d0 480w, /assets/generated/projects/deadlock-patch-notes-640.webp?v=37da7f1ef1d0 640w, /assets/generated/projects/deadlock-patch-notes-800.webp?v=37da7f1ef1d0 800w, /assets/generated/projects/deadlock-patch-notes-1080.webp?v=37da7f1ef1d0 1080w, /assets/generated/projects/deadlock-patch-notes-1200.webp?v=37da7f1ef1d0 1200w, /assets/generated/projects/deadlock-patch-notes-1280.webp?v=37da7f1ef1d0 1280w, /assets/generated/projects/deadlock-patch-notes-1600.webp?v=37da7f1ef1d0 1600w"
      }
    ]
  },
  levneDeskovky: {
    src: "/assets/generated/projects/levne-deskovky-1600.jpeg?v=0134bd715a64",
    srcSet: "/assets/generated/projects/levne-deskovky-384.jpeg?v=0134bd715a64 384w, /assets/generated/projects/levne-deskovky-480.jpeg?v=0134bd715a64 480w, /assets/generated/projects/levne-deskovky-640.jpeg?v=0134bd715a64 640w, /assets/generated/projects/levne-deskovky-800.jpeg?v=0134bd715a64 800w, /assets/generated/projects/levne-deskovky-1080.jpeg?v=0134bd715a64 1080w, /assets/generated/projects/levne-deskovky-1200.jpeg?v=0134bd715a64 1200w, /assets/generated/projects/levne-deskovky-1280.jpeg?v=0134bd715a64 1280w, /assets/generated/projects/levne-deskovky-1600.jpeg?v=0134bd715a64 1600w",
    width: 1600,
    height: 881,
    sizes: "(max-width: 400px) calc(100vw - 2rem), (max-width: 768px) 92vw, (max-width: 900px) 90vw, (max-width: 1180px) 43vw, min(44vw, 704px)",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/levne-deskovky-384.avif?v=0134bd715a64 384w, /assets/generated/projects/levne-deskovky-480.avif?v=0134bd715a64 480w, /assets/generated/projects/levne-deskovky-640.avif?v=0134bd715a64 640w, /assets/generated/projects/levne-deskovky-800.avif?v=0134bd715a64 800w, /assets/generated/projects/levne-deskovky-1080.avif?v=0134bd715a64 1080w, /assets/generated/projects/levne-deskovky-1200.avif?v=0134bd715a64 1200w, /assets/generated/projects/levne-deskovky-1280.avif?v=0134bd715a64 1280w, /assets/generated/projects/levne-deskovky-1600.avif?v=0134bd715a64 1600w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/levne-deskovky-384.webp?v=0134bd715a64 384w, /assets/generated/projects/levne-deskovky-480.webp?v=0134bd715a64 480w, /assets/generated/projects/levne-deskovky-640.webp?v=0134bd715a64 640w, /assets/generated/projects/levne-deskovky-800.webp?v=0134bd715a64 800w, /assets/generated/projects/levne-deskovky-1080.webp?v=0134bd715a64 1080w, /assets/generated/projects/levne-deskovky-1200.webp?v=0134bd715a64 1200w, /assets/generated/projects/levne-deskovky-1280.webp?v=0134bd715a64 1280w, /assets/generated/projects/levne-deskovky-1600.webp?v=0134bd715a64 1600w"
      }
    ]
  },
  naProdej: {
    src: "/assets/generated/projects/naprodej-1280.jpeg?v=ca3a43109d3b",
    srcSet: "/assets/generated/projects/naprodej-384.jpeg?v=ca3a43109d3b 384w, /assets/generated/projects/naprodej-480.jpeg?v=ca3a43109d3b 480w, /assets/generated/projects/naprodej-640.jpeg?v=ca3a43109d3b 640w, /assets/generated/projects/naprodej-800.jpeg?v=ca3a43109d3b 800w, /assets/generated/projects/naprodej-1080.jpeg?v=ca3a43109d3b 1080w, /assets/generated/projects/naprodej-1200.jpeg?v=ca3a43109d3b 1200w, /assets/generated/projects/naprodej-1280.jpeg?v=ca3a43109d3b 1280w",
    width: 1280,
    height: 800,
    sizes: "(max-width: 400px) calc(100vw - 2rem), (max-width: 768px) 92vw, (max-width: 900px) 90vw, (max-width: 1180px) 43vw, min(44vw, 704px)",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/naprodej-384.avif?v=ca3a43109d3b 384w, /assets/generated/projects/naprodej-480.avif?v=ca3a43109d3b 480w, /assets/generated/projects/naprodej-640.avif?v=ca3a43109d3b 640w, /assets/generated/projects/naprodej-800.avif?v=ca3a43109d3b 800w, /assets/generated/projects/naprodej-1080.avif?v=ca3a43109d3b 1080w, /assets/generated/projects/naprodej-1200.avif?v=ca3a43109d3b 1200w, /assets/generated/projects/naprodej-1280.avif?v=ca3a43109d3b 1280w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/naprodej-384.webp?v=ca3a43109d3b 384w, /assets/generated/projects/naprodej-480.webp?v=ca3a43109d3b 480w, /assets/generated/projects/naprodej-640.webp?v=ca3a43109d3b 640w, /assets/generated/projects/naprodej-800.webp?v=ca3a43109d3b 800w, /assets/generated/projects/naprodej-1080.webp?v=ca3a43109d3b 1080w, /assets/generated/projects/naprodej-1200.webp?v=ca3a43109d3b 1200w, /assets/generated/projects/naprodej-1280.webp?v=ca3a43109d3b 1280w"
      }
    ]
  },
  dobryFarmar: {
    src: "/assets/generated/projects/dobry-farmar-800.jpeg?v=9da708328506",
    srcSet: "/assets/generated/projects/dobry-farmar-384.jpeg?v=9da708328506 384w, /assets/generated/projects/dobry-farmar-480.jpeg?v=9da708328506 480w, /assets/generated/projects/dobry-farmar-640.jpeg?v=9da708328506 640w, /assets/generated/projects/dobry-farmar-800.jpeg?v=9da708328506 800w",
    width: 800,
    height: 600,
    sizes: "(max-width: 400px) calc(100vw - 2rem), (max-width: 768px) 92vw, (max-width: 900px) 90vw, (max-width: 1180px) 43vw, min(44vw, 704px)",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/dobry-farmar-384.avif?v=9da708328506 384w, /assets/generated/projects/dobry-farmar-480.avif?v=9da708328506 480w, /assets/generated/projects/dobry-farmar-640.avif?v=9da708328506 640w, /assets/generated/projects/dobry-farmar-800.avif?v=9da708328506 800w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/dobry-farmar-384.webp?v=9da708328506 384w, /assets/generated/projects/dobry-farmar-480.webp?v=9da708328506 480w, /assets/generated/projects/dobry-farmar-640.webp?v=9da708328506 640w, /assets/generated/projects/dobry-farmar-800.webp?v=9da708328506 800w"
      }
    ]
  },
  kucharVAkci: {
    src: "/assets/generated/projects/kuchar-v-akci-1280.jpeg?v=7003a7b7ca48",
    srcSet: "/assets/generated/projects/kuchar-v-akci-384.jpeg?v=7003a7b7ca48 384w, /assets/generated/projects/kuchar-v-akci-480.jpeg?v=7003a7b7ca48 480w, /assets/generated/projects/kuchar-v-akci-640.jpeg?v=7003a7b7ca48 640w, /assets/generated/projects/kuchar-v-akci-800.jpeg?v=7003a7b7ca48 800w, /assets/generated/projects/kuchar-v-akci-1080.jpeg?v=7003a7b7ca48 1080w, /assets/generated/projects/kuchar-v-akci-1200.jpeg?v=7003a7b7ca48 1200w, /assets/generated/projects/kuchar-v-akci-1280.jpeg?v=7003a7b7ca48 1280w",
    width: 1280,
    height: 982,
    sizes: "(max-width: 400px) calc(100vw - 2rem), (max-width: 768px) 92vw, (max-width: 900px) 90vw, (max-width: 1180px) 43vw, min(44vw, 704px)",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/kuchar-v-akci-384.avif?v=7003a7b7ca48 384w, /assets/generated/projects/kuchar-v-akci-480.avif?v=7003a7b7ca48 480w, /assets/generated/projects/kuchar-v-akci-640.avif?v=7003a7b7ca48 640w, /assets/generated/projects/kuchar-v-akci-800.avif?v=7003a7b7ca48 800w, /assets/generated/projects/kuchar-v-akci-1080.avif?v=7003a7b7ca48 1080w, /assets/generated/projects/kuchar-v-akci-1200.avif?v=7003a7b7ca48 1200w, /assets/generated/projects/kuchar-v-akci-1280.avif?v=7003a7b7ca48 1280w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/kuchar-v-akci-384.webp?v=7003a7b7ca48 384w, /assets/generated/projects/kuchar-v-akci-480.webp?v=7003a7b7ca48 480w, /assets/generated/projects/kuchar-v-akci-640.webp?v=7003a7b7ca48 640w, /assets/generated/projects/kuchar-v-akci-800.webp?v=7003a7b7ca48 800w, /assets/generated/projects/kuchar-v-akci-1080.webp?v=7003a7b7ca48 1080w, /assets/generated/projects/kuchar-v-akci-1200.webp?v=7003a7b7ca48 1200w, /assets/generated/projects/kuchar-v-akci-1280.webp?v=7003a7b7ca48 1280w"
      }
    ]
  },
  portfolio: {
    src: "/assets/generated/projects/portfolio-1600.jpeg?v=6509d7567224",
    srcSet: "/assets/generated/projects/portfolio-384.jpeg?v=6509d7567224 384w, /assets/generated/projects/portfolio-480.jpeg?v=6509d7567224 480w, /assets/generated/projects/portfolio-640.jpeg?v=6509d7567224 640w, /assets/generated/projects/portfolio-800.jpeg?v=6509d7567224 800w, /assets/generated/projects/portfolio-1080.jpeg?v=6509d7567224 1080w, /assets/generated/projects/portfolio-1200.jpeg?v=6509d7567224 1200w, /assets/generated/projects/portfolio-1280.jpeg?v=6509d7567224 1280w, /assets/generated/projects/portfolio-1600.jpeg?v=6509d7567224 1600w",
    width: 1600,
    height: 923,
    sizes: "(max-width: 400px) calc(100vw - 2rem), (max-width: 768px) 92vw, (max-width: 900px) 90vw, (max-width: 1180px) 43vw, min(44vw, 704px)",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/portfolio-384.avif?v=6509d7567224 384w, /assets/generated/projects/portfolio-480.avif?v=6509d7567224 480w, /assets/generated/projects/portfolio-640.avif?v=6509d7567224 640w, /assets/generated/projects/portfolio-800.avif?v=6509d7567224 800w, /assets/generated/projects/portfolio-1080.avif?v=6509d7567224 1080w, /assets/generated/projects/portfolio-1200.avif?v=6509d7567224 1200w, /assets/generated/projects/portfolio-1280.avif?v=6509d7567224 1280w, /assets/generated/projects/portfolio-1600.avif?v=6509d7567224 1600w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/portfolio-384.webp?v=6509d7567224 384w, /assets/generated/projects/portfolio-480.webp?v=6509d7567224 480w, /assets/generated/projects/portfolio-640.webp?v=6509d7567224 640w, /assets/generated/projects/portfolio-800.webp?v=6509d7567224 800w, /assets/generated/projects/portfolio-1080.webp?v=6509d7567224 1080w, /assets/generated/projects/portfolio-1200.webp?v=6509d7567224 1200w, /assets/generated/projects/portfolio-1280.webp?v=6509d7567224 1280w, /assets/generated/projects/portfolio-1600.webp?v=6509d7567224 1600w"
      }
    ]
  },
  discordAutomation: {
    src: "/assets/generated/projects/discord-automation-1280.jpeg?v=7d335e5d944e",
    srcSet: "/assets/generated/projects/discord-automation-384.jpeg?v=7d335e5d944e 384w, /assets/generated/projects/discord-automation-480.jpeg?v=7d335e5d944e 480w, /assets/generated/projects/discord-automation-640.jpeg?v=7d335e5d944e 640w, /assets/generated/projects/discord-automation-800.jpeg?v=7d335e5d944e 800w, /assets/generated/projects/discord-automation-1080.jpeg?v=7d335e5d944e 1080w, /assets/generated/projects/discord-automation-1200.jpeg?v=7d335e5d944e 1200w, /assets/generated/projects/discord-automation-1280.jpeg?v=7d335e5d944e 1280w",
    width: 1280,
    height: 757,
    sizes: "(max-width: 400px) calc(100vw - 2rem), (max-width: 768px) 92vw, (max-width: 900px) 90vw, (max-width: 1180px) 43vw, min(44vw, 704px)",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/discord-automation-384.avif?v=7d335e5d944e 384w, /assets/generated/projects/discord-automation-480.avif?v=7d335e5d944e 480w, /assets/generated/projects/discord-automation-640.avif?v=7d335e5d944e 640w, /assets/generated/projects/discord-automation-800.avif?v=7d335e5d944e 800w, /assets/generated/projects/discord-automation-1080.avif?v=7d335e5d944e 1080w, /assets/generated/projects/discord-automation-1200.avif?v=7d335e5d944e 1200w, /assets/generated/projects/discord-automation-1280.avif?v=7d335e5d944e 1280w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/discord-automation-384.webp?v=7d335e5d944e 384w, /assets/generated/projects/discord-automation-480.webp?v=7d335e5d944e 480w, /assets/generated/projects/discord-automation-640.webp?v=7d335e5d944e 640w, /assets/generated/projects/discord-automation-800.webp?v=7d335e5d944e 800w, /assets/generated/projects/discord-automation-1080.webp?v=7d335e5d944e 1080w, /assets/generated/projects/discord-automation-1200.webp?v=7d335e5d944e 1200w, /assets/generated/projects/discord-automation-1280.webp?v=7d335e5d944e 1280w"
      }
    ]
  },
  mobileGameUnity: {
    src: "/assets/generated/projects/mobile-game-unity-1280.jpeg?v=5d6bb706569b",
    srcSet: "/assets/generated/projects/mobile-game-unity-384.jpeg?v=5d6bb706569b 384w, /assets/generated/projects/mobile-game-unity-480.jpeg?v=5d6bb706569b 480w, /assets/generated/projects/mobile-game-unity-640.jpeg?v=5d6bb706569b 640w, /assets/generated/projects/mobile-game-unity-800.jpeg?v=5d6bb706569b 800w, /assets/generated/projects/mobile-game-unity-1080.jpeg?v=5d6bb706569b 1080w, /assets/generated/projects/mobile-game-unity-1200.jpeg?v=5d6bb706569b 1200w, /assets/generated/projects/mobile-game-unity-1280.jpeg?v=5d6bb706569b 1280w",
    width: 1280,
    height: 720,
    sizes: "(max-width: 400px) calc(100vw - 2rem), (max-width: 768px) 92vw, (max-width: 900px) 90vw, (max-width: 1180px) 43vw, min(44vw, 704px)",
    sources: [
      {
        type: "image/avif",
        srcSet: "/assets/generated/projects/mobile-game-unity-384.avif?v=5d6bb706569b 384w, /assets/generated/projects/mobile-game-unity-480.avif?v=5d6bb706569b 480w, /assets/generated/projects/mobile-game-unity-640.avif?v=5d6bb706569b 640w, /assets/generated/projects/mobile-game-unity-800.avif?v=5d6bb706569b 800w, /assets/generated/projects/mobile-game-unity-1080.avif?v=5d6bb706569b 1080w, /assets/generated/projects/mobile-game-unity-1200.avif?v=5d6bb706569b 1200w, /assets/generated/projects/mobile-game-unity-1280.avif?v=5d6bb706569b 1280w"
      },
      {
        type: "image/webp",
        srcSet: "/assets/generated/projects/mobile-game-unity-384.webp?v=5d6bb706569b 384w, /assets/generated/projects/mobile-game-unity-480.webp?v=5d6bb706569b 480w, /assets/generated/projects/mobile-game-unity-640.webp?v=5d6bb706569b 640w, /assets/generated/projects/mobile-game-unity-800.webp?v=5d6bb706569b 800w, /assets/generated/projects/mobile-game-unity-1080.webp?v=5d6bb706569b 1080w, /assets/generated/projects/mobile-game-unity-1200.webp?v=5d6bb706569b 1200w, /assets/generated/projects/mobile-game-unity-1280.webp?v=5d6bb706569b 1280w"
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
  linux: "/assets/generated/skills/linux-120.webp",
  aiAssistedEngineering: "/assets/generated/skills/ai-assisted-engineering-96.webp"
} as const;
