import { ReactNode, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { HeroThemeProvider } from "./HeroThemeContext";

const SITE_URL = "https://glasshousemenu.com";

interface Props {
  children: ReactNode;
  title?: string;
  description?: string;
}

const Layout = ({ children, title, description }: Props) => {
  const location = useLocation();
  const firstLoad = useRef(true);
  useEffect(() => {
    window.scrollTo(0, 0);
    // index.html already tracks the initial PageView; only track subsequent navigations
    if (firstLoad.current) {
      firstLoad.current = false;
    } else {
      window.fbq?.("track", "PageView");
    }
    const setMeta = (attr: "name" | "property", key: string, content: string) => {
      let m = document.querySelector(`meta[${attr}="${key}"]`);
      if (!m) {
        m = document.createElement("meta");
        m.setAttribute(attr, key);
        document.head.appendChild(m);
      }
      m.setAttribute("content", content);
    };
    const url = `${SITE_URL}${location.pathname === "/" ? "/" : location.pathname}`;
    if (title) {
      document.title = title;
      setMeta("property", "og:title", title);
      setMeta("name", "twitter:title", title);
    }
    if (description) {
      setMeta("name", "description", description);
      setMeta("property", "og:description", description);
      setMeta("name", "twitter:description", description);
    }
    setMeta("property", "og:url", url);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);
  }, [location.pathname, title, description]);

  return (
    <HeroThemeProvider>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </HeroThemeProvider>
  );
};

export default Layout;
