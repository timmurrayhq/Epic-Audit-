"use client";

import { Calendar } from "lucide-react";
import { EstimateResult } from "@/lib/types";
import { BOOKING_URL } from "@/lib/config";
import LeadCaptureForm from "./LeadCaptureForm";

interface Props {
  estimate: EstimateResult | null;
}

export default function BookingSection({ estimate }: Props) {
  return (
    <section id="booking" className="py-16 sm:py-20 bg-white scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">Ready to Get Started?</h2>
          <p className="mt-3 text-gray-600">
            Book a free 15-minute discovery call or send us your details.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <LeadCaptureForm estimate={estimate} />
          </div>
          <div className="bg-gray-50 rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Book a Discovery Call</h3>
                <p className="text-sm text-gray-500">15 minutes, no obligation</p>
              </div>
            </div>
            {BOOKING_URL ? (
              <iframe
                src={BOOKING_URL}
                className="w-full h-[500px] rounded-lg border-0"
                title="Book a Call"
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-[400px] bg-white rounded-lg border-2 border-dashed border-gray-200">
                <Calendar className="w-12 h-12 text-gray-300 mb-4" />
                <p className="text-sm text-gray-500 text-center px-4 mb-2">
                  Booking calendar will be available here.
                </p>
                <p className="text-xs text-gray-400 text-center px-4">
                  Go High Level embed — coming soon
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
