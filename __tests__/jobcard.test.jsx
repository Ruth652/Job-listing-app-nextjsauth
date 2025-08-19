import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import JobCard from "../app/components/JobCard";



jest.mock("next/navigation", () => ({
    useRouter: () => ({
      push: jest.fn(),
    }),
    useSearchParams: () => ({
      get: () => null, 
    }),
  })); 


describe("JobCard Component", () => {
  const mockToggle = jest.fn();

  const jobProps = {
    id: "1",
    photo: "/logo.png",
    title: "Web Developer",
    subtitle: "Addis Ababa",
    description: "We want a frontend developer",
    fields: ["Next.js", "React"],
    ind: 0,
    name: "A2SV",
    isBookMarked: false,
    handleBookmarkToggle: mockToggle,
  };

  test("renders job title, subtitle and description", () => {
    render(<JobCard {...jobProps} />);
    expect(screen.getByText(jobProps.title)).toBeInTheDocument();
    expect(screen.getByText(jobProps.subtitle)).toBeInTheDocument();
    expect(screen.getByText(jobProps.description)).toBeInTheDocument();
  });

  test("shows empty bookmark icon when not bookmarked", () => {
    render(<JobCard {...jobProps} />);
    const bookmarkIcon = screen.getByLabelText("bookmark");
    expect(bookmarkIcon).toBeInTheDocument();
    expect(bookmarkIcon.querySelector("svg")?.className.baseVal).toContain("text-gray-500");
  });

  test("calls handleBookmarkToggle when bookmark icon is clicked", async () => {
    render(<JobCard {...jobProps} />);
    const user = userEvent.setup();
    const bookmarkIcon = screen.getByLabelText("bookmark");
    await user.click(bookmarkIcon);
    expect(mockToggle).toHaveBeenCalledTimes(1);
  });

  test("shows solid bookmark icon with correct color when bookmarked", () => {
    render(<JobCard {...jobProps} isBookMarked={true} />);
    const bookmarkIcon = screen.getByLabelText("bookmark");
    expect(bookmarkIcon.querySelector("svg")?.className.baseVal).toContain("text-[#FFB836]");
  });
});
