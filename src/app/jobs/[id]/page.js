import { jobs } from "@/lib/data";
import { notFound } from "next/navigation";

export default function JobDetails ({params}){

    const job = jobs.find(j => String(j.id) === params.id)
    if(!job) {
        notFound()
    }
    return(
         <section className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
      <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
      <p className="text-gray-600 mb-4">{job.company}</p>

      <div className="flex gap-4 text-sm text-gray-500 mb-6">
        <span>{job.location}</span>
        <span>{job.type}</span>
      </div>

      <p className="text-gray-700 mb-6">
        {job.description}
      </p>

      <button className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800">
        Apply Now
      </button>
    </section>
  
    )

}