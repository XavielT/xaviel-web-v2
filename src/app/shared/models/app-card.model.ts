export interface AppCard {
  icon: string;
  name: string;
  description: string;
  badges: string[];
  /** Live web app. Empty string renders the button as "coming soon". */
  url: string;
  /** Android APK. Empty string renders the button as "coming soon". */
  apkUrl: string;
  /** Optional direct download of the .apk asset, shown as a small text link. */
  apkDirectUrl?: string;
  /** Desktop-only apps: hides the web/APK buttons and shows the Windows ones. */
  desktopOnly?: boolean;
  /** Releases page of the Windows installer. */
  windowsUrl?: string;
  /** Direct download of the installer asset (stable file name on every release). */
  windowsDirectUrl?: string;
  /** Dedicated marketing/info site for the app, shown as a small text link. */
  siteUrl?: string;
  /** Shown under the buttons for iPhone users. */
  iosHint?: string;
}
