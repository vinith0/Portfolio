import SectionTitle from './SectionTitle'
import { certifications } from '@/data/portfolio'

export default function Certifications() {
  return (
    <section className="py-10 px-6 md:px-10">
      <SectionTitle title="Certifications" />
      <div className="space-y-5">
        {certifications.map((cert, i) => (
          <div key={i} className="p-5 rounded-lg bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border border-indigo-100 dark:border-indigo-900/50">
            <p className="font-bold text-gray-900 dark:text-gray-100 text-lg mb-2">{cert.title}</p>
            <ul className="space-y-2">
              {cert.points.map((point, j) => (
                <li key={j} className="text-sm text-gray-700 dark:text-gray-300 flex gap-2">
                  <span className="text-indigo-600 dark:text-indigo-400 font-bold">•</span>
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
