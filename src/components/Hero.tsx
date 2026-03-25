import { Mail, Phone, MapPin, GitFork, Code2, Link, Globe } from 'lucide-react'
import { profile } from '@/data/portfolio'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 dark:from-indigo-900 dark:via-purple-900 dark:to-gray-900 text-white py-16 px-6 transition-colors">
      <div className="absolute inset-0 bg-black/10 dark:bg-black/30"></div>
      <div className="relative z-10 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 drop-shadow-lg">
          {profile.name}
        </h1>

        <div className="flex flex-wrap justify-center gap-4 text-sm mb-4 opacity-95">
          <a href={`mailto:${profile.email}`} className="flex items-center gap-1.5 hover:underline transition">
            <Mail size={16} /> {profile.email}
          </a>
          <span className="flex items-center gap-1.5">
            <Phone size={16} /> {profile.phone}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin size={16} /> {profile.location}
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-6">
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-4 py-2 bg-white/20 hover:bg-white/30 dark:bg-white/10 dark:hover:bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm transition">
            <GitFork size={16} /> GitHub
          </a>
          <a href={profile.links.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-4 py-2 bg-white/20 hover:bg-white/30 dark:bg-white/10 dark:hover:bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm transition">
            <Code2 size={16} /> LeetCode
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-4 py-2 bg-white/20 hover:bg-white/30 dark:bg-white/10 dark:hover:bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm transition">
            <Link size={16} /> LinkedIn
          </a>
          <a href={profile.links.bytexl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-4 py-2 bg-white/20 hover:bg-white/30 dark:bg-white/10 dark:hover:bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm transition">
            <Globe size={16} /> ByteXL
          </a>
        </div>

        <p className="mt-6 max-w-3xl mx-auto text-base leading-relaxed opacity-95">
          {profile.summary}
        </p>
      </div>
    </section>
  )
}
