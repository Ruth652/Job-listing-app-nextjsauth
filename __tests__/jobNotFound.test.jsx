import { render, screen } from "@testing-library/react";
import JobNotFoundCard from "../app/components/JobNotFoundCard";

describe("JobNotFoundCard Component", () => {
  test("renders message for no jobs", () => {
    render(<JobNotFoundCard type="nojob" />);
    expect(screen.getByText("No job postings found.")).toBeInTheDocument();
  });

  test("renders message for no bookmarks", () => {
    render(<JobNotFoundCard type="nobookmark" />);
    expect(screen.getByText("No bookmarks yet.")).toBeInTheDocument();
  });
});
