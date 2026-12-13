import React from "react";

export default function Map() {
  return (
    <section
      className="relative flex flex-col items-center justify-center py-6 px-4"
      style={{ background: "rgba(17,17,20,0.7)", borderRadius: 14, margin: "1.5rem auto", maxWidth: "600px", boxShadow: "0 4px 16px rgba(201,169,110,0.06)" }}
    >
      <h2 className="text-xl font-semibold mb-2 text-[#c9a96e]">Our Location</h2>
      <p className="mb-4 text-white/70 text-center" style={{ fontSize: "1rem" }}>
        17/6 Bharathiyar Street, MGR Nagar, Chennai 600078
      </p>
      <div style={{ width: "100%", maxWidth: 480, height: 220, borderRadius: 10, overflow: "hidden", boxShadow: "0 2px 12px rgba(201,169,110,0.10)" }}>
        <iframe
          title="NexCraftTech Location Map"
          src="https://maps.google.com/maps?q=17/6+Bharathiyar+Street,+MGR+Nagar,+Chennai+600078&output=embed"
          width="100%"
          height="220"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
