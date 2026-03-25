import SectionTitle from './SectionTitle'
import { education } from '@/data/portfolio'

export default function Education() {
  return (
    <section className="py-10 px-6 md:px-10">
      <SectionTitle title="Education" />
      <div className="space-y-5">
        {education.map((edu, i) => (
          <div key={i} className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 p-4 rounded-lg bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border border-blue-100 dark:border-blue-900/50 hover:shadow-md transition">
            <div>
              <p className="font-bold text-gray-900 dark:text-gray-100 text-lg">{edu.degree}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{edu.institution}</p>
            </div>
            <div className="md:text-right shrink-0">
              <p className="font-semibold text-blue-700 dark:text-blue-400">{edu.score}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{edu.period}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
