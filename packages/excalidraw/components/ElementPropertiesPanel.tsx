import { round } from "@excalidraw/math";
import { STATS_PANELS } from "@excalidraw/common";
import {
  elementsAreInSameGroup,
  frameAndChildrenSelectedTogether,
  getUncroppedWidthAndHeight,
  isImageElement,
} from "@excalidraw/element";

import type { NonDeletedExcalidrawElement } from "@excalidraw/element/types";

import { useMemo, memo } from "react";

import { t } from "../i18n";
import type { AppClassProperties, AppState } from "../types";
import { useExcalidrawSetAppState } from "./App";
import Angle from "./Stats/Angle";
import Collapsible from "./Stats/Collapsible";
import Dimension from "./Stats/Dimension";
import FontSize from "./Stats/FontSize";
import MultiAngle from "./Stats/MultiAngle";
import MultiDimension from "./Stats/MultiDimension";
import MultiFontSize from "./Stats/MultiFontSize";
import MultiPosition from "./Stats/MultiPosition";
import Position from "./Stats/Position";
import { StatsRow, StatsRows } from "./Stats/StatsRows";
import { getAtomicUnits } from "./Stats/utils";

import "./Stats/Stats.scss";

export type ElementPropertiesPanelProps = {
  app: AppClassProperties;
  appState: AppState;
  selectedElements: readonly NonDeletedExcalidrawElement[];
  sceneNonce: number;
};

export const ElementPropertiesPanel = memo(
  ({
    app,
    appState,
    selectedElements,
    sceneNonce: _sceneNonce,
  }: ElementPropertiesPanelProps) => {
    const scene = app.scene;
    const elementsMap = scene.getNonDeletedElementsMap();
    const setAppState = useExcalidrawSetAppState();

    const singleElement =
      selectedElements.length === 1 ? selectedElements[0] : null;

    const multipleElements =
      selectedElements.length > 1 ? selectedElements : null;

    const cropMode =
      appState.croppingElementId && isImageElement(singleElement);

    const unCroppedDimension =
      cropMode && singleElement && isImageElement(singleElement)
        ? getUncroppedWidthAndHeight(singleElement)
        : null;

    const atomicUnits = useMemo(() => {
      return getAtomicUnits(selectedElements, appState);
    }, [selectedElements, appState]);

    const frameAndChildrenTogether = useMemo(() => {
      return frameAndChildrenSelectedTogether(selectedElements);
    }, [selectedElements]);

    if (frameAndChildrenTogether || selectedElements.length === 0) {
      return null;
    }

    return (
      <div
        id="elementStats"
        style={{
          marginTop: 12,
        }}
      >
        <Collapsible
          label={<h3>{t("stats.elementProperties")}</h3>}
          open={!!(appState.stats.panels & STATS_PANELS.elementProperties)}
          openTrigger={() =>
            setAppState((state) => {
              return {
                stats: {
                  open: true,
                  panels: state.stats.panels ^ STATS_PANELS.elementProperties,
                },
              };
            })
          }
        >
          <StatsRows>
            {singleElement && (
              <>
                {cropMode && (
                  <StatsRow heading>{t("labels.unCroppedDimension")}</StatsRow>
                )}

                {appState.croppingElementId &&
                  isImageElement(singleElement) &&
                  unCroppedDimension && (
                    <StatsRow columns={2}>
                      <div>{t("stats.width")}</div>
                      <div>{round(unCroppedDimension.width, 2)}</div>
                    </StatsRow>
                  )}

                {appState.croppingElementId &&
                  isImageElement(singleElement) &&
                  unCroppedDimension && (
                    <StatsRow columns={2}>
                      <div>{t("stats.height")}</div>
                      <div>{round(unCroppedDimension.height, 2)}</div>
                    </StatsRow>
                  )}

                <StatsRow
                  heading
                  data-testid="stats-element-type"
                  style={{ margin: "0.3125rem 0" }}
                >
                  {appState.croppingElementId
                    ? t("labels.imageCropping")
                    : t(`element.${singleElement.type}`)}
                </StatsRow>

                <StatsRow>
                  <Position
                    element={singleElement}
                    property="x"
                    elementsMap={elementsMap}
                    scene={scene}
                    appState={appState}
                  />
                </StatsRow>
                <StatsRow>
                  <Position
                    element={singleElement}
                    property="y"
                    elementsMap={elementsMap}
                    scene={scene}
                    appState={appState}
                  />
                </StatsRow>
                <StatsRow>
                  <Dimension
                    property="width"
                    element={singleElement}
                    scene={scene}
                    appState={appState}
                  />
                </StatsRow>
                <StatsRow>
                  <Dimension
                    property="height"
                    element={singleElement}
                    scene={scene}
                    appState={appState}
                  />
                </StatsRow>
                <StatsRow>
                  <Angle
                    property="angle"
                    element={singleElement}
                    scene={scene}
                    appState={appState}
                  />
                </StatsRow>
                <StatsRow>
                  <FontSize
                    property="fontSize"
                    element={singleElement}
                    scene={scene}
                    appState={appState}
                  />
                </StatsRow>
              </>
            )}

            {multipleElements && (
              <>
                {elementsAreInSameGroup(multipleElements) && (
                  <StatsRow heading>{t("element.group")}</StatsRow>
                )}

                <StatsRow columns={2} style={{ margin: "0.3125rem 0" }}>
                  <div>{t("stats.shapes")}</div>
                  <div>{selectedElements.length}</div>
                </StatsRow>

                <StatsRow>
                  <MultiPosition
                    property="x"
                    elements={multipleElements}
                    elementsMap={elementsMap}
                    atomicUnits={atomicUnits}
                    scene={scene}
                    appState={appState}
                  />
                </StatsRow>
                <StatsRow>
                  <MultiPosition
                    property="y"
                    elements={multipleElements}
                    elementsMap={elementsMap}
                    atomicUnits={atomicUnits}
                    scene={scene}
                    appState={appState}
                  />
                </StatsRow>
                <StatsRow>
                  <MultiDimension
                    property="width"
                    elements={multipleElements}
                    elementsMap={elementsMap}
                    atomicUnits={atomicUnits}
                    scene={scene}
                    appState={appState}
                  />
                </StatsRow>
                <StatsRow>
                  <MultiDimension
                    property="height"
                    elements={multipleElements}
                    elementsMap={elementsMap}
                    atomicUnits={atomicUnits}
                    scene={scene}
                    appState={appState}
                  />
                </StatsRow>
                <StatsRow>
                  <MultiAngle
                    property="angle"
                    elements={multipleElements}
                    scene={scene}
                    appState={appState}
                  />
                </StatsRow>
                <StatsRow>
                  <MultiFontSize
                    property="fontSize"
                    elements={multipleElements}
                    scene={scene}
                    appState={appState}
                    elementsMap={elementsMap}
                  />
                </StatsRow>
              </>
            )}
          </StatsRows>
        </Collapsible>
      </div>
    );
  },
  (prev, next) => {
    return (
      prev.sceneNonce === next.sceneNonce &&
      prev.selectedElements === next.selectedElements &&
      prev.appState.stats.panels === next.appState.stats.panels &&
      prev.appState.croppingElementId === next.appState.croppingElementId
    );
  },
);

ElementPropertiesPanel.displayName = "ElementPropertiesPanel";
