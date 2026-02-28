"use client";

const team = [
  { name: "Elena", role: "Creative Director", quote: "Design is intelligence made visible.", image: "/images/avatar/avatar1.png" },
  { name: "Marcus", role: "Lead UI Designer", quote: "Simplicity is the ultimate sophistication.", image: "/images/avatar/avatar2.png" },
  { name: "Sarah", role: "Brand Strategist", quote: "People ignore design that ignores people.", image: "/images/avatar/avatar3.png" }
];

export default function DesignTeamIntro() {
  return (
    <section className="py-24 bg-white text-black dark:bg-[#0A0A0A] dark:text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-16">Meet the <span className="text-[#F4C906]">Creatives</span></h2>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <div key={i} className="group relative overflow-hidden rounded-xl aspect-[3/4]">
              <img src={member.image} alt={member.name} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 w-full p-8 text-left">
                <p className="text-[#F4C906] italic mb-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-300">"{member.quote}"</p>
                <h3 className="text-2xl font-bold text-white">{member.name}</h3>
                <p className="text-gray-300">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
