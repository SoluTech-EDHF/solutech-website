import Image from "next/image";

const team = [
  { name: "Grace Babafemi", role: "CEO & Founder", title: "Full Stack Developer", image: "/images/team/grace-babafemi.png" },
  { name: "Priscilla Ijomah", role: "Designer", title: "Product Designer", image: "/images/team/priscilla-ijomah.jpg", height: "120%" },
  { name: "Ibrahim Olanrewaju", role: "Engineer", title: "Backend Developer", image: "/images/team/ibraham-olanrewaju.png", height: "120%" },
  { name: "Sanni Fortune", role: "Engineer", title: "Full Stack Developer", image: "/images/team/sanni-fortune.png", height: "130%" },
  { name: "Fortune Ife Aladetan", role: "Engineer", title: "Full Stack Developer", image: "/images/team/Fortune-Ife.png" },
  { name: "Christiana O. Omole", role: "Designer", title: "Product Designer", image: "/images/team/christiana-o-omole.png", height: "150%" },
  { name: "Ifeoluwa Adenekan", role: "SCO", title: "Strategic & Communication Officer", image: "/images/team/ifeoluwa-adenekan.png" },
  { name: "Omotolani Adele", role: "Engineer", title: "Full Stack Developer", image: "/images/team/omotalni-adele.png" },
];

export default function Team() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Meet Our Leadership Team
          </h2>
          <p className="text-base text-gray-500 font-medium">
            Experienced professionals dedicated to your success
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
          {team.map((member) => (
            <div key={member.name} className="flex flex-col items-center text-center gap-4">
              {member.image ? (
                <div className="relative w-36 h-36 rounded-full overflow-hidden shrink-0">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="144px"
                    className="object-cover"
                    style={member.height ? { height: member.height, bottom: "auto" } : undefined}
                  />
                </div>
              ) : (
                <div className="w-36 h-36 rounded-full bg-gray-200 shrink-0" />
              )}
              <div>
                <p className="text-base font-bold text-gray-900">{member.name}</p>
                <p className="text-sm font-semibold text-[#9967CC] mt-1">{member.role}</p>
                <p className="text-sm text-gray-500 mt-0.5">{member.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
