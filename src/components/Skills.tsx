import SectionTitle from './SectionTitle'
import { skills } from '@/data/portfolio'

export default function Skills() {
  return (
    <section className="py-10 px-6 md:px-10">
      <SectionTitle title="Technical Skills" />
      <div className="grid gap-4">
        {skills.map((skill, i) => (
          <div key={i} className="p-4 rounded-lg bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/30 dark:to-blue-950/30 border border-purple-100 dark:border-purple-900/50">
            <span className="font-bold text-gray-900 dark:text-gray-100">{skill.label}: </span>
            <span className="text-sm text-gray-700 dark:text-gray-300">{skill.value}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
