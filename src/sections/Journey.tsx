import React from 'react'
import { SectionHeading } from '../components/ui/SectionHeading'

const Journey = () => {
  return (
    <section className="py-16">
          <SectionHeading number="05" title="JOURNEY" />

          <div className="mt-10 grid gap-8 border-t-2 border-[#32ef88] pt-5 sm:grid-cols-3">
            {[
              {
                title: "BCA",
                description: "pursuing",
              },
              {
                title: "DEVELOPMENT",
                description: "web + Android apps",
              },
              {
                title: "NOW",
                description: "building SaaS, learning DSA",
              },
            ].map((item) => (
              <div key={item.title}>
                <p className="text-xs font-medium text-[#e9b94d]">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
  )
}

export default Journey
