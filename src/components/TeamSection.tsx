import Image from "next/image";

const LEADERSHIP = [
  { name: "Kevin", role: "CEO", img: "/assets/team/kevin.png" },
  { name: "Aurélien", role: "Head of Sales", img: "/assets/team/aurelien.png" },
  { name: "Guillaume", role: "Head of Infrastructure", img: "/assets/team/guillaume.png" },
  { name: "Sinath", role: "Project Manager", img: "/assets/team/sinath.png" },
  { name: "Joy", role: "Human Resources", img: "/assets/team/joy.png" },
  { name: "Sreylin", role: "Lead UX/UI", img: "/assets/team/sreylin.png" },
];

const TEAM1 = [
  { name: "Kunthea", role: "Design", img: "/assets/team/kunthea.png" },
  { name: "Vatana", role: "Fullstack Developer", img: "/assets/team/vatana.png" },
  { name: "Sophin", role: "AI Engineer", img: "/assets/team/sophin.png" },
  { name: "Senrith", role: "Fullstack Developer", img: "/assets/team/senrith.png" },
  { name: "Kimteng", role: "Odoo Expert", img: "/assets/team/kimteng.png" },
];

const TEAM2 = [
  { name: "Sopha", role: "QA Engineer", img: "/assets/team/sopha.png" },
  { name: "Sokheng", role: "Fullstack Developer", img: "/assets/team/sokheng.png" },
  { name: "Makra", role: "Backend Developer", img: "/assets/team/makra.png" },
  { name: "Sovichea", role: "Fullstack Developer", img: "/assets/team/sovichea.png" },
];

function MemberPhoto({ name, img, size = 110 }: { name: string; img: string; size?: number }) {
  return (
    <div
      className="team-avatar overflow-hidden"
      style={{ width: size, height: size, flexShrink: 0, borderRadius: "50%" }}
    >
      <Image
        src={img}
        alt={name}
        width={size}
        height={size}
        className="w-full h-full object-cover object-top"
      />
    </div>
  );
}

function TeamRow({ members, size = 110 }: { members: { name: string; role: string; img: string }[]; size?: number }) {
  return (
    <div className="flex flex-wrap justify-center gap-10 mb-10">
      {members.map((m, i) => (
        <div key={m.name} className="team-member flex flex-col items-center reveal-scale text-center" style={{ width: size + 40, transitionDelay: `${i * 0.08}s` }}>
          <MemberPhoto name={m.name} img={m.img} size={size} />
          <h3 className="font-semibold text-prussian text-[18px] mt-3.5 mb-1 leading-tight">{m.name}</h3>
          <div className="text-[14px] font-medium" style={{ color: "var(--accent)" }}>{m.role}</div>
        </div>
      ))}
    </div>
  );
}

export default function TeamSection() {
  return (
    <section className="sec-pad sec-alt" id="team">
      <div className="container mx-auto px-8 lg:px-16 max-w-[1600px]">
        <div className="text-center mb-12">
          <div className="sec-tag justify-center reveal">
            <i className="fa-solid fa-users" /> Our Team
          </div>
          <h2 className="sec-title reveal font-heading mx-auto" style={{ display: "inline-block", transitionDelay: "0.1s" }}>
            The people behind<br /> every project.
          </h2>
          <p className="text-gray-500 text-[22px] max-w-2xl mx-auto mt-4 reveal" style={{ transitionDelay: "0.2s" }}>
            A world-class team of engineers, designers, and strategists based in Phnom Penh, Cambodia.
          </p>
          <div className="sec-line reveal" style={{ transitionDelay: "0.3s" }} />
        </div>

        <TeamRow members={LEADERSHIP} size={140} />
        <TeamRow members={TEAM1} size={120} />
        <TeamRow members={TEAM2} size={120} />
      </div>
    </section>
  );
}
