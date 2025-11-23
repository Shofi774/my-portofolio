export default function ServiceCard({ image, title, description }) {
  return (
    <div className="p-6 rounded-lg w-[330px] h-[346px] bg-[#F8F8F8]">
      {/* Icon */}
      <img
        src={image}
        alt={title}
        className="w-[70px] h-[70px] border-0.5px rounded-3xl"
      />

      {/* Title */}
      <p className="text-xl font-semibold mb-2">{title}</p>

      {/* Description */}
      <p className="text-[14px] leading-relaxed">{description}</p>
    </div>
  );
}
