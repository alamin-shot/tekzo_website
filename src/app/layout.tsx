import "./globals.css";
import type { Viewport } from "next";
import Script from "next/script";
import type { LayoutProps } from "@/types/props/layout";
import { CounterProvider } from "@/context/CounterContext";
import { CompareProvider } from "@/context/CompareContext";
import WelcomePopup from "@/Components/WelcomePopup";
import SplitStart from "@/Components/ReuseableComponent/SplitStart";
import RouterStaleRecovery from "@/Components/ReuseableComponent/CustomUIComponent/RouterStaleRecovery";
import { switzer, bornomala, bornomalaTaka } from "@/lib/fonts";

// The site picks its own colours (the dashboard has its own dark theme), so
// browsers must not repaint it when the phone or computer is in dark mode.
export const viewport: Viewport = { colorScheme: "only light" };

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en" className={`${switzer.variable} ${bornomalaTaka.variable} ${bornomala.variable}`}>
      <body
        className={`${switzer.className} font-sans antialiased`}
        suppressHydrationWarning={true}
      >
        <CounterProvider>
          <CompareProvider>
            <SplitStart><WelcomePopup /></SplitStart>
            <RouterStaleRecovery />
            {children}
          </CompareProvider>
        </CounterProvider>
        {/* Patch native form.submit() to use requestSubmit() instead.
            GTM's built-in "Form Submission" auto-event trigger calls
            form.submit() after tracking, which bypasses the submit
            event entirely. React 19's <form action={fn}> (Server
            Actions) relies on that event, so it throws "A React form
            was unexpectedly submitted" when GTM calls submit() directly.
            requestSubmit() fires a real, cancelable submit event so
            React's action handling keeps working correctly.
            beforeInteractive scripts must live in the root layout. */}
        <Script
          id="patch-form-submit"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            (function () {
              if (typeof HTMLFormElement === 'undefined') return;
              var nativeSubmit = HTMLFormElement.prototype.submit;
              HTMLFormElement.prototype.submit = function () {
                if (this.requestSubmit) {
                  this.requestSubmit();
                } else {
                  nativeSubmit.call(this);
                }
              };
            })();
          `,
          }}
        />
      </body>
    </html>
  );
}
