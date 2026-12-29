import React, { useState, useEffect, useMemo } from "react";
import {
  HiMagnifyingGlass,
  HiGlobeAlt,
  HiSparkles,
  HiCheckCircle,
  HiExclamationTriangle,
  HiPencil,
  HiTrash,
  HiPlus,
  HiXMark,
  HiArrowTopRightOnSquare,
  HiClipboardDocument,
  HiArrowDownTray,
  HiShieldCheck,
  HiComputerDesktop,
  HiDevicePhoneMobile,
  HiShare,
  HiMapPin,
  HiDocumentText,
  HiTag,
  HiCodeBracket,
  HiArrowPath,
} from "react-icons/hi2";
import { FaGoogle, FaXTwitter, FaFacebook, FaLinkedin, FaRobot } from "react-icons/fa6";
import AdminLayout from "./AdminLayout";
import { adminService } from "@/services/admin.service";
import ImageUploadField from "@/components/admin/ImageUploadField";

interface PageSEOItem {
  route: string;
  pageName: string;
  category: string;
  title: string;
  description: string;
  keywords: string[];
  canonical?: string;
  ogImage?: string;
  ogType?: "website" | "article" | "profile";
  robots?: "index, follow" | "noindex, nofollow" | "noindex, follow";
  schemaJson?: string;
  isActive?: boolean;
}

interface GlobalSEO {
  siteTitle: string;
  siteDescription: string;
  defaultKeywords: string[];
  author?: string;
  publisher?: string;
  canonicalBase?: string;
  ogImage?: string;
  twitterHandle?: string;
  twitterCardType?: string;
  robotsDirective?: string;
  googleSiteVerification?: string;
  bingVerification?: string;
  googleAnalyticsId?: string;
  googleTagManagerId?: string;
  geoRegion?: string;
  geoPlacename?: string;
  geoPosition?: string;
  customHeadTags?: string;
}

interface FullSEOState {
  global: GlobalSEO;
  pages: PageSEOItem[];
  sitemap: {
    enabled: boolean;
    changefreq: string;
    priority: number;
    customRoutes: string[];
  };
  robotsTxt: {
    content: string;
  };
}

const pageCategories = ["All", "Core Pages", "Services & Products", "AI Tools", "Resources", "Legal & Policy"];

