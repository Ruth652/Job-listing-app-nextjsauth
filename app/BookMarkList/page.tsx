"use client";
import BookMarkCard from "../components/BookmarkCard";
import { useState, useEffect } from "react";
import JobNotFoundCard from "../components/JobNotFoundCard";
import { useSession } from "next-auth/react";
import {
  useGetBookmarksQuery,
  useRemoveBookmarkMutation,
} from "@/lib/redux/Api/bookmarkApi";
interface jobType {
  id: string;
  title: string;
  description: string;
  location: string;
  logoUrl: string;
  categories: string[];
  orgName: string;
}

export default function BookMarkedList() {
  const [job, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const { data: session } = useSession();

  const token = session?.user?.accessToken;

  const {
    data: bookmarks = {},
    isLoading,
    error,
  } = useGetBookmarksQuery(token, { skip: !token });

  //
  useEffect(() => {
    const getBookmarks = bookmarks?.data || [];
    if (getBookmarks.length > 0) {
      setJobs(getBookmarks);
    }
  }, [bookmarks]);

  const [removeBookmark] = useRemoveBookmarkMutation();

  const handleBookmarkToggle = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();

    try {
      await removeBookmark({ id, token }).unwrap();
      setJobs((prevJobs) => prevJobs.filter((job) => job.eventID !== id));
    } catch (err) {
      console.log("Failed to remove bookmark:", err);
    }
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error Loading bookmarks</p>;

  return job.length === 0 ? (
    <JobNotFoundCard type="nobookmark" />
  ) : (
    <div className="grid grid-cols-12 pt-10">
      <div className=" col-span-10 md:col-span-10 pl-5 md:pl-20 lg:pl-35">
        <div className="pl-2 mb-10 flex justify-between grid-col-4">
          <div>
            <h1 className="font-[1000]   text-3xl non-italic ">
              Bookmarked Opportunities
            </h1>
            <p className="font-[200]"> Showing {job.length} results </p>
          </div>
        </div>

        {job.map((j, ind) => (
          <BookMarkCard
            key={ind}
            id={j.eventID}
            title={j["title"]}
            subtitle={j["location"]}
            photo={j.logoUrl}
            ind={ind}
            name={j["orgName"]}
            handleBookmarkToggle={(e) => handleBookmarkToggle(e, j.eventID)}
            isBookMarked={true}
          />
        ))}
      </div>
    </div>
  );
}
