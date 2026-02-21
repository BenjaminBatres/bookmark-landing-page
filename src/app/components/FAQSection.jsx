"use client";
import React from "react";
import AccordionCard from "./ui/AccordionCard";

const faqData = [
  {
    question: "What is Bookmark?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce tincidunt justo eget ultricies fringilla. Phasellus blandit ipsum quis quam ornare mattis.",
  },
  {
    question: "How can I request a new browser?",
    answer:
      "Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet. Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdie tVivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula. Suspendisse imperdiet.",
  },
  {
    question: "Is there a mobile app?",
    answer:
      "Sed consectetur quam id neque fermentum accumsan. Praesent luctus vestibulum dolor, ut condimentum urna vulputate eget. Cras in ligula quis est pharetra mattis sit amet pharetra purus. Sed sollicitudin ex et ultricies bibendum.",
  },
  {
    question: "What about other Chromium browsers?",
    answer:
      "Integer condimentum ipsum id imperdiet finibus. Vivamus in placerat mi, at euismod dui. Aliquam vitae neque eget nisl gravida pellentesque non ut velit.",
  },
];

export default function FAQSection() {
  return (
    <div className="pt-10 tablet:pt-20 pb-40 px-6 tablet:px-0">
      <div className="max-w-xl mx-auto">
        <div className="flex flex-col items-center mb-10">
          <h2 className="text-2xl tablet:text-3xl font-semibold text-Blue-950 mb-4 text-center">
            Frequently Asked Questions
          </h2>
          <p className="text-center text-gray-500 max-w-120">
            Here are some of our FAQs. If you have any other questions you’d
            like answered please feel free to email us.
          </p>
        </div>

        {faqData.map((faq, index) => (
          <AccordionCard key={index} faq={faq} />
        ))}

        <div className="flex justify-center mt-12">
          <button className="px-6 py-3 bg-Blue-600 text-white rounded-sm active:translate-y-1">
            More Info
          </button>
        </div>
      </div>
    </div>
  );
}
