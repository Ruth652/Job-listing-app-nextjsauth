import Image from "next/image";
import { notFound } from "next/navigation";

type Job = {
  description: string;
  responsibilities: string;
  whenAndWhere: string;
  datePosted: string;
  deadline: string;
  location: string;
  startDate: string;
  endDate: string;
  categories: string[];
  requiredSkills: string[];
};

const formatDate = (dataString: string): string => {
  const date = new Date(dataString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const colorMap = ["text-[#FFB836]", "text-[#56CDAD]", "text-[#2D298E]"];
const borderMap = [
  "border border-blue-200",
  "border border-red-200",
  "border border-green-200",
];
const bgMap = ["bg-blue-200", "bg-red-100", "bg-green-100"];

async function fetchJob(id: string): Promise<Job | null> {
  const res = await fetch(
    `https://akil-backend.onrender.com/opportunities/${id}`,
    { cache: "no-store" }
  );
  if (!res.ok) return null;
  const json = await res.json();
  return json.data as Job;
}

export default async function DescriptionPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;
  const job = await fetchJob(id);

  if (!job) {
    notFound();
  }

  return (
    <div className="flex p-3 gap-4 flex-row">
      <div className="p-1 basis-5/7">
        <div className="mb-5">
          <div className="font-extrabold mt-3 mb-2">Description</div>
          <div className="font-extralight">{job.description}</div>
        </div>
        <div className="mb-5">
          <div className="font-extrabold mt-3 mb-2">Responsibility</div>
          <div className="font-extralight">{job.responsibilities}</div>
        </div>
        <div>
          <div>
            <p className="font-extrabold ">When and Where</p>
          </div>
          <div className="flex font-extralight items-center">
            <Image
              src="/location.png"
              width={36}
              height={36}
              alt="location"
              className="mr-1"
              priority
            />
            {job.whenAndWhere}
          </div>
        </div>
      </div>

      <div className="basis-2/7">
        <div className="mb-4">
          <div className="mb-1 font-bold ">About</div>
          <div>
            <div className="flex gap-2 mb-2">
              <div className="flex items-end pt-4">
                <Image
                  src="/posted-on.png"
                  width={28}
                  height={28}
                  alt="posted on"
                />
              </div>
              <div>
                <p className="font-extralight">Posted On</p>
                <p className="font-bold">{formatDate(job.datePosted)}</p>
              </div>
            </div>
            <div className="flex gap-2 mb-2">
              <div className="flex items-end pt-4">
                <Image
                  src="/Deadline.png"
                  width={28}
                  height={28}
                  alt="deadline"
                />
              </div>
              <div>
                <p className="font-extralight">Deadline</p>
                <p className="font-bold">{formatDate(job.deadline)}</p>
              </div>
            </div>
            <div className="flex gap-2 mb-2">
              <div className="flex items-end pt-4">
                <Image
                  src="/location.png"
                  width={28}
                  height={28}
                  alt="location"
                />
              </div>
              <div>
                <p className="font-extralight">Location</p>
                <p className="font-bold">{job.location}</p>
              </div>
            </div>
            <div className="flex gap-2 mb-2 ">
              <div className="flex items-end pt-4">
                <Image
                  src="/Start-Date.png"
                  width={28}
                  height={28}
                  alt="start date"
                />
              </div>
              <div>
                <p className="font-extralight">Start Date</p>
                <p className="font-bold">{formatDate(job.startDate)}</p>
              </div>
            </div>
            <div className="flex gap-2 mb-2 ">
              <div className="flex items-end pt-4">
                <Image
                  src="/End-Date.png"
                  width={28}
                  height={28}
                  alt="end date"
                />
              </div>
              <div>
                <p className="font-extralight">End Date</p>
                <p className="font-bold">{formatDate(job.endDate)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-3">
          <div className="font-extrabold">Categories</div>
          <div className="flex flex-wrap gap-2 mt-1">
            {job.categories.map((c, ind) => (
              <button
                key={ind}
                className={`text-sm px-2 py-1 rounded-xl ${
                  colorMap[ind % colorMap.length]
                } ${borderMap[ind % borderMap.length]} ${
                  bgMap[ind % bgMap.length]
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-3">
          <div className="font-extrabold">Required Skills</div>
          <div>
            {job.requiredSkills.map((c, ind) => (
              <button
                key={ind}
                className="p-1 mr-1 mb-1 text-[#2D298E] bg-[#F8F8FD] border border-blue-200"
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
