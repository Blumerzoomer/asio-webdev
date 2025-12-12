export function OfficeLocationCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] bg-white">
      <iframe
        src="https://www.google.com/maps?q=C.%20Bah%C3%ADa%20de%20las%20Palmas%2024%2C%20Ver%C3%B3nica%20Anzures%2C%20Miguel%20Hidalgo%2C%2011300%20Ciudad%20de%20M%C3%A9xico%2C%20CDMX&output=embed"
        className="w-full h-[350px] md:h-[420px]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Mexico Office Location"
      />
    </div>
  );
}

