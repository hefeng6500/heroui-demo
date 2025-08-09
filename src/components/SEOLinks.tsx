"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { i18n } from "@/i18n-config";

export default function SEOLinks() {
  const pathname = usePathname();

  useEffect(() => {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    // 获取当前页面的基础路径（不包含语言前缀）
    let basePath = pathname;
    let currentLocale = "";

    // 检查当前路径是否包含语言前缀
    for (const locale of i18n.locales) {
      if (pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`) {
        currentLocale = locale;
        basePath =
          pathname === `/${locale}`
            ? "/"
            : pathname.substring(`/${locale}`.length);
        break;
      }
    }

    // 如果没有语言前缀，说明是无前缀页面，需要添加 SEO 标签
    const needsSEOTags = !currentLocale;

    // 清理现有的 SEO 标签
    const existingCanonical = document.querySelector('link[rel="canonical"]');
    const existingAlternates = document.querySelectorAll(
      'link[rel="alternate"]'
    );

    if (existingCanonical) {
      existingCanonical.remove();
    }
    existingAlternates.forEach(link => link.remove());

    if (needsSEOTags) {
      // 构建 canonical URL（指向默认语言版本）
      const canonicalPath =
        basePath === "/"
          ? `/${i18n.defaultLocale}`
          : `/${i18n.defaultLocale}${basePath}`;
      const canonicalUrl = `${baseUrl}${canonicalPath}`;

      // 添加 canonical 标签
      const canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      canonicalLink.href = canonicalUrl;
      document.head.appendChild(canonicalLink);

      // 添加 alternate 标签（为每种语言）
      i18n.locales.forEach(locale => {
        const alternatePath =
          basePath === "/" ? `/${locale}` : `/${locale}${basePath}`;
        const alternateUrl = `${baseUrl}${alternatePath}`;

        const alternateLink = document.createElement("link");
        alternateLink.rel = "alternate";
        alternateLink.hreflang = locale;
        alternateLink.href = alternateUrl;
        document.head.appendChild(alternateLink);
      });

      // 添加 x-default alternate 标签（指向默认语言）
      const xDefaultLink = document.createElement("link");
      xDefaultLink.rel = "alternate";
      xDefaultLink.hreflang = "x-default";
      xDefaultLink.href = canonicalUrl;
      document.head.appendChild(xDefaultLink);
    } else {
      // 对于有语言前缀的页面，也添加 alternate 标签
      i18n.locales.forEach(locale => {
        const alternatePath =
          basePath === "/" ? `/${locale}` : `/${locale}${basePath}`;
        const alternateUrl = `${baseUrl}${alternatePath}`;

        const alternateLink = document.createElement("link");
        alternateLink.rel = "alternate";
        alternateLink.hreflang = locale;
        alternateLink.href = alternateUrl;
        document.head.appendChild(alternateLink);
      });

      // 添加 x-default alternate 标签
      const defaultPath =
        basePath === "/"
          ? `/${i18n.defaultLocale}`
          : `/${i18n.defaultLocale}${basePath}`;
      const defaultUrl = `${baseUrl}${defaultPath}`;

      const xDefaultLink = document.createElement("link");
      xDefaultLink.rel = "alternate";
      xDefaultLink.hreflang = "x-default";
      xDefaultLink.href = defaultUrl;
      document.head.appendChild(xDefaultLink);
    }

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
