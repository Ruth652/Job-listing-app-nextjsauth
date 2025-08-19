"use client";
import JobCard from "../components/JobCard";
import { useSession } from "next-auth/react";
import SortSelect from "../components/SortSelect";
import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import LogoutButton from "../components/LogoutButton";
import JobNotFoundCard from "../components/JobNotFoundCard";
import {
  useGetBookmarksQuery,
  useRemoveBookmarkMutation,
  useToggleBookmarkMutation,
} from "@/lib/redux/Api/bookmarkApi";
import { useGetJobsQuery } from "@/lib/redux/Api/jobsApi";

type SortOption = "relevant" | "name" | "date" | "popularity";

const JobList = () => {
  const [sortedJobs, setSortedJobs] = useState<any[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("relevant");
  const [localBookmarks, setLocalBookmarks] = useState<{
    [id: string]: boolean;
  }>({});

  const { data: session } = useSession();
  const router = useRouter();

  // Jobs query
  const { data: jobs = [], isLoading, error } = useGetJobsQuery();

  // Bookmarks query (RTK Query)
  const token = session?.user?.accessToken;
  const { data: bookmarks = {} } = useGetBookmarksQuery(token, {
    skip: !token,
  });
  const [toggleBookmark] = useToggleBookmarkMutation();
  const [removeBookmark] = useRemoveBookmarkMutation();

  useEffect(() => {
    const datas = bookmarks?.data ?? [];
    console.log(datas);
    const bookmarkMap = datas.reduce((acc: { [id: string]: boolean }, curr) => {
      acc[curr.eventID] = true;
      return acc;
    }, {});

    setLocalBookmarks((prev) => {
      const prevKeys = Object.keys(prev).sort().join(",");
      const newKeys = Object.keys(bookmarkMap).sort().join(",");
      if (prevKeys !== newKeys) return bookmarkMap;
      return prev;
    });
  }, [bookmarks]);

  const handleBookmarkToggle = useCallback(
    async (e: React.MouseEvent, id: string) => {
      e.stopPropagation();

      if (!session) {
        alert("Log in to save jobs.");
        router.push("/login?redirect=/JobList");
        return;
      }

      try {
        if (!localBookmarks[id]) {
          await toggleBookmark({ id, token }).unwrap();
        } else {
          await removeBookmark({ id, token }).unwrap();
        }

        setLocalBookmarks((prev) => ({
          ...prev,
          [id]: !prev[id],
        }));
      } catch (err) {
        console.error(`Bookmark action failed:`, err);
      }
    },
    [localBookmarks]
  );

  const goToBookmarks = () => {
    if (!session) {
      alert("Log in to view your saved jobs.");
      router.push("/login?redirect=/BookMarkList");
      return;
    }
    router.push("/BookMarkList");
  };

  const sortedJobs_ = useMemo(() => {
    if (!jobs) return [];

    const sorted = [...jobs];

    switch (sortBy) {
      case "name":
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "date":
        sorted.sort(
          (a, b) =>
            new Date(a.datePosted).getTime() - new Date(b.datePosted).getTime()
        );
        break;
      case "popularity":
      case "relevant":
        sorted.sort((a, b) => b.viewsCount - a.viewsCount);
        break;
    }

    return sorted;
  }, [jobs, sortBy]);

  useEffect(() => {
    setSortedJobs(sortedJobs_);
  }, [sortedJobs_]);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading jobs</p>;

  return sortedJobs.length === 0 ? (
    <JobNotFoundCard type="nojob" />
  ) : (
    <div>
      <div className="flex justify-end mt-6 mr-10">
        <button
          className="bg-gray-200 hover:bg-gray-400 shadow text-sm text-black px-3 py-1 ml-2 rounded"
          onClick={goToBookmarks}
        >
          Bookmarks
        </button>
        {session ? (
          <LogoutButton onLogout={() => setLocalBookmarks({})} />
        ) : (
          <button
            onClick={() => router.push("/login")}
            className="bg-[#2D298E] text-sm text-white px-3 py-1 ml-2 rounded hover:bg-blue-800"
          >
            Login
          </button>
        )}
      </div>
      <div className="grid grid-cols-12 pt-10">
        <div className="col-span-10 md:col-span-10 pl-5 md:pl-20 lg:pl-35">
          <div className="pl-2 mb-10 flex justify-between">
            <div>
              <h1 className="font-[1000] text-3xl non-italic">Opportunities</h1>
              <p className="font-[200]"> Showing {jobs.length} results </p>
            </div>
            <div className="flex">
              <p className="pr-2 font-[200]">Sorted by: </p>
              <SortSelect value={sortBy} onChange={setSortBy} />
            </div>
          </div>
          {sortedJobs.map((j, ind) => (
            <JobCard
              key={ind}
              id={j.id}
              title={j.title}
              description={j.description}
              subtitle={j.location}
              photo={j.logoUrl}
              fields={j.categories}
              ind={ind}
              name={j.orgName}
              isBookMarked={!!localBookmarks[j.id]}
              handleBookmarkToggle={(e) => handleBookmarkToggle(e, j.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobList;
