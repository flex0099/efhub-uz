import { useCallback, useEffect, useState } from "react";
import WebApp from "@twa-dev/sdk";

export function useTelegram() {
  const [isTelegram, setIsTelegram] = useState(false);

  useEffect(() => {
    const telegramAvailable = Boolean(WebApp.initData);
    setIsTelegram(telegramAvailable);
    if (!telegramAvailable) return;

    WebApp.ready();
    WebApp.expand();
    const syncTheme = () => {
      document.documentElement.style.setProperty("--tg-bg", WebApp.themeParams.bg_color ?? "#0a0a0f");
      document.documentElement.style.setProperty("--tg-text", WebApp.themeParams.text_color ?? "#f5f5f7");
    };
    syncTheme();
    WebApp.onEvent("themeChanged", syncTheme);

    return () => {
      WebApp.offEvent("themeChanged", syncTheme);
    };
  }, []);

  const haptic = useCallback(() => {
    if (isTelegram) WebApp.HapticFeedback.impactOccurred("light");
  }, [isTelegram]);

  const sendData = useCallback((data: unknown) => {
    if (isTelegram) {
      WebApp.sendData(JSON.stringify(data));
      return true;
    }
    return false;
  }, [isTelegram]);

  const configureBackButton = useCallback((onBack?: () => void): (() => void) => {
    if (!isTelegram) return () => undefined;
    if (!onBack) {
      WebApp.BackButton.hide();
      return () => undefined;
    }
    WebApp.BackButton.show();
    WebApp.BackButton.onClick(onBack);
    return () => {
      WebApp.BackButton.offClick(onBack);
      WebApp.BackButton.hide();
    };
  }, [isTelegram]);

  const configureMainButton = useCallback((text?: string, onClick?: () => void): (() => void) => {
    if (!isTelegram) return () => undefined;
    if (!text || !onClick) {
      WebApp.MainButton.hide();
      return () => undefined;
    }
    WebApp.MainButton.setText(text);
    WebApp.MainButton.show();
    WebApp.MainButton.onClick(onClick);
    return () => {
      WebApp.MainButton.offClick(onClick);
      WebApp.MainButton.hide();
    };
  }, [isTelegram]);

  return { isTelegram, haptic, sendData, configureBackButton, configureMainButton };
}