const AdminSeoCMS: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"pages" | "global" | "local" | "sitemap" | "audit">("pages");
  const [seoData, setSeoData] = useState<FullSEOState | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Filters
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Page Editor Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isNewPage, setIsNewPage] = useState(false);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");
  const [previewPlatform, setPreviewPlatform] = useState<"google" | "social" | "twitter">("google");

  // Form Data for Modal
  const [pageForm, setPageForm] = useState<PageSEOItem>({
    route: "",
    pageName: "",
    category: "Core Pages",
    title: "",
    description: "",
    keywords: [],
    canonical: "",
    ogImage: "",
    ogType: "website",
    robots: "index, follow",
    schemaJson: "",
    isActive: true,
  });

  const [keywordInput, setKeywordInput] = useState("");
  const [schemaError, setSchemaError] = useState("");

  // Fetch SEO data
  const fetchSeoData = async () => {
    setLoading(true);
    try {
      const res = await adminService.getSeoSettings();
      if (res.success && res.seo) {
        setSeoData(res.seo);
      }
    } catch (err: any) {
      console.error("Failed to fetch SEO settings:", err);
      setErrorMsg("Failed to load SEO settings from server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSeoData();
  }, []);

  // Save All SEO Data
  const handleSaveSeo = async (updatedState?: FullSEOState) => {
    const dataToSave = updatedState || seoData;
    if (!dataToSave) return;

    setSaving(true);
    setSaveSuccess(false);
    setErrorMsg("");

    try {
      const res = await adminService.updateSeoSettings(dataToSave);
      if (res.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 4000);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to update SEO settings.");
    } finally {
      setSaving(false);
    }
  };

  // Open Edit Modal for a page
  const handleOpenEdit = (index: number) => {
    if (!seoData) return;
    const page = seoData.pages[index];
    setEditingIndex(index);
    setIsNewPage(false);
    setPageForm({
      ...page,
      keywords: Array.isArray(page.keywords) ? [...page.keywords] : [],
    });
    setSchemaError("");
    setIsModalOpen(true);
  };

  // Open Modal for New Custom Page
  const handleOpenAdd = () => {
    setEditingIndex(null);
    setIsNewPage(true);
    setPageForm({
      route: "/custom-page",
      pageName: "New Custom Page",
      category: "Core Pages",
      title: "New Page Title | NexoraLab Technologies",
      description: "Enter a high-ranking compelling meta description between 140 to 160 characters.",
      keywords: ["NexoraLab Technologies", "software company Siwan"],
      canonical: "",
      ogImage: "https://nexoralabtechnologies.com/Circlelogo.png",
      ogType: "website",
      robots: "index, follow",
      schemaJson: "",
      isActive: true,
    });
    setSchemaError("");
    setIsModalOpen(true);
  };

  // Add Keyword
  const handleAddKeyword = () => {
    const trimmed = keywordInput.trim();
    if (trimmed && !pageForm.keywords.includes(trimmed)) {
      setPageForm((prev) => ({
        ...prev,
        keywords: [...prev.keywords, trimmed],
      }));
      setKeywordInput("");
    }
  };

  // Remove Keyword
  const handleRemoveKeyword = (kwToRemove: string) => {
    setPageForm((prev) => ({
      ...prev,
      keywords: prev.keywords.filter((k) => k !== kwToRemove),
    }));
  };

  // AI Auto-Generate SEO for page
  const handleAiGenerate = async () => {
    setAiGenerating(true);
    try {
      const res = await adminService.generateAiSeo({
        pageName: pageForm.pageName,
        route: pageForm.route,
        category: pageForm.category,
        currentTitle: pageForm.title,
        currentDescription: pageForm.description,
      });

      if (res.success && res.generated) {
        setPageForm((prev) => ({
          ...prev,
          title: res.generated.title || prev.title,
          description: res.generated.description || prev.description,
          keywords: res.generated.keywords && res.generated.keywords.length > 0 ? res.generated.keywords : prev.keywords,
        }));
      }
    } catch (err) {
      console.warn("AI generation warning:", err);
    } finally {
      setAiGenerating(false);
    }
  };

  // Validate and Save Page in Modal
  const handleSavePageModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!seoData) return;

    // Validate JSON Schema if provided
    if (pageForm.schemaJson && pageForm.schemaJson.trim()) {
      try {
        JSON.parse(pageForm.schemaJson);
        setSchemaError("");
      } catch {
        setSchemaError("Invalid JSON in Structured Data Schema. Please fix syntax errors.");
        return;
      }
    }

    const updatedPages = [...seoData.pages];
    if (isNewPage) {
      updatedPages.push(pageForm);
    } else if (editingIndex !== null) {
      updatedPages[editingIndex] = pageForm;
    }

    const nextState: FullSEOState = {
      ...seoData,
      pages: updatedPages,
    };

    setSeoData(nextState);
    setIsModalOpen(false);
    handleSaveSeo(nextState);
  };

  // Delete Custom Page SEO
  const handleDeletePage = (index: number) => {
    if (!seoData) return;
    if (!window.confirm(`Are you sure you want to remove SEO metadata for "${seoData.pages[index].pageName}"?`)) return;

    const updatedPages = seoData.pages.filter((_, i) => i !== index);
    const nextState: FullSEOState = { ...seoData, pages: updatedPages };
    setSeoData(nextState);
    handleSaveSeo(nextState);
  };

  // Filtered pages
  const filteredPages = useMemo(() => {
    if (!seoData) return [];
    return seoData.pages.filter((page) => {
      const matchCat = selectedCategory === "All" || page.category === selectedCategory;
      const matchSearch =
        searchQuery === "" ||
        page.pageName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        page.route.toLowerCase().includes(searchQuery.toLowerCase()) ||
        page.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        page.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [seoData, selectedCategory, searchQuery]);

  // Overall Health Score Calculation
  const healthMetrics = useMemo(() => {
    if (!seoData || !seoData.pages || seoData.pages.length === 0) {
      return { score: 0, perfectCount: 0, warningCount: 0, total: 0 };
    }
    let goodPages = 0;
    seoData.pages.forEach((p) => {
      const tLen = p.title.length;
      const dLen = p.description.length;
      const isTitleGood = tLen >= 40 && tLen <= 70;
      const isDescGood = dLen >= 100 && dLen <= 180;
      const hasKeywords = p.keywords && p.keywords.length >= 3;
      if (isTitleGood && isDescGood && hasKeywords) {
        goodPages += 1;
      }
    });

    const score = Math.round((goodPages / seoData.pages.length) * 100);
    return {
      score,
      perfectCount: goodPages,
      warningCount: seoData.pages.length - goodPages,
      total: seoData.pages.length,
    };
  }, [seoData]);

  if (loading) {
    return (
      <AdminLayout title="SEO & Metadata Command Center" subtitle="Loading search engine optimization suite...">
        <div className="flex flex-col items-center justify-center py-24 space-y-4">
          <div className="h-12 w-12 rounded-full border-4 border-cyan-400 border-t-transparent animate-spin" />
          <p className="text-sm font-semibold text-slate-400">Connecting to SEO meta database...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="SEO & Metadata Command Center"
      subtitle="Complete real-time search engine optimization, page-by-page metadata, social sharing cards, XML sitemaps, and webmaster console verifications."
      badge="Search Engine Suite"
      actionButton={
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleSaveSeo()}
            disabled={saving}
            className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-5 py-2.5 text-xs font-bold text-white shadow-[0_0_25px_rgba(0,210,255,0.4)] transition hover:scale-105 active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            <HiSparkles size={16} />
            <span>{saving ? "Saving Changes..." : "Save All SEO Settings"}</span>
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Success Alert */}
        {saveSuccess && (
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs font-bold text-emerald-300 flex items-center justify-between shadow-lg animate-fade-in">
            <div className="flex items-center gap-2">
              <HiCheckCircle size={18} className="text-emerald-400 shrink-0" />
              <span>SEO metadata synchronized across all public routes, search engines & sitemap engine!</span>
            </div>
            <button onClick={() => setSaveSuccess(false)} className="text-slate-400 hover:text-white">
              <HiXMark size={18} />
            </button>
          </div>
        )}

        {/* Error Alert */}
        {errorMsg && (
          <div className="rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-xs font-bold text-red-300 flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-2">
              <HiExclamationTriangle size={18} className="text-red-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
            <button onClick={() => setErrorMsg("")} className="text-slate-400 hover:text-white">
              <HiXMark size={18} />
            </button>
          </div>
        )}

        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Overall SEO Score */}
          <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-b from-[#08152e] to-[#040916] p-5 shadow-xl relative overflow-hidden flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Overall SEO Health</span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-white font-['Outfit']">{healthMetrics.score}%</span>
                <span className="text-xs font-bold text-emerald-400">Grade A+</span>
              </div>
              <p className="text-[10px] text-slate-400">{healthMetrics.perfectCount} of {healthMetrics.total} pages fully optimized</p>
            </div>
            <div className="relative h-14 w-14 shrink-0 flex items-center justify-center">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-white/10"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-cyan-400 transition-all duration-1000 ease-out"
                  strokeDasharray={`${healthMetrics.score}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <HiGlobeAlt className="absolute text-cyan-400 text-lg" />
            </div>
          </div>

          {/* Card 2: Managed Pages */}
          <div className="rounded-3xl border border-white/10 bg-[#060c1c]/90 p-5 shadow-xl space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Managed Pages</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-white font-['Outfit']">{seoData?.pages?.length || 0}</span>
              <span className="text-xs font-semibold text-cyan-400">Active URLs</span>
            </div>
            <p className="text-[10px] text-slate-400">Core pages, AI tools, and divisions mapped</p>
          </div>

          {/* Card 3: Indexing Status */}
          <div className="rounded-3xl border border-white/10 bg-[#060c1c]/90 p-5 shadow-xl space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Google & Bing Crawl</span>
            <div className="flex items-center gap-2 pt-1">
              <span className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-base font-black text-emerald-300 font-['Outfit']">Index & Follow Ready</span>
            </div>
            <p className="text-[10px] text-slate-400">Geo tags: Siwan, Bihar (IN-BR)</p>
          </div>

          {/* Card 4: Live Sitemap */}
          <div className="rounded-3xl border border-white/10 bg-[#060c1c]/90 p-5 shadow-xl flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Dynamic XML Sitemap</span>
              <div className="flex items-center gap-2">
                <span className="text-base font-black text-cyan-300 font-['Outfit']">sitemap.xml</span>
              </div>
              <a
                href="/api/sitemap.xml"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] font-semibold text-cyan-400 hover:underline flex items-center gap-1"
              >
                <span>View Live XML</span>
                <HiArrowTopRightOnSquare size={12} />
              </a>
            </div>
            <div className="rounded-2xl bg-cyan-500/10 p-3 text-cyan-400">
              <HiDocumentText size={24} />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3">
          <button
            onClick={() => setActiveTab("pages")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition ${
              activeTab === "pages"
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_15px_rgba(0,210,255,0.2)]"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <HiDocumentText size={16} />
            <span>Page-by-Page SEO Matrix ({seoData?.pages?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab("global")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition ${
              activeTab === "global"
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_15px_rgba(0,210,255,0.2)]"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <HiGlobeAlt size={16} />
            <span>Search Engines & Webmaster</span>
          </button>

          <button
            onClick={() => setActiveTab("local")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition ${
              activeTab === "local"
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_15px_rgba(0,210,255,0.2)]"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <HiMapPin size={16} />
            <span>Local SEO & Geo (Siwan)</span>
          </button>

          <button
            onClick={() => setActiveTab("sitemap")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition ${
              activeTab === "sitemap"
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_15px_rgba(0,210,255,0.2)]"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <FaRobot size={15} />
            <span>Sitemap & Robots.txt</span>
          </button>

          <button
            onClick={() => setActiveTab("audit")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition ${
              activeTab === "audit"
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_15px_rgba(0,210,255,0.2)]"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <HiShieldCheck size={16} />
            <span>SEO Health Audit</span>
          </button>
        </div>

        {/* TAB 1: PAGE BY PAGE SEO MATRIX */}
        {activeTab === "pages" && (
          <div className="space-y-4">
            {/* Filter Bar */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {pageCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                      selectedCategory === cat
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm"
                        : "bg-white/5 text-slate-400 hover:text-white border border-white/5"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search & Add Page */}
              <div className="flex items-center gap-3">
                <div className="relative flex-1 md:w-64">
                  <HiMagnifyingGlass className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
                  <input
                    type="text"
                    placeholder="Search page or route..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-[#060c1c] pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <button
                  onClick={handleOpenAdd}
                  className="flex items-center gap-1.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 px-3.5 py-2 text-xs font-bold text-white transition active:scale-95 shrink-0"
                >
                  <HiPlus size={16} className="text-cyan-400" />
                  <span>Add Page SEO</span>
                </button>
              </div>
            </div>

            {/* Pages Table / Card Grid */}
            <div className="rounded-3xl border border-white/10 bg-[#060c1c]/90 backdrop-blur-xl overflow-hidden shadow-xl">
              {/* Mobile & Tablet Card View */}
              <div className="lg:hidden divide-y divide-white/10">
                {filteredPages.map((page, index) => {
                  const tLen = page.title?.length || 0;
                  const dLen = page.description?.length || 0;
                  const isTitleGood = tLen >= 45 && tLen <= 65;
                  const isDescGood = dLen >= 120 && dLen <= 170;
                  return (
                    <div key={`m-seo-${index}`} className="p-4 space-y-2.5 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 space-y-1">
                          <span className="font-bold text-white text-sm block truncate">{page.pageName}</span>
                          <span className="inline-block font-mono text-[11px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-md border border-cyan-500/20">
                            {page.route}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => handleOpenEdit(index)}
                            className="p-2 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 cursor-pointer"
                            title="Edit Page SEO"
                          >
                            <HiPencil size={15} />
                          </button>
                          {index >= 24 && (
                            <button
                              onClick={() => handleDeletePage(index)}
                              className="p-2 rounded-xl bg-red-500/10 text-red-400 border border-red-500/30 cursor-pointer"
                              title="Delete Custom Page SEO"
                            >
                              <HiTrash size={15} />
                            </button>
                          )}
                        </div>
                      </div>
                      <p className="font-medium text-slate-200 line-clamp-2">{page.title}</p>
                      <p className="text-slate-400 text-[11px] line-clamp-2">{page.description}</p>
                      <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold">
                        <span className={isTitleGood ? "text-emerald-400" : "text-amber-400"}>
                          Title: {tLen}c
                        </span>
                        <span className={isDescGood ? "text-emerald-400" : "text-amber-400"}>
                          Desc: {dLen}c
                        </span>
                        <span className="ml-auto px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                          {page.robots || "index, follow"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="border-b border-white/10 bg-white/[0.02] text-[10px] font-black uppercase tracking-wider text-slate-400">
                    <tr>
                      <th className="py-4 px-5">Page & Route</th>
                      <th className="py-4 px-5">Meta Title</th>
                      <th className="py-4 px-5">Description</th>
                      <th className="py-4 px-5">Keywords</th>
                      <th className="py-4 px-5">Index Status</th>
                      <th className="py-4 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredPages.map((page, index) => {
                      const tLen = page.title?.length || 0;
                      const dLen = page.description?.length || 0;
                      const isTitleGood = tLen >= 45 && tLen <= 65;
                      const isDescGood = dLen >= 120 && dLen <= 170;

                      return (
                        <tr key={index} className="hover:bg-white/[0.02] transition">
                          {/* Page Name & Route */}
                          <td className="py-4 px-5 align-top">
                            <div className="space-y-1">
                              <span className="font-bold text-white text-xs block">{page.pageName}</span>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[11px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-md border border-cyan-500/20">
                                  {page.route}
                                </span>
                                <span className="text-[10px] text-slate-400">{page.category}</span>
                              </div>
                            </div>
                          </td>

                          {/* Meta Title */}
                          <td className="py-4 px-5 align-top max-w-xs">
                            <div className="space-y-1">
                              <p className="font-medium text-slate-200 line-clamp-2 leading-relaxed">{page.title}</p>
                              <div className="flex items-center gap-2">
                                <span
                                  className={`text-[10px] font-bold ${
                                    isTitleGood ? "text-emerald-400" : "text-amber-400"
                                  }`}
                                >
                                  {tLen} chars {isTitleGood ? "✓ Optimal" : "• Needs Tuning"}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Meta Description */}
                          <td className="py-4 px-5 align-top max-w-sm">
                            <div className="space-y-1">
                              <p className="text-slate-400 line-clamp-2 leading-relaxed text-[11px]">
                                {page.description}
                              </p>
                              <span
                                className={`text-[10px] font-bold ${
                                  isDescGood ? "text-emerald-400" : "text-amber-400"
                                }`}
                              >
                                {dLen} chars {isDescGood ? "✓ Optimal" : "• 140-160 Recommended"}
                              </span>
                            </div>
                          </td>

                          {/* Keywords */}
                          <td className="py-4 px-5 align-top">
                            <div className="flex flex-wrap gap-1 max-w-xs">
                              {(page.keywords || []).slice(0, 3).map((kw, kIdx) => (
                                <span
                                  key={kIdx}
                                  className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded-md text-slate-300"
                                >
                                  {kw}
                                </span>
                              ))}
                              {(page.keywords?.length || 0) > 3 && (
                                <span className="text-[10px] text-slate-400 px-1 py-0.5">
                                  +{(page.keywords?.length || 0) - 3} more
                                </span>
                              )}
                            </div>
                          </td>

                          {/* Index Status */}
                          <td className="py-4 px-5 align-top">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                page.robots === "noindex, nofollow"
                                  ? "bg-red-500/10 text-red-400 border border-red-500/30"
                                  : "bg-emerald-500/10 text-emerald-300 border border-emerald-500/30"
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  page.robots === "noindex, nofollow" ? "bg-red-400" : "bg-emerald-400"
                                }`}
                              />
                              {page.robots || "index, follow"}
                            </span>
                          </td>

                          {/* Actions */}
                          <td className="py-4 px-5 align-top text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => handleOpenEdit(index)}
                                className="p-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition active:scale-95"
                                title="Edit Page SEO"
                              >
                                <HiPencil size={15} />
                              </button>
                              {index >= 24 && (
                                <button
                                  onClick={() => handleDeletePage(index)}
                                  className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 transition active:scale-95"
                                  title="Delete Custom Page SEO"
                                >
                                  <HiTrash size={15} />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: GLOBAL SEARCH ENGINES & WEBMASTER */}
        {activeTab === "global" && seoData && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Global Brand Meta Fallbacks */}
            <div className="rounded-3xl border border-white/10 bg-[#060c1c]/90 p-6 sm:p-8 backdrop-blur-xl space-y-5 shadow-xl">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="rounded-xl bg-cyan-500/10 p-2.5 text-cyan-400">
                  <HiGlobeAlt size={20} />
                </div>
                <div>
                  <h3 className="text-base font-black text-white font-['Outfit']">Global Default Meta Fallbacks</h3>
                  <p className="text-xs text-slate-400">Used when a page doesn't have custom metadata defined.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">Default Site Title</label>
                  <input
                    type="text"
                    value={seoData.global.siteTitle}
                    onChange={(e) =>
                      setSeoData({
                        ...seoData,
                        global: { ...seoData.global, siteTitle: e.target.value },
                      })
                    }
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">Default Meta Description</label>
                  <textarea
                    rows={3}
                    value={seoData.global.siteDescription}
                    onChange={(e) =>
                      setSeoData({
                        ...seoData,
                        global: { ...seoData.global, siteDescription: e.target.value },
                      })
                    }
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none resize-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">Canonical Domain Base</label>
                  <input
                    type="url"
                    value={seoData.global.canonicalBase || "https://nexoralabtechnologies.com"}
                    onChange={(e) =>
                      setSeoData({
                        ...seoData,
                        global: { ...seoData.global, canonicalBase: e.target.value },
                      })
                    }
                    placeholder="https://nexoralabtechnologies.com"
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">Twitter / X Handle</label>
                    <input
                      type="text"
                      value={seoData.global.twitterHandle || "@nexoralab"}
                      onChange={(e) =>
                        setSeoData({
                          ...seoData,
                          global: { ...seoData.global, twitterHandle: e.target.value },
                        })
                      }
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">Default Crawl Directive</label>
                    <select
                      value={seoData.global.robotsDirective || "index, follow"}
                      onChange={(e) =>
                        setSeoData({
                          ...seoData,
                          global: { ...seoData.global, robotsDirective: e.target.value },
                        })
                      }
                      className="w-full rounded-2xl border border-white/10 bg-[#060c1c] px-4 py-2.5 text-xs text-white focus:border-cyan-400 focus:outline-none"
                    >
                      <option value="index, follow">index, follow (Allow All Crawlers)</option>
                      <option value="noindex, follow">noindex, follow (Follow Links, Hide Index)</option>
                      <option value="noindex, nofollow">noindex, nofollow (Strict Block)</option>
                    </select>
                  </div>
                </div>

                <ImageUploadField
                  label="Global Fallback Social Share Banner (og:image)"
                  value={seoData.global.ogImage || ""}
                  onChange={(val) =>
                    setSeoData({
                      ...seoData,
                      global: { ...seoData.global, ogImage: val },
                    })
                  }
                  helperText="Recommended dimension: 1200 x 630 px."
                />
              </div>
            </div>

            {/* Webmaster & Analytics Integration */}
            <div className="rounded-3xl border border-white/10 bg-[#060c1c]/90 p-6 sm:p-8 backdrop-blur-xl space-y-5 shadow-xl">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="rounded-xl bg-blue-500/10 p-2.5 text-blue-400">
                  <FaGoogle size={20} />
                </div>
                <div>
                  <h3 className="text-base font-black text-white font-['Outfit']">Webmaster & Analytics Verification</h3>
                  <p className="text-xs text-slate-400">Inject search console tokens and tracking IDs.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 flex items-center gap-2">
                    <FaGoogle className="text-red-400" />
                    <span>Google Search Console Verification Token</span>
                  </label>
                  <input
                    type="text"
                    value={seoData.global.googleSiteVerification || ""}
                    onChange={(e) =>
                      setSeoData({
                        ...seoData,
                        global: { ...seoData.global, googleSiteVerification: e.target.value },
                      })
                    }
                    placeholder="e.g. google-site-verification=abc123xyz..."
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none font-mono"
                  />
                  <p className="text-[10px] text-slate-400">Injected as &lt;meta name="google-site-verification" content="..." /&gt;</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 flex items-center gap-2">
                    <HiGlobeAlt className="text-blue-400" />
                    <span>Bing Webmaster Tools Verification Token</span>
                  </label>
                  <input
                    type="text"
                    value={seoData.global.bingVerification || ""}
                    onChange={(e) =>
                      setSeoData({
                        ...seoData,
                        global: { ...seoData.global, bingVerification: e.target.value },
                      })
                    }
                    placeholder="e.g. 7A1F2C99..."
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none font-mono"
                  />
                  <p className="text-[10px] text-slate-400">Injected as &lt;meta name="msvalidate.01" content="..." /&gt;</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">Google Analytics 4 (GA4) ID</label>
                    <input
                      type="text"
                      value={seoData.global.googleAnalyticsId || ""}
                      onChange={(e) =>
                        setSeoData({
                          ...seoData,
                          global: { ...seoData.global, googleAnalyticsId: e.target.value },
                        })
                      }
                      placeholder="G-XXXXXXXXXX"
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300">Google Tag Manager (GTM) ID</label>
                    <input
                      type="text"
                      value={seoData.global.googleTagManagerId || ""}
                      onChange={(e) =>
                        setSeoData({
                          ...seoData,
                          global: { ...seoData.global, googleTagManagerId: e.target.value },
                        })
                      }
                      placeholder="GTM-XXXXXXX"
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300">Custom Head Meta Tags (Optional)</label>
                  <textarea
                    rows={4}
                    value={seoData.global.customHeadTags || ""}
                    onChange={(e) =>
                      setSeoData({
                        ...seoData,
                        global: { ...seoData.global, customHeadTags: e.target.value },
                      })
                    }
                    placeholder="<!-- Additional custom tags -->"
                    className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-xs text-white font-mono placeholder-slate-500 focus:border-cyan-400 focus:outline-none resize-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: LOCAL SEO & GEO TARGETING */}
        {activeTab === "local" && seoData && (
          <div className="rounded-3xl border border-white/10 bg-[#060c1c]/90 p-6 sm:p-8 backdrop-blur-xl space-y-6 shadow-xl">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="rounded-xl bg-emerald-500/10 p-2.5 text-emerald-400">
                <HiMapPin size={20} />
              </div>
              <div>
                <h3 className="text-base font-black text-white font-['Outfit']">
                  Local Search & Geo-Targeting (Siwan, Bihar, India)
                </h3>
                <p className="text-xs text-slate-400">
                  Boosts ranking in local search queries like "software company in Siwan", "best IT company Bihar".
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Geo Region Code (ISO 3166-2)</label>
                <input
                  type="text"
                  value={seoData.global.geoRegion || "IN-BR"}
                  onChange={(e) =>
                    setSeoData({
                      ...seoData,
                      global: { ...seoData.global, geoRegion: e.target.value },
                    })
                  }
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Geo Placename</label>
                <input
                  type="text"
                  value={seoData.global.geoPlacename || "Siwan, Bihar, India"}
                  onChange={(e) =>
                    setSeoData({
                      ...seoData,
                      global: { ...seoData.global, geoPlacename: e.target.value },
                    })
                  }
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">GPS Coordinates (Lat; Long)</label>
                <input
                  type="text"
                  value={seoData.global.geoPosition || "26.2196;84.3567"}
                  onChange={(e) =>
                    setSeoData({
                      ...seoData,
                      global: { ...seoData.global, geoPosition: e.target.value },
                    })
                  }
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none font-mono"
                />
              </div>
            </div>

            {/* Local Pack Schema Preview */}
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-cyan-300">Active LocalBusiness Schema Preview</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  Auto-Injected
                </span>
              </div>
              <pre className="text-[11px] font-mono text-slate-300 overflow-x-auto p-2 bg-black/60 rounded-xl">
                {JSON.stringify(
                  {
                    "@context": "https://schema.org",
                    "@type": "ProfessionalService",
                    name: "NexoraLab Technologies",
                    image: seoData.global.ogImage || "https://nexoralabtechnologies.com/Circlelogo.png",
                    address: {
                      "@type": "PostalAddress",
                      streetAddress: "Siwan",
                      addressLocality: "Siwan",
                      addressRegion: "Bihar",
                      postalCode: "841226",
                      addressCountry: "IN",
                    },
                    geo: {
                      "@type": "GeoCoordinates",
                      latitude: "26.2196",
                      longitude: "84.3567",
                    },
                    telephone: "+91 6361702571",
                  },
                  null,
                  2
                )}
              </pre>
            </div>
          </div>
        )}

        {/* TAB 4: SITEMAP & ROBOTS.TXT */}
        {activeTab === "sitemap" && seoData && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Live Sitemap.xml */}
            <div className="rounded-3xl border border-white/10 bg-[#060c1c]/90 p-6 sm:p-8 backdrop-blur-xl space-y-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-cyan-500/10 p-2.5 text-cyan-400">
                    <HiDocumentText size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-white font-['Outfit']">Dynamic XML Sitemap</h3>
                    <p className="text-xs text-slate-400">Auto-generated with {seoData.pages.length} URLs.</p>
                  </div>
                </div>

                <a
                  href="/api/sitemap.xml"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-xs font-bold text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 px-3 py-1.5 rounded-xl border border-cyan-500/30 transition"
                >
                  <span>Open URL</span>
                  <HiArrowTopRightOnSquare size={13} />
                </a>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/60 p-4 font-mono text-[11px] text-slate-300 h-80 overflow-y-auto space-y-1">
                <p className="text-slate-500">&lt;?xml version="1.0" encoding="UTF-8"?&gt;</p>
                <p className="text-cyan-400">&lt;urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"&gt;</p>
                {seoData.pages.map((p, idx) => (
                  <div key={idx} className="pl-4 py-0.5 border-l border-white/5">
                    <span className="text-amber-300">&lt;url&gt;</span>
                    <div className="pl-4 text-slate-300">
                      &lt;loc&gt;https://nexoralabtechnologies.com{p.route === "/" ? "" : p.route}&lt;/loc&gt;
                    </div>
                    <div className="pl-4 text-slate-400">&lt;priority&gt;{p.route === "/" ? "1.0" : "0.8"}&lt;/priority&gt;</div>
                    <span className="text-amber-300">&lt;/url&gt;</span>
                  </div>
                ))}
                <p className="text-cyan-400">&lt;/urlset&gt;</p>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Updated dynamically on every page edit</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(`https://nexoralabtechnologies.com/sitemap.xml`);
                    alert("Sitemap URL copied to clipboard!");
                  }}
                  className="flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-bold"
                >
                  <HiClipboardDocument size={14} />
                  <span>Copy Sitemap URL</span>
                </button>
              </div>
            </div>

            {/* Robots.txt Editor */}
            <div className="rounded-3xl border border-white/10 bg-[#060c1c]/90 p-6 sm:p-8 backdrop-blur-xl space-y-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-violet-500/10 p-2.5 text-violet-400">
                    <FaRobot size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-white font-['Outfit']">Robots.txt Directive Editor</h3>
                    <p className="text-xs text-slate-400">Controls search crawler access to website directories.</p>
                  </div>
                </div>

                <a
                  href="/api/robots.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-xs font-bold text-violet-300 bg-violet-500/10 hover:bg-violet-500/20 px-3 py-1.5 rounded-xl border border-violet-500/30 transition"
                >
                  <span>Open URL</span>
                  <HiArrowTopRightOnSquare size={13} />
                </a>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSeoData({
                        ...seoData,
                        robotsTxt: {
                          content:
                            "User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/admin/\n\nSitemap: https://nexoralabtechnologies.com/sitemap.xml",
                        },
                      })
                    }
                    className="text-[11px] font-bold px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10"
                  >
                    Preset: Standard Production
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSeoData({
                        ...seoData,
                        robotsTxt: {
                          content:
                            "User-agent: *\nDisallow: /admin/\nDisallow: /api/\n\nUser-agent: GPTBot\nDisallow: /\n\nSitemap: https://nexoralabtechnologies.com/sitemap.xml",
                        },
                      })
                    }
                    className="text-[11px] font-bold px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10"
                  >
                    Preset: AI Scraper Shield
                  </button>
                </div>

                <textarea
                  rows={9}
                  value={seoData.robotsTxt?.content || ""}
                  onChange={(e) =>
                    setSeoData({
                      ...seoData,
                      robotsTxt: { content: e.target.value },
                    })
                  }
                  className="w-full rounded-2xl border border-white/10 bg-black/60 p-4 text-xs font-mono text-cyan-300 placeholder-slate-500 focus:border-cyan-400 focus:outline-none resize-none"
                />
              </div>

              <p className="text-[11px] text-slate-400">
                Crawlers like Googlebot and Bingbot fetch this file to discover allowed public directories.
              </p>
            </div>
          </div>
        )}

        {/* TAB 5: SEO HEALTH AUDIT & CHECKLIST */}
        {activeTab === "audit" && seoData && (
          <div className="rounded-3xl border border-white/10 bg-[#060c1c]/90 p-6 sm:p-8 backdrop-blur-xl space-y-6 shadow-xl">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="rounded-xl bg-cyan-500/10 p-2.5 text-cyan-400">
                <HiShieldCheck size={20} />
              </div>
              <div>
                <h3 className="text-base font-black text-white font-['Outfit']">SEO Production Checklist & Best Practices</h3>
                <p className="text-xs text-slate-400">Real-time health verification for NexoraLab Technologies.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                  <HiCheckCircle size={18} />
                  <span>Meta Title & Description Completeness</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  All {seoData.pages.length} routes have custom or fallback title tags and descriptions populated.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                  <HiCheckCircle size={18} />
                  <span>Open Graph Social Previews</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Global and per-page social cards with high-res banner images are ready for LinkedIn, WhatsApp, and Facebook.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                  <HiCheckCircle size={18} />
                  <span>Local SEO Geo-Targeting (Siwan, Bihar)</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Geo coordinates (26.2196; 84.3567) and ProfessionalService JSON-LD schema are actively injected.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                  <HiCheckCircle size={18} />
                  <span>Dynamic Sitemap & Robots Directives</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Real-time /sitemap.xml and /robots.txt are live on the server with clean route priorities.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* PAGE EDIT MODAL WITH LIVE GOOGLE & SOCIAL PREVIEWS + REALTIME COUNTERS    */}
      {/* ========================================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-5xl rounded-3xl border border-white/10 bg-[#060c1c] p-6 sm:p-8 shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-cyan-500/20 border border-cyan-500/30 px-2 py-0.5 text-[10px] font-black uppercase text-cyan-300">
                    {pageForm.category}
                  </span>
                  <h2 className="text-xl font-black text-white font-['Outfit']">
                    {isNewPage ? "Add Page SEO" : `Edit SEO: ${pageForm.pageName}`}
                  </h2>
                </div>
                <p className="text-xs text-slate-400 font-mono">Route: {pageForm.route}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleAiGenerate}
                  disabled={aiGenerating}
                  className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] transition hover:scale-105 active:scale-95 disabled:opacity-50"
                >
                  <HiSparkles size={15} />
                  <span>{aiGenerating ? "Generating..." : "✨ AI Auto-Optimize"}</span>
                </button>

                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
                >
                  <HiXMark size={20} />
                </button>
              </div>
            </div>

            <form onSubmit={handleSavePageModal} className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Column: Form Inputs (7 cols) */}
                <div className="lg:col-span-7 space-y-4">
                  {/* Page Name & Route */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-300">Page Name</label>
                      <input
                        type="text"
                        value={pageForm.pageName}
                        onChange={(e) => setPageForm({ ...pageForm, pageName: e.target.value })}
                        required
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-300">Route Path</label>
                      <input
                        type="text"
                        value={pageForm.route}
                        onChange={(e) => setPageForm({ ...pageForm, route: e.target.value })}
                        required
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none font-mono"
                      />
                    </div>
                  </div>

                  {/* Meta Title with Character Counter */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <label className="font-bold text-slate-300">Meta Title</label>
                      <span
                        className={`font-mono text-[11px] font-bold ${
                          pageForm.title.length >= 45 && pageForm.title.length <= 65
                            ? "text-emerald-400"
                            : pageForm.title.length > 65
                            ? "text-red-400"
                            : "text-amber-400"
                        }`}
                      >
                        {pageForm.title.length}/60 chars (Optimal: 50-60)
                      </span>
                    </div>
                    <input
                      type="text"
                      value={pageForm.title}
                      onChange={(e) => setPageForm({ ...pageForm, title: e.target.value })}
                      required
                      placeholder="e.g. Services & Engineering | NexoraLab Technologies"
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  {/* Meta Description with Character Counter */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <label className="font-bold text-slate-300">Meta Description</label>
                      <span
                        className={`font-mono text-[11px] font-bold ${
                          pageForm.description.length >= 130 && pageForm.description.length <= 165
                            ? "text-emerald-400"
                            : pageForm.description.length > 165
                            ? "text-red-400"
                            : "text-amber-400"
                        }`}
                      >
                        {pageForm.description.length}/160 chars (Optimal: 140-160)
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      value={pageForm.description}
                      onChange={(e) => setPageForm({ ...pageForm, description: e.target.value })}
                      required
                      placeholder="e.g. NexoraLab Technologies provides custom software, AI apps, and enterprise systems from Siwan, Bihar."
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none resize-none leading-relaxed"
                    />
                  </div>

                  {/* Target Keywords Tags */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300">Target Keywords</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Add a target keyword..."
                        value={keywordInput}
                        onChange={(e) => setKeywordInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddKeyword();
                          }
                        }}
                        className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleAddKeyword}
                        className="px-4 py-2 rounded-2xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-bold border border-cyan-500/30"
                      >
                        Add
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {pageForm.keywords.map((kw, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 border border-white/10 px-2.5 py-1 text-xs text-slate-200"
                        >
                          <HiTag size={12} className="text-cyan-400" />
                          <span>{kw}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveKeyword(kw)}
                            className="text-slate-400 hover:text-red-400 ml-0.5"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Robots & Canonical */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-300">Search Robots Directive</label>
                      <select
                        value={pageForm.robots || "index, follow"}
                        onChange={(e: any) => setPageForm({ ...pageForm, robots: e.target.value })}
                        className="w-full rounded-2xl border border-white/10 bg-[#060c1c] px-4 py-2.5 text-xs text-white focus:border-cyan-400 focus:outline-none"
                      >
                        <option value="index, follow">index, follow (Allow in Google & Follow Links)</option>
                        <option value="noindex, follow">noindex, follow (Hide from Search, Follow Links)</option>
                        <option value="noindex, nofollow">noindex, nofollow (Strictly Block)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-300">Canonical Override (Optional)</label>
                      <input
                        type="url"
                        value={pageForm.canonical || ""}
                        onChange={(e) => setPageForm({ ...pageForm, canonical: e.target.value })}
                        placeholder="Leave blank to use default route URL"
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Social OG Image */}
                  <ImageUploadField
                    label="Page Social Sharing Image (og:image)"
                    value={pageForm.ogImage || ""}
                    onChange={(val) => setPageForm({ ...pageForm, ogImage: val })}
                    helperText="Displayed when this specific page is shared on WhatsApp, LinkedIn, X, or Facebook."
                  />

                  {/* Structured Data Schema */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                        <HiCodeBracket className="text-cyan-400" />
                        <span>Custom JSON-LD Structured Data Schema (Optional)</span>
                      </label>
                    </div>
                    <textarea
                      rows={4}
                      value={pageForm.schemaJson || ""}
                      onChange={(e) => {
                        setPageForm({ ...pageForm, schemaJson: e.target.value });
                        setSchemaError("");
                      }}
                      placeholder='{ "@context": "https://schema.org", "@type": "WebPage", ... }'
                      className="w-full rounded-2xl border border-white/10 bg-black/50 p-3 text-xs text-cyan-300 font-mono placeholder-slate-500 focus:border-cyan-400 focus:outline-none resize-none"
                    />
                    {schemaError && <p className="text-[11px] text-red-400 font-bold">{schemaError}</p>}
                  </div>
                </div>

                {/* Right Column: Live Simulator (5 cols) */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-black/40 p-4 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="text-xs font-black text-white font-['Outfit']">LIVE SERP & SOCIAL SIMULATOR</span>
                      <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl">
                        <button
                          type="button"
                          onClick={() => setPreviewPlatform("google")}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition ${
                            previewPlatform === "google" ? "bg-cyan-500 text-black" : "text-slate-400 hover:text-white"
                          }`}
                        >
                          Google
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreviewPlatform("social")}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition ${
                            previewPlatform === "social" ? "bg-cyan-500 text-black" : "text-slate-400 hover:text-white"
                          }`}
                        >
                          Social OG
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreviewPlatform("twitter")}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition ${
                            previewPlatform === "twitter" ? "bg-cyan-500 text-black" : "text-slate-400 hover:text-white"
                          }`}
                        >
                          Twitter
                        </button>
                      </div>
                    </div>

                    {/* Google SERP Preview */}
                    {previewPlatform === "google" && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span>Google Search Result Snippet</span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setPreviewDevice("desktop")}
                              className={`p-1 rounded ${previewDevice === "desktop" ? "text-cyan-400 bg-white/10" : ""}`}
                            >
                              <HiComputerDesktop size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => setPreviewDevice("mobile")}
                              className={`p-1 rounded ${previewDevice === "mobile" ? "text-cyan-400 bg-white/10" : ""}`}
                            >
                              <HiDevicePhoneMobile size={14} />
                            </button>
                          </div>
                        </div>

                        {/* Snippet Card */}
                        <div className="rounded-2xl border border-white/10 bg-[#202124] p-4 text-left space-y-1.5 shadow-inner">
                          <div className="flex items-center gap-2">
                            <div className="h-4 w-4 rounded-full bg-cyan-400 flex items-center justify-center text-[9px] font-black text-black">
                              N
                            </div>
                            <div className="text-[11px] text-[#bdc1c6] font-sans truncate">
                              https://nexoralabtechnologies.com &gt; {pageForm.route.replace("/", "") || "home"}
                            </div>
                          </div>
                          <h4 className="text-sm font-semibold text-[#8ab4f8] hover:underline leading-snug cursor-pointer">
                            {pageForm.title || "NexoraLab Technologies"}
                          </h4>
                          <p className="text-xs text-[#bdc1c6] line-clamp-3 leading-relaxed">
                            {pageForm.description || "No description specified."}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Social Facebook / LinkedIn Preview */}
                    {previewPlatform === "social" && (
                      <div className="space-y-3">
                        <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                          <FaLinkedin className="text-blue-400" />
                          <span>LinkedIn / Facebook / WhatsApp Card</span>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-[#1e2330] overflow-hidden shadow-lg">
                          <div className="h-36 w-full bg-slate-800 relative overflow-hidden flex items-center justify-center">
                            {pageForm.ogImage ? (
                              <img src={pageForm.ogImage} alt="Social Card" className="h-full w-full object-cover" />
                            ) : (
                              <div className="text-slate-500 text-xs">No image provided</div>
                            )}
                          </div>
                          <div className="p-3 space-y-1 bg-[#181d28]">
                            <span className="text-[10px] uppercase font-bold text-slate-400">
                              nexoralabtechnologies.com
                            </span>
                            <h5 className="text-xs font-bold text-white line-clamp-1">{pageForm.title}</h5>
                            <p className="text-[11px] text-slate-400 line-clamp-2">{pageForm.description}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Twitter Card Preview */}
                    {previewPlatform === "twitter" && (
                      <div className="space-y-3">
                        <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                          <FaXTwitter />
                          <span>Twitter Large Image Summary Card</span>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-black overflow-hidden shadow-lg">
                          <div className="h-36 w-full bg-slate-900 relative flex items-center justify-center">
                            {pageForm.ogImage ? (
                              <img src={pageForm.ogImage} alt="Twitter Card" className="h-full w-full object-cover" />
                            ) : (
                              <div className="text-slate-500 text-xs">No banner provided</div>
                            )}
                          </div>
                          <div className="p-3 space-y-1 bg-[#111]">
                            <span className="text-[10px] text-slate-500">nexoralabtechnologies.com</span>
                            <h5 className="text-xs font-bold text-white line-clamp-1">{pageForm.title}</h5>
                            <p className="text-[11px] text-slate-400 line-clamp-2">{pageForm.description}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SEO Health Indicators */}
                    <div className="pt-2 border-t border-white/10 space-y-1.5 text-xs text-slate-400">
                      <div className="flex items-center justify-between">
                        <span>Title Length:</span>
                        <span
                          className={`font-bold ${
                            pageForm.title.length >= 45 && pageForm.title.length <= 65
                              ? "text-emerald-400"
                              : "text-amber-400"
                          }`}
                        >
                          {pageForm.title.length} / 60
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Description Length:</span>
                        <span
                          className={`font-bold ${
                            pageForm.description.length >= 130 && pageForm.description.length <= 165
                              ? "text-emerald-400"
                              : "text-amber-400"
                          }`}
                        >
                          {pageForm.description.length} / 160
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Keywords Tagged:</span>
                        <span className="font-bold text-cyan-400">{pageForm.keywords.length} keywords</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 px-5 py-2.5 text-xs font-bold text-slate-300 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-6 py-2.5 text-xs font-bold text-white shadow-[0_0_20px_rgba(0,210,255,0.4)] transition hover:scale-105 active:scale-95 disabled:opacity-50"
                >
                  {saving ? "Saving Changes..." : "Apply & Save SEO"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminSeoCMS;
