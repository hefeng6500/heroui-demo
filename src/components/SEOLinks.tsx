"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function SEOLinks() {
  const pathname = usePathname();

  useEffect(() => {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    
    // 清理现有的 SEO 标签
    const existingCanonical = document.querySelector('link[rel="canonical"]');
    const existingAlternates = document.querySelectorAll(
      'link[rel="alternate"]'
    );

    if (existingCanonical) {
      existingCanonical.remove();
    }
    existingAlternates.forEach(link => link.remove());

    // 添加 canonical 标签
    const canonicalUrl = `${baseUrl}${pathname}`;
    const canonicalLink = document.createElement("link");
    canonicalLink.rel = "canonical";
    canonicalLink.href = canonicalUrl;
    document.head.appendChild(canonicalLink);

    // 清理函数
    return () => {
      const canonicalToRemove = document.querySelector('link[rel="canonical"]');
      const alternatesToRemove = document.querySelectorAll(
        'link[rel="alternate"]'
      );

      if (canonicalToRemove) {
        canonicalToRemove.remove();
      }
      alternatesToRemove.forEach(link => link.remove());
    };
  }, [pathname]);

  return null;
}
