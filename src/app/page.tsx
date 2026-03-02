"use client";

import { useState } from "react";

const TEMPLATES = [
  {
    id: "bold",
    name: "Bold",
    colors: { primary: "#FF4D4D", bg: "#0A0A0A", text: "#FFFFFF" },
    font: "Inter",
  },
  {
    id: "minimal",
    name: "Minimal",
    colors: { primary: "#2563EB", bg: "#FFFFFF", text: "#1F2937" },
    font: "Inter",
  },
  {
    id: "warm",
    name: "Warm",
    colors: { primary: "#D97706", bg: "#FFFBEB", text: "#451A03" },
    font: "Georgia",
  },
  {
    id: "dark",
    name: "Dark Pro",
    colors: { primary: "#10B981", bg: "#111827", text: "#F9FAFB" },
    font: "Inter",
  },
];

export default function Home() {
  const [step, setStep] = useState<"input" | "preview">("input");
  const [form, setForm] = useState({
    businessName: "",
    tagline: "",
    description: "",
    email: "",
  });
  const [selectedTemplate, setSelectedTemplate] = useState(0);

  const handleGenerate = () => {
    if (!form.businessName || !form.tagline) return;
    setStep("preview");
  };

  const template = TEMPLATES[selectedTemplate];

  return (
    <div style={{ fontFamily: template.font }} className="min-h-screen">
      {step === "input" && (
        <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: template.colors.bg, color: template.colors.text }}>
          <div className="max-w-lg w-full">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold mb-2">🧠 LandingPage.ai</h1>
              <p style={{ opacity: 0.7 }}>Describe your business, get a landing page in seconds</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Business Name *</label>
                <input
                  type="text"
                  value={form.businessName}
                  onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                  placeholder="My Awesome Startup"
                  className="w-full px-4 py-3 rounded-xl border"
                  style={{ 
                    backgroundColor: "transparent", 
                    borderColor: template.colors.text + "30",
                    color: template.colors.text 
                  }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Tagline *</label>
                <input
                  type="text"
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  placeholder="We help you do X"
                  className="w-full px-4 py-3 rounded-xl border"
                  style={{ 
                    backgroundColor: "transparent", 
                    borderColor: template.colors.text + "30",
                    color: template.colors.text 
                  }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Tell people what you do..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border resize-none"
                  style={{ 
                    backgroundColor: "transparent", 
                    borderColor: template.colors.text + "30",
                    color: template.colors.text 
                  }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Your Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl border"
                  style={{ 
                    backgroundColor: "transparent", 
                    borderColor: template.colors.text + "30",
                    color: template.colors.text 
                  }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Choose Style</label>
                <div className="grid grid-cols-4 gap-2">
                  {TEMPLATES.map((t, i) => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTemplate(i)}
                      className="p-2 rounded-lg text-xs font-medium transition-all"
                      style={{ 
                        backgroundColor: selectedTemplate === i ? t.colors.primary : "transparent",
                        border: `2px solid ${t.colors.primary}`,
                        color: selectedTemplate === i ? "#fff" : t.colors.text
                      }}
                    >
                      {t.name}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerate}
                className="w-full py-4 rounded-xl font-bold text-lg mt-6 transition-transform hover:scale-105"
                style={{ backgroundColor: template.colors.primary, color: "#fff" }}
              >
                Generate Landing Page →
              </button>
            </div>
          </div>
        </div>
      )}

      {step === "preview" && (
        <PreviewPage 
          template={template} 
          data={form} 
          onBack={() => setStep("input")}
        />
      )}
    </div>
  );
}

function PreviewPage({ template, data, onBack }: { template: typeof TEMPLATES[0], data: any, onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");

  return (
    <div className="min-h-screen" style={{ backgroundColor: template.colors.bg, color: template.colors.text }}>
      {/* Toolbar */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 border-b"
        style={{ 
          backgroundColor: template.colors.bg + "F0", 
          borderColor: template.colors.text + "20" 
        }}
      >
        <button onClick={onBack} className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium" style={{ backgroundColor: template.colors.text + "10" }}>
          ← Back
        </button>
        
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("preview")}
            className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all"
            style={{ 
              backgroundColor: activeTab === "preview" ? template.colors.primary : "transparent",
              color: activeTab === "preview" ? "#fff" : template.colors.text 
            }}
          >
            Preview
          </button>
          <button
            onClick={() => setActiveTab("code")}
            className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all"
            style={{ 
              backgroundColor: activeTab === "code" ? template.colors.primary : "transparent",
              color: activeTab === "code" ? "#fff" : template.colors.text 
            }}
          >
            Get Code
          </button>
        </div>

        <button className="px-4 py-1.5 rounded-lg text-sm font-medium text-white" style={{ backgroundColor: template.colors.primary }}>
          Download ↓
        </button>
      </div>

      {/* Content */}
      <div className="pt-20">
        {activeTab === "preview" ? (
          <div className="max-w-4xl mx-auto p-8">
            {/* Hero Section */}
            <div className="text-center py-20">
              <div className="inline-block px-3 py-1 rounded-full text-sm mb-6" style={{ backgroundColor: template.colors.primary + "20", color: template.colors.primary }}>
                {data.tagline}
              </div>
              <h1 className="text-5xl font-bold mb-6">{data.businessName}</h1>
              <p className="text-xl mb-8 max-w-2xl mx-auto" style={{ opacity: 0.8 }}>
                {data.description || "We help you build amazing things. Our mission is to deliver exceptional value to our customers."}
              </p>
              <div className="flex gap-4 justify-center">
                <button className="px-8 py-4 rounded-full font-semibold text-lg" style={{ backgroundColor: template.colors.primary, color: "#fff" }}>
                  Get Started
                </button>
                <button className="px-8 py-4 rounded-full font-semibold text-lg" style={{ border: `2px solid ${template.colors.text}30` }}>
                  Learn More
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-8 py-16">
              {[
                { title: "Fast", desc: "Lightning fast performance" },
                { title: "Secure", desc: "Enterprise-grade security" },
                { title: "Reliable", desc: "99.9% uptime guaranteed" },
              ].map((f, i) => (
                <div key={i} className="p-6 rounded-2xl" style={{ backgroundColor: template.colors.text + "08" }}>
                  <div className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center text-xl" style={{ backgroundColor: template.colors.primary }}>
                    ✓
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                  <p style={{ opacity: 0.7 }}>{f.desc}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center py-16">
              <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
              <p className="mb-8" style={{ opacity: 0.7 }}>Join thousands of happy customers today.</p>
              <button className="px-8 py-4 rounded-full font-semibold text-lg" style={{ backgroundColor: template.colors.primary, color: "#fff" }}>
                {data.email ? `Contact: ${data.email}` : "Get Started"}
              </button>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto p-8">
            <div className="p-6 rounded-2xl" style={{ backgroundColor: "#1e1e1e", color: "#d4d4d4" }}>
              <pre className="text-sm overflow-x-auto">
{`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${data.businessName}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: ${template.font}; background: ${template.colors.bg}; color: ${template.colors.text}; }
    .container { max-width: 900px; margin: 0 auto; padding: 40px 20px; }
    .hero { text-align: center; padding: 80px 0; }
    h1 { font-size: 3rem; margin-bottom: 16px; }
    .tagline { display: inline-block; padding: 8px 16px; border-radius: 999px; background: ${template.colors.primary}20; color: ${template.colors.primary}; margin-bottom: 24px; }
    .btn { display: inline-block; padding: 16px 32px; border-radius: 999px; text-decoration: none; font-weight: 600; }
    .btn-primary { background: ${template.colors.primary}; color: white; }
  </style>
</head>
<body>
  <div class="container">
    <div class="hero">
      <span class="tagline">${data.tagline}</span>
      <h1>${data.businessName}</h1>
      <p style="opacity: 0.8; margin-bottom: 32px;">${data.description || "We help you build amazing things."}</p>
      <a href="#" class="btn btn-primary">Get Started</a>
    </div>
  </div>
</body>
</html>`}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
