import clsx from "clsx";
import React from "react";

import { CLASSES } from "@excalidraw/common";

import type {
  NonDeletedElementsMap,
  NonDeletedSceneElementsMap,
} from "@excalidraw/element/types";

import type { ActionManager } from "../actions/manager";
import type { AppClassProperties, AppState, UIAppState } from "../types";

import { CompactShapeActions, SelectedShapeActions } from "./Actions";
import { useStylesPanelMode } from "./App";
import { Island } from "./Island";
import { Section } from "./Section";

export type ElementPropertiesPanelProps = {
  appState: UIAppState;
  elementsMap: NonDeletedElementsMap | NonDeletedSceneElementsMap;
  renderAction: ActionManager["renderAction"];
  app: AppClassProperties;
  setAppState: React.Component<any, AppState>["setState"];
};

export const ElementPropertiesPanel: React.FC<ElementPropertiesPanelProps> = ({
  appState,
  elementsMap,
  renderAction,
  app,
  setAppState,
}) => {
  const stylesPanelMode = useStylesPanelMode();
  const isCompactStylesPanel = stylesPanelMode === "compact";

  const islandStyle: React.CSSProperties = {
    // Keep the panel from overflowing past hamburger + footer
    maxHeight: `${appState.height - 166}px`,
  };

  return (
    <Section
      heading="selectedShapeActions"
      className={clsx("selected-shape-actions zen-mode-transition", {
        "transition-left": appState.zenModeEnabled,
      })}
    >
      {isCompactStylesPanel ? (
        <Island
          className={clsx("compact-shape-actions-island")}
          padding={0}
          style={islandStyle}
        >
          <CompactShapeActions
            appState={appState}
            elementsMap={elementsMap}
            renderAction={renderAction}
            app={app}
            setAppState={setAppState}
          />
        </Island>
      ) : (
        <Island
          className={CLASSES.SHAPE_ACTIONS_MENU}
          padding={2}
          style={islandStyle}
        >
          <SelectedShapeActions
            appState={appState}
            elementsMap={elementsMap}
            renderAction={renderAction}
            app={app}
          />
        </Island>
      )}
    </Section>
  );
};
