"use client";

import { User, Shield } from "lucide-react";

interface Props {
  useEpicAccount: boolean;
  onChange: (useEpic: boolean) => void;
}

export default function AccountOption({ useEpicAccount, onChange }: Props) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-900 mb-3">
        Ad Account Setup
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          onClick={() => onChange(false)}
          className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-all text-left ${
            !useEpicAccount
              ? "border-indigo-600 bg-indigo-50"
              : "border-gray-200 bg-white hover:border-gray-300"
          }`}
        >
          <User className={`w-5 h-5 mt-0.5 shrink-0 ${!useEpicAccount ? "text-indigo-600" : "text-gray-400"}`} />
          <div>
            <p className={`text-sm font-medium ${!useEpicAccount ? "text-indigo-700" : "text-gray-700"}`}>
              Use My Own Account
            </p>
            <p className="text-xs text-gray-500 mt-1">
              You provide your own ad platform accounts. No extra fees.
            </p>
          </div>
        </button>
        <button
          onClick={() => onChange(true)}
          className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-all text-left ${
            useEpicAccount
              ? "border-indigo-600 bg-indigo-50"
              : "border-gray-200 bg-white hover:border-gray-300"
          }`}
        >
          <Shield className={`w-5 h-5 mt-0.5 shrink-0 ${useEpicAccount ? "text-indigo-600" : "text-gray-400"}`} />
          <div>
            <p className={`text-sm font-medium ${useEpicAccount ? "text-indigo-700" : "text-gray-700"}`}>
              Epic Ads Managed Account
            </p>
            <p className="text-xs text-gray-500 mt-1">
              We set up and manage the accounts. +7% handling fee on ad spend.
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
