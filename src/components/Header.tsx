"use client";

import { usePathname } from "next/navigation";
import { Fragment } from "react";

import { Fade, Line, Row, ToggleButton } from "@once-ui-system/core";

import { routes, display, about } from "@/resources";
import type { IconName } from "@/resources/icons";
import { ThemeToggle } from "./ThemeToggle";
import { useChromeVisibility } from "./useChromeVisibility";
import styles from "./Header.module.scss";

// About retains the single-page portfolio. Projects opens a dedicated gallery.
const navItems: { href: string; route: keyof typeof routes; icon: IconName; label: string }[] = [
  { href: "/", route: "/", icon: "person", label: about.label },
  { href: "/work/", route: "/work", icon: "grid", label: about.projects.title },
];

export const Header = () => {
  const pathname = (usePathname() ?? "/").replace(/\/+$/, "") || "/";
  const isSelected = (href: string) =>
    href === "/" ? pathname === "/" || pathname === "/about" : pathname === "/work" || pathname.startsWith("/work/");
  useChromeVisibility(display.hideHeaderOnScroll);

  return (
    <>
      <Fade
        className={styles.fade}
        s={{ hide: true }}
        fillWidth
        position="fixed"
        height="80"
        zIndex={9}
      />
      <Fade
        className={styles.fade}
        hide
        s={{ hide: false }}
        fillWidth
        position="fixed"
        bottom="0"
        to="top"
        height="80"
        zIndex={9}
      />
      <Row
        fitHeight
        className={styles.position}
        position="sticky"
        as="header"
        zIndex={9}
        fillWidth
        padding="8"
        horizontal="center"
        data-border="rounded"
        s={{
          position: "fixed",
        }}
      >
        <Row fillWidth horizontal="center">
          <Row
            background="page"
            border="neutral-alpha-weak"
            radius="m-4"
            shadow="l"
            padding="4"
            horizontal="center"
            zIndex={1}
          >
            <Row gap="4" vertical="center" textVariant="body-default-s" suppressHydrationWarning>
              {navItems.map(
                (item) =>
                  routes[item.route] && (
                    <Fragment key={item.href}>
                      <Row s={{ hide: true }}>
                        <ToggleButton
                          prefixIcon={item.icon}
                          href={item.href}
                          label={item.label}
                          selected={isSelected(item.href)}
                        />
                      </Row>
                      <Row hide s={{ hide: false }}>
                        <ToggleButton
                          prefixIcon={item.icon}
                          href={item.href}
                          aria-label={item.label}
                          selected={isSelected(item.href)}
                        />
                      </Row>
                    </Fragment>
                  ),
              )}
              {display.themeSwitcher && (
                <>
                  <Line background="neutral-alpha-medium" vert maxHeight="24" />
                  <ThemeToggle />
                </>
              )}
            </Row>
          </Row>
        </Row>
      </Row>
    </>
  );
};
