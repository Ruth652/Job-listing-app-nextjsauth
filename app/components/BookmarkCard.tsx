"use client";

import { BookmarkIcon } from "@heroicons/react/24/outline";
import { BookmarkIcon as BookmarkSolidIcon } from "@heroicons/react/24/solid";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
interface JobCardProps {
  id: string;
  photo: string;
  title: string;
  subtitle: string;
  ind: number;
  name: string;
  handleBookmarkToggle: (e: React.MouseEvent) => void;
  isBookMarked: boolean;
}

const BookMarkCard = ({
  id,
  photo,
  title,
  subtitle,
  ind,
  name,
  handleBookmarkToggle,
  isBookMarked,
}: JobCardProps) => {
  const router = useRouter();
  const handleNavigate = useCallback(() => {
    router.push(`/opportunities/${id}`);
  }, [router, id]);
  return (
    
    <div
      className="hover:bg-blue-200 border border-gray-300 rounded-3xl m-2 flex flex-row p-5 pl-7 gap-2 mb-5 cursor-pointer relative"
      role="button"
      onClick={handleNavigate}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleNavigate;
      }}
      tabIndex={0}
    >
      <div className="grid h-full basis-1/8 justify-center">
        <div>
          
          <div className="relative h-10 w-10">
            <img
              src={photo}
              alt={name + "logo"}
              className="h-10 object-contain"
            />{" "}
          </div>
        </div>
      </div>

      <div className="basis-7/8">
        <div className="font-[500] text-2xl">{title}</div>
        <div
          className="absolute top-4 right-4"
          onClick={(e) => {
            handleBookmarkToggle(e);
          }}
        >
          {!isBookMarked ? (
            <BookmarkIcon className="h-6 w-6 text-gray-500 hover:text-blue-600" />
          ) : (
            <BookmarkSolidIcon className="h-6 w-6 text-[#FFB836]" />
          )}
        </div>

        <div className="font-[100]">{subtitle}</div>
      </div>
    </div>
  );
};

export default BookMarkCard;
