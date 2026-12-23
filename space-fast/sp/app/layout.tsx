import type { LayoutProps } from "spacepress/app";
import { BUILD } from "./build";

/**
 * Every page is the same shell: the React app in frontend/ draws the screen
 * and routes in the browser. Its build lands in public/app/.
 */
export const template = "blank";

export const metadata = {
  title: "Applity",
  description: "Learn to code with real Python, JavaScript and PHP, one hands-on step at a time.",
  themeColor: "#6366f1",
  links: [
    { rel: "stylesheet", href: `/app/app.css?v=${BUILD}` },
    { rel: "icon", type: "image/png", sizes: "32x32", href: "/app/favicon-32.png" },
    { rel: "icon", type: "image/png", sizes: "16x16", href: "/app/favicon-16.png" },
    { rel: "icon", type: "image/png", sizes: "192x192", href: "/app/favicon-192.png" },
    { rel: "apple-touch-icon", sizes: "180x180", href: "/app/apple-touch-icon.png" },
  ],
  scripts: [`/app/app.js?v=${BUILD}`],
};

export default function Shell({ children }: LayoutProps) {
  return (
    <>
      <div id="root"></div>
      {children}
    </>
  );
}
