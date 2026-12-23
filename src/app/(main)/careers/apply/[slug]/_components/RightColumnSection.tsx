import { nodeOf } from "@/lib/render";
import { lengthOpt } from "@/lib/json";
import JobRichText from "@/Components/Careers/JobRichText";
import Link from "next/link";
import type { JsonRecord } from "@/types/json";

interface RightColumnSectionProps {
  j: JsonRecord;
  slug: string;
}

export default function RightColumnSection({ j, slug }: RightColumnSectionProps) {
  return (
    <div className="lg:w-2/5">
      <div className="bg-white border border-slate-100 rounded-3xl p-4 lg:p-8 shadow-xl shadow-slate-100/50 sticky top-8">
        <h1 className="text-2xl lg:text-3xl font-extrabold text-secondary mb-8">
          {nodeOf(j.heading)}
        </h1>

        {/* Quick Info Grid */}
        <div className="grid grid-cols-2 gap-8 mb-10">
          <div>
            <p className="text-primary font-bold text-xs uppercase tracking-widest mb-1">
              Vacancy
            </p>
            <p className="text-slate-700 font-semibold">
              {nodeOf(j.vacancies)}
            </p>
          </div>
          <div>
            <p className="text-primary font-bold text-xs uppercase tracking-widest mb-1">
              Salary
            </p>
            <p className="text-slate-700 font-semibold text-sm">
              {nodeOf(j.salary)}
            </p>
          </div>
          <div>
            <p className="text-primary font-bold text-xs uppercase tracking-widest mb-1">
              Job Type
            </p>
            <p className="text-slate-700 font-semibold">{nodeOf(j.type)}</p>
          </div>
          <div>
            <p className="text-primary font-bold text-xs uppercase tracking-widest mb-1">
              Deadline
            </p>
            <p className="text-slate-700 font-semibold text-sm">
              {nodeOf(j.deadline)}
            </p>
          </div>
        </div>

        {/* Qualification */}
        {Number(lengthOpt(j.qualification)) > 0 && (
          <div className="mb-8">
            <h3 className="text-primary font-bold mb-4">Requirements</h3>
            <JobRichText items={j.qualification} className="text-sm" gap="space-y-3" />
          </div>
        )}

        {/* Benefits */}
        {Number(lengthOpt(j.benefits)) > 0 && (
          <div className="mb-10">
            <h3 className="text-primary font-bold mb-4">Benefits</h3>
            <JobRichText items={j.benefits} className="text-sm" gap="space-y-3" />
          </div>
        )}

        {/* Job Description — mobile only */}
        <div className="mb-10 lg:hidden">
          <h3 className="text-primary font-bold mb-4">Job Description</h3>
          <JobRichText items={j.description} className="" gap="space-y-4" />
        </div>

        {/* Apply Button */}
        <Link
          href={`/careers/application-form?job=${slug}`}
          className="block w-full bg-secondary hover:bg-[#008d77] text-white text-center py-4 rounded-xl font-bold transition-all active:scale-[0.98]"
        >
          Apply Now
        </Link>
      </div>
    </div>
  );
}
