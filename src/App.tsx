import Hero from '@/components/Hero'
import Education from '@/components/Education'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Achievements from '@/components/Achievements'
import Certifications from '@/components/Certifications'
import ThemeToggle from '@/components/ThemeToggle'

export default function App() {
  return (
    <>
      <ThemeToggle />
      <main className="min-h-screen py-12 px-4">
        <div className="max-w-5xl mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden transition-colors">
          <Hero />
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            <Education />
            <Projects />
            <Skills />
            <Achievements />
            <Certifications />
          </div>
        </div>
      </main>
    </>
  )
}
