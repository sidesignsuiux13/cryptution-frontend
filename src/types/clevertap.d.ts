interface CleverTapPrivacyOptions {
  optOut?: boolean;
  useIP?: boolean;
}

interface CleverTapAccountConfig {
  id: string;
  region?: string;
}

interface CleverTapProfile {
  Site?: Record<string, string | number | boolean>;
  [key: string]: Record<string, string | number | boolean> | undefined;
}

interface CleverTapSDK {
  event: unknown[][];
  profile: unknown[][];
  account: {
    push: (...args: unknown[]) => number;
    length: number;
  };
  onUserLogin: CleverTapProfile[];
  notifications: unknown[][];
  privacy: CleverTapPrivacyOptions[];
  region?: string;
  spa?: boolean;
  setLogLevel?: (level: number) => void;
  getCleverTapID?: () => string | null;
  pageChanged?: () => void;
}

declare global {
  interface Window {
    clevertap?: CleverTapSDK;
    __resetCtEvents?: () => void;
    __fireAllCtEvents?: () => Promise<void>;
  }
}

export {};
