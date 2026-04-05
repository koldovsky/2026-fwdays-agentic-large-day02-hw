import { render, screen } from "@testing-library/react";

import { StatsRow } from "./StatsLayout";

describe("StatsLayout", () => {
  it("renders StatsRow with two columns and two child spans", () => {
    render(
      <StatsRow columns={2}>
        <span>One</span>
        <span>Two</span>
      </StatsRow>,
    );

    expect(screen.getByText("One")).toBeInTheDocument();
    expect(screen.getByText("Two")).toBeInTheDocument();
  });
});
