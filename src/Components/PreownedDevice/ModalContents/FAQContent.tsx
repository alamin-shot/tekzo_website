"use client";

import { USED_PHONE_FAQ } from "@/data/PreownedDevice/usedPhoneFaq.data";

/**
 * FAQ Modal Content
 * The same questions and answers as the FAQ on the page (UsedPhoneFaq)
 */
export default function FAQContent() {
  return (
    <div className="space-y-4">
      {USED_PHONE_FAQ.map((faq) => (
        <div
          key={faq.question}
          className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200"
        >
          <h4 className="font-bold text-gray-900 mb-2 flex items-start gap-2">
            <span className="text-purple-600">Q:</span>
            <span>{faq.question}</span>
          </h4>
          <p className="text-sm text-gray-700 ml-6">{faq.answer}</p>
        </div>
      ))}
    </div>
  );
}
