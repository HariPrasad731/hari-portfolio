import { Link } from "react-router-dom";

export default function ProjectCard({
  image,
  title,
  type,
  description,
  tech = [],
}) {
  const slug = title.toLowerCase().replace(/\s+/g, "-");

  return (
    <Link to={`/projects/${slug}`} className="block">
      <div className="bg-[#0f141b] rounded-2xl overflow-hidden shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
        
        {/* Image */}
        <div className="h-48 w-full overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-white text-xl font-bold">
            {title}
          </h3>

          <p className="text-neon text-sm font-medium mt-1">
            {type}
          </p>

          <p className="text-white/60 text-sm mt-4 leading-relaxed">
            {description}
          </p>

          {/* Tech Stack */}
          <div className="flex gap-3 mt-5">
            {tech.map(({ Icon, color }, index) => (
              <Icon
                key={index}
                className="text-2xl"
                style={{ color }}
              />
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
