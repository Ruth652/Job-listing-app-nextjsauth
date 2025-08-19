"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { memo } from "react";
import { BookmarkIcon } from "@heroicons/react/24/outline";
import { BookmarkIcon as BookmarkSolidIcon } from "@heroicons/react/24/solid";

interface JobCardProps {
  id: string;
  photo: string;
  title: string;
  subtitle: string;
  description: string;
  fields: string[];
  ind: number;
  name?: string;
  isBookMarked: boolean;
  handleBookmarkToggle: (e: React.MouseEvent) => void;
}

const colorMap = [
  "bg-[#EEFAF7] text-[#56CDAD] border border-[#EEFAF7]",
  "bg-white text-[#FFB836] border border-[#FFB836]",
  "bg-white text-[#2D298E] border border-[#2D298E]",
];

const JobCard = ({
  id,
  photo,
  title,
  subtitle,
  description,
  fields,
  ind,
  name,
  isBookMarked,
  handleBookmarkToggle,
}: JobCardProps) => {
  const router = useRouter();

  const handleNavigate = useCallback(() => {
    router.push(`/opportunities/${id}`);
  }, [router, id]);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleNavigate}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleNavigate();
      }}
      className="hover:bg-blue-200 border border-gray-300 rounded-3xl m-2 flex flex-row p-5 pl-7 gap-2 mb-5 cursor-pointer relative"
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
          role="button"
          aria-label="bookmark"
          tabIndex={0}
          className="absolute top-4 right-4"
          onClick={handleBookmarkToggle}
        >
          {!isBookMarked ? (
            <BookmarkIcon className="h-6 w-6 text-gray-500 hover:text-blue-600" />
          ) : (
            <BookmarkSolidIcon className="h-6 w-6 text-[#FFB836]" />
          )}
        </div>

        <div className="font-[100]">{subtitle}</div>
        <div className="font-light">{description}</div>
        <div className="flex gap-2 mt-4 flex-wrap">
          {fields.map((c, idx) => (
            <p
              key={idx}
              className={`${
                colorMap[idx % colorMap.length]
              } rounded-xl p-2 text-sm font-medium`}
            >
              {c}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default memo(JobCard);
