import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import PartnerTiers from "@/pages/PartnerTiers";
import PartnerPerformance from "@/pages/PartnerPerformance";

describe("partner demonstration views", () => {
  it.each([
    [PartnerTiers, "Tier Upgrade Criteria"],
    [PartnerPerformance, "Partner Health Scores"],
  ] as const)("identifies the prototype before its figures", (Page, heading) => {
    render(<MemoryRouter><Page /></MemoryRouter>);
    const notice = screen.getByText("Demonstration data");
    expect(notice.parentElement).toHaveTextContent("Sample figures only. This view does not show live partner data.");
    expect(notice.compareDocumentPosition(screen.getByText(heading)) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
