import type { ElementsMap, ExcalidrawElement } from "@excalidraw/element/types";

import type { Scene } from "@excalidraw/element";

import type { AppState } from "../../types";
import Position from "./Position";
import { StatsRow } from "./StatsLayout";

export type ElementCoordinatesProps = {
  element: ExcalidrawElement;
  elementsMap: ElementsMap;
  scene: Scene;
  appState: AppState;
};

export const ElementCoordinates = ({
  element,
  elementsMap,
  scene,
  appState,
}: ElementCoordinatesProps) => {
  return (
    <StatsRow columns={2}>
      <Position
        element={element}
        property="x"
        elementsMap={elementsMap}
        scene={scene}
        appState={appState}
      />
      <Position
        element={element}
        property="y"
        elementsMap={elementsMap}
        scene={scene}
        appState={appState}
      />
    </StatsRow>
  );
};

ElementCoordinates.displayName = "ElementCoordinates";
