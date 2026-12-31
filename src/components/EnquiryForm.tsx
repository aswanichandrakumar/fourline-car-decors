"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import type { ServiceItem } from "@/lib/types";

interface EnquiryFormProps {
  services: ServiceItem[];
  sourcePage?: string;
  defaultInterest?: string;
}

export function EnquiryForm({
  services,
  sourcePage = "home",
  defaultInterest = "",
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [interest, setInterest] = useState(defaultInterest);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    enquiryId: number | null;
    whatsappUrl: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: name,
          phone,
          vehicle_model: vehicleModel,
          service_or_product: interest,
          message,
          source_page: sourcePage,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        enquiryId?: number | null;
        whatsappUrl?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit enquiry.");
      }
      setSuccessData({
        enquiryId: data.enquiryId ?? null,
        whatsappUrl: data.whatsappUrl || "https://wa.me/918667750732",
      });
      setName("");
      setPhone("");
      setVehicleModel("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="studio-card rounded-sm p-6 sm:p-8">
      <div className="mb-6">
        <span className="font-mono-spec text-[11px] tracking-[0.24em] uppercase text-[#8FCBFF]">
          Direct Showroom Desk
        </span>
        <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-white mt-2">
          Request a Custom Quote
        </h3>
        <p className="text-sm text-[#8994A5] mt-1.5">
          Share your vehicle model and customization requirements. Our Coimbatore team will confirm
          product availability, fitment options, and installation scheduling.
        </p>
      </div>

      {successData ? (
        <div className="rounded-sm border border-[#1769FF]/50 bg-[#080D17] p-6 space-y-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-6 w-6 text-[#8FCBFF] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-display text-lg font-medium text-white">
                Enquiry Recorded{successData.enquiryId ? ` (#${successData.enquiryId})` : ""}
              </h4>
              <p className="text-sm text-[#C4CCD6]/85 mt-1">
                Thank you for reaching out to 4 LINE CAR DECORS. For the fastest response and
                photos of compatible options, continue directly on WhatsApp.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={successData.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#1769FF] px-5 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase text-white shadow-[0_0_25px_rgba(23,105,255,0.45)] hover:bg-[#1769FF]/90"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Continue on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setSuccessData(null)}
              className="inline-flex items-center justify-center rounded-sm border border-[#C4CCD6]/25 px-5 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#C4CCD6] hover:text-white hover:border-[#8FCBFF]/50"
            >
              Send Another
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-sm border border-[#8FCBFF]/40 bg-[#1769FF]/15 px-4 py-3 text-xs text-white">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="enquiry-name"
                className="block font-mono-spec text-[11px] tracking-[0.18em] uppercase text-[#C4CCD6] mb-2"
              >
                Full Name *
              </label>
              <input
                id="enquiry-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-sm border border-[#C4CCD6]/20 bg-[#030509] px-4 py-3 text-sm text-white placeholder-[#8994A5]/60 focus:border-[#1769FF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-phone"
                className="block font-mono-spec text-[11px] tracking-[0.18em] uppercase text-[#C4CCD6] mb-2"
              >
                Phone / WhatsApp *
              </label>
              <input
                id="enquiry-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full rounded-sm border border-[#C4CCD6]/20 bg-[#030509] px-4 py-3 text-sm text-white placeholder-[#8994A5]/60 focus:border-[#1769FF] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="enquiry-vehicle"
                className="block font-mono-spec text-[11px] tracking-[0.18em] uppercase text-[#C4CCD6] mb-2"
              >
                Car Make &amp; Model
              </label>
              <input
                id="enquiry-vehicle"
                type="text"
                value={vehicleModel}
                onChange={(e) => setVehicleModel(e.target.value)}
                placeholder="e.g. Creta, Virtus, Fortuner, 911"
                className="w-full rounded-sm border border-[#C4CCD6]/20 bg-[#030509] px-4 py-3 text-sm text-white placeholder-[#8994A5]/60 focus:border-[#1769FF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-interest"
                className="block font-mono-spec text-[11px] tracking-[0.18em] uppercase text-[#C4CCD6] mb-2"
              >
                Service / Product Interest
              </label>
              <select
                id="enquiry-interest"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full rounded-sm border border-[#C4CCD6]/20 bg-[#030509] px-4 py-3 text-sm text-white focus:border-[#1769FF] focus:outline-none"
              >
                <option value="">Select category or service</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.name}>
                    {s.name}
                  </option>
                ))}
                <option value="Complete Car Customization">Complete Car Customization</option>
                <option value="General Product Enquiry">General Product Enquiry</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="enquiry-message"
              className="block font-mono-spec text-[11px] tracking-[0.18em] uppercase text-[#C4CCD6] mb-2"
            >
              Requirements &amp; Notes
            </label>
            <textarea
              id="enquiry-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us what upgrades you are planning or preferred visit date..."
              className="w-full rounded-sm border border-[#C4CCD6]/20 bg-[#030509] px-4 py-3 text-sm text-white placeholder-[#8994A5]/60 focus:border-[#1769FF] focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#1769FF] px-6 py-4 text-xs font-semibold tracking-[0.18em] uppercase text-white transition-all duration-300 hover:bg-[#1769FF]/90 hover:shadow-[0_0_28px_rgba(23,105,255,0.55)] disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Submitting Enquiry...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Submit &amp; Request WhatsApp Quote</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
