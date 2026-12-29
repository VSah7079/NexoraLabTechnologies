import React from "react";
import { Link } from "react-router-dom";
import { HiArrowUpRight } from "react-icons/hi2";
import { Reveal, SpotlightCard } from "@/components/common/MotionPrimitives";
import { useSiteContent } from "@/context/ContentContext";
import {
  insightsNextjsReactImg,
  insightsAiAgentsImg,
  insightsCloudDevopsImg,
} from "@/assets/images";

const posts = [
  {
    tag: "Frontend",
    date: "Dec 2026",
    readTime: "6 min read",
    title: "Designing React 19 apps that stay fast past 100 screens",
    excerpt:
      "Practical patterns for code-splitting, route architecture, and zero-jank UI transitions in real client SaaS products.",
    image: insightsNextjsReactImg,
  },
  {
    tag: "Applied AI",
    date: "Nov 2026",
    readTime: "5 min read",
    title: "Shipping reliable AI features without runaway API bills",
    excerpt:
      "Structured JSON validation, smart fallback models, and prompt caching lessons from our production hiring suite.",
    image: insightsAiAgentsImg,
  },
  {
    tag: "Cloud",
    date: "Oct 2026",
    readTime: "7 min read",
    title: "Simple zero-downtime deployment setups for growing teams",
    excerpt:
      "Why most early products don't need complex Kubernetes clusters — and when it actually makes sense to scale up.",
    image: insightsCloudDevopsImg,
  },
];

const Insights: React.FC = () => {
  const { insights: cmsInsights } = useSiteContent();
  const displayPosts = React.useMemo(() => {
    const valid = (cmsInsights || []).filter((i) => i.isActive !== false && i.title);
    if (valid.length === 0) return posts;
    return valid.slice(0, 3).map((item, idx) => ({
      tag: item.category || item.badge || "Engineering",
      date:
        item.date ||
        (item.createdAt
          ? new Date(item.createdAt).toLocaleDateString("en-IN", {
              month: "short",
              year: "numeric",
            })
          : "2026"),
      readTime: item.readTime || "5 min read",
      title: item.title || "",
      excerpt: item.description || item.subtitle || "",
      image: item.imageUrl || item.image || posts[idx % posts.length].image,
    }));
  }, [cmsInsights]);

  return (
    <section className="relative bg-white py-20 lg:py-28 border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-4">
              <span className="nx-eyebrow">
                <span className="h-2 w-2 rounded-[2px] bg-[#0052FF]" />
                08 / Insights
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#0A0F1F] tracking-[-0.035em] leading-[1.08] font-['Space_Grotesk']">
                Notes from our engineering desk.
              </h2>
            </div>

            <Link
              to="/insights"
              className="nx-btn-secondary self-start md:self-auto"
            >
              <span>View All Articles</span>
              <HiArrowUpRight className="text-sm" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {displayPosts.map((post, idx) => (
            <Reveal key={post.title} delay={idx * 0.08} y={20}>
              <SpotlightCard className="h-full rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-300 hover:border-[#0052FF]/35 hover:shadow-[0_20px_44px_-22px_rgba(0,82,255,0.2)]">
                <Link to="/insights" className="group flex h-full flex-col">
                  <div className="relative h-48 overflow-hidden bg-[#0A0F1F]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-mono text-[#64748B]">
                        <span className="font-semibold text-[#0052FF] uppercase">
                          {post.tag}
                        </span>
                        <span>•</span>
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h3 className="mt-3 text-lg font-bold text-[#0A0F1F] leading-snug tracking-[-0.02em] font-['Space_Grotesk'] group-hover:text-[#0052FF] transition-colors">
                        {post.title}
                      </h3>

                      <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#EEF2F6] inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A0F1F] group-hover:text-[#0052FF]">
                      <span>Read article</span>
                      <HiArrowUpRight className="text-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Insights;
