import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CampusMeetupMap } from "@/components/common/CampusMeetupMap";
import { IssueReportDialog } from "@/components/common/IssueReportDialog";
import { TrustBadge } from "@/components/common/TrustBadge";

describe("Part A UI components", () => {
  it("renders TrustBadge as clean inline text without pill border", () => {
    render(<TrustBadge verified />);
    const text = screen.getByText("Terverifikasi .ac.id");
    expect(text).toBeInTheDocument();
    expect(text.parentElement?.className).not.toContain("rounded-full");
  });

  it("renders CampusMeetupMap with accessible label and selected point", () => {
    render(<CampusMeetupMap selectedLabel="Kantin Pusat" />);
    expect(
      screen.getByRole("img", { name: /Kantin Pusat/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Kantin Pusat")).toBeInTheDocument();
  });

  it("validates empty description in IssueReportDialog and submits valid report", () => {
    HTMLDialogElement.prototype.showModal = vi.fn(function (
      this: HTMLDialogElement,
    ) {
      this.setAttribute("open", "");
    });
    HTMLDialogElement.prototype.close = vi.fn(function (
      this: HTMLDialogElement,
    ) {
      this.removeAttribute("open");
    });

    const onSubmit = vi.fn();
    render(
      <IssueReportDialog
        open
        itemTitle="Jas Lab Putih"
        onSubmit={onSubmit}
        onCancel={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Kirim Laporan" }));
    expect(
      screen.getByText("Jelaskan singkat kendala yang terjadi."),
    ).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText(/Kronologi Singkat/i), {
      target: { value: "Resleting tas jas lab macet saat dicek." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Kirim Laporan" }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0].description).toBe(
      "Resleting tas jas lab macet saat dicek.",
    );
  });
});
