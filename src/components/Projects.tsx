import { GitFork } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { projects } from '@/data/portfolio'

export default function Projects() {
  return (
    <section className="py-10 px-6 md:px-10 bg-gray-50 dark:bg-gray-800/50">
      <SectionTitle title="Projects" />
      <div className="space-y-6">
        {projects.map((project, i) => (
          <div key={i} className="p-5 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-lg transition">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-3">
              <div>
                <span className="font-bold text-gray-900 dark:text-gray-100 text-lg">{project.name}</span>
                <p className="text-sm text-gray-500 dark:text-gray-400 italic mt-1">{project.tech}</p>
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm shrink-0 hover:underline"
              >
                <GitFork size={15} /> View on GitHub
              </a>
            </div>
            <ul className="space-y-2">
              {project.points.map((point, j) => (
                <li key={j} className="text-sm text-gray-700 dark:text-gray-300 flex gap-2">
                  <span className="text-blue-600 dark:text-blue-400 font-bold">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
