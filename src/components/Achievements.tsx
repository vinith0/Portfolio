import SectionTitle from './SectionTitle'
import { achievements } from '@/data/portfolio'

export default function Achievements() {
  return (
    <section className="py-10 px-6 md:px-10 bg-gray-50 dark:bg-gray-800/50">
      <SectionTitle title="Achievements" />
      <ul className="space-y-3">
        {achievements.map((item, i) => (
          <li key={i} className="flex gap-3 text-sm text-gray-700 dark:text-gray-300">
            <span className="text-purple-600 dark:text-purple-400 font-bold text-lg">✓</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
