import { CaptureUpdateAction } from "@excalidraw/element";

import { t } from "../i18n";

import { register } from "./register";

export const actionShastya = register({
  name: "shastya",
  label: "labels.shastya",
  trackEvent: { category: "element", action: "shastya" },
  perform: (elements, appState) => {
    return {
      elements,
      appState: {
        ...appState,
        errorMessage: t("labels.shastya"),
      },
      captureUpdate: CaptureUpdateAction.EVENTUALLY,
    };
  },
});
