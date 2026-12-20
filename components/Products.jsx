"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { getAllProducts } from "@/lib/productsData";

const railLabel = {
  "manufacturing-ai-intelligence": "Manufacturing AI",
  vantahire: "VantaHire",
  "ai-call-assistant": "AI Call Assistant",
  whatsappcrm: "WhatsApp CRM",
  "pdf-ai": "PDF AI",
  camtocode: "CamToCode",
};

function isLiveStatus(status) {
  return /^live/i.test(status || "");
}

function primaryHref(product) {
  if (product.slug === "camtocode" && product.tryUrl) return product.tryUrl;
  if (product.slug === "vantahire" && product.tryUrl) return product.tryUrl;
  return product.url || `/products/${product.slug}`;
}

function ProductStage({ product }) {
  const href = primaryHref(product);
  const internal = href.startsWith("/");
  const live = isLiveStatus(product.status);

  return (
    <article className="products-stage">
      <div className="products-stage-copy">
        <span className={`products-status${live ? " is-live" : ""}`}>
          <span className={`products-live-dot${live ? "" : " is-beta"}`} aria-hidden="true" />
          {live ? "Live" : product.status}
        </span>
        <h3>{product.name}</h3>
        <p className="products-grid-summary">{product.homeSummary || product.tagline}</p>
        <ul className="products-grid-points">
          {(product.homePoints || []).map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <div className="products-grid-actions">
          <a
            href={href}
            target={internal ? undefined : "_blank"}
            rel={internal ? undefined : "noopener noreferrer"}
            className="products-primary-cta"
          >
            Launch app
          </a>
          <Link href={`/products/${product.slug}`} className="products-details-link">
            Details →
          </Link>
        </div>
      </div>

      <Link href={`/products/${product.slug}`} className="products-preview" aria-label={`${product.name} details`}>
        {product.preview ? (
          <Image
            src={product.preview}
            alt={`${product.name} interface`}
            width={1440}
            height={900}
            sizes="(max-width: 900px) 100vw, 58vw"
          />
        ) : (
          <span className="products-preview-fallback">{product.name}</span>
        )}
      </Link>
    </article>
  );
}

export default function Products() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const sectionVisible = useInView(sectionRef, { margin: "-80px" });
  const products = useMemo(() => getAllProducts(), []);
  const [activeSlug, setActiveSlug] = useState(products[0]?.slug);
  const [paused, setPaused] = useState(false);
  const active = products.find((product) => product.slug === activeSlug) || products[0];

  useEffect(() => {
    if (paused || !sectionVisible) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (window.matchMedia("(max-width: 900px)").matches) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlug((current) => {
        const index = products.findIndex((product) => product.slug === current);
        const next = products[(index + 1) % products.length];
        return next?.slug || current;
      });
    }, 5000);

    return () => window.clearInterval(timer);
  }, [paused, sectionVisible, products, activeSlug]);

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ paddingTop: "6rem", paddingBottom: "6rem" }}
    >
      <div style={{ maxWidth: "72rem", marginLeft: "auto", marginRight: "auto", paddingLeft: 24, paddingRight: 24 }}>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0, 1] }}
          style={{ textAlign: "center", marginBottom: "2.4rem" }}
        >
          <span
            style={{
              display: "inline-block",
              color: "#c9a96e",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            Our Products
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold leading-[1.1] text-white">
            Built by <span className="gradient-text">NexCraft</span>
          </h2>
          <p
            className="leading-relaxed"
            style={{
              color: "rgba(255,255,255,0.68)",
              fontSize: "1.02rem",
              maxWidth: "34rem",
              marginLeft: "auto",
              marginRight: "auto",
              marginTop: "1rem",
            }}
          >
            Six products we design, build, and run — from shop-floor intelligence to document tools and customer messaging.
          </p>
        </motion.div>

        <div
          className="products-switcher"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
          }}
        >
          <div className="products-rail" role="tablist" aria-label="NexCraft products">
            {products.map((product) => {
              const live = isLiveStatus(product.status);
              const selected = product.slug === active.slug;
              return (
                <button
                  key={product.slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`products-rail-item${selected ? " is-active" : ""}`}
                  onClick={() => setActiveSlug(product.slug)}
                >
                  <span className={`products-live-dot${live ? "" : " is-beta"}`} aria-hidden="true" />
                  <span className="products-rail-name">{railLabel[product.slug] || product.name}</span>
                  <span className="products-rail-status">{live ? "Live" : product.status}</span>
                </button>
              );
            })}
          </div>

          {active && <ProductStage product={active} />}
        </div>

        <div className="products-stack">
          {products.map((product) => (
            <ProductStage key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
