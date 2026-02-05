'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get('/api/jobs');
        setJobs(res.data);
      } catch (err) {
        console.error('Error fetching jobs', err);
      }
    };
    fetchJobs();
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6">
      <h1 className="text-3xl font-bold mb-6">Available Jobs</h1>
      <div className="flex flex-col gap-4">
        {jobs.length === 0 && <p>No jobs available yet.</p>}
        {jobs.map((job) => (
          <div key={job.id} className="border p-4 rounded shadow">
            <h2 className="text-xl font-semibold">{job.title}</h2>
            <p className="text-gray-600">{job.company}</p>
            <p>{job.description}</p>
            <p className="text-sm text-gray-500">{job.location} • {job.type}</p>
          </div>
        ))}
      </div>
    </div>
  );
}