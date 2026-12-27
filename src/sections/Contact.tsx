
import React from "react";
import { socials } from "../data/socials";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ArrowUpRight } from "lucide-react";
import {useForm,ValidationError} from "@formspree/react"
import { useState } from "react";

const Contact = () => {
  const [state, handleSubmit] = useForm("mrpkonwl");

  return (
    <section id="contact" className="scroll-mt-20 py-20">
      <SectionHeading number="06" title="CONTACT" />

      <div className="grid gap-12 pt-5 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl font-medium leading-tight tracking-tight text-white sm:text-5xl">
            LET'S BUILD
            <br />
            SOMETHING.
          </h2>

          <div className="mt-7 space-y-2 text-xs text-[#32ef88]">
            <a
              href="mailto:zaibfr4@gmail.com"
              className="group relative inline-block"
            >
              zaibfr4@gmail.com
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#32ef88] transition-all duration-300 group-hover:w-full" />
            </a>

            <p>Open to opportunities</p>
            <p>India</p>
            <p>reply time: &lt; 24h</p>
          </div>

          <div className="mt-7 flex gap-5">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-zinc-400 transition-all duration-200 hover:-translate-y-0.5 hover:text-[#32ef88]"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

       
           <form
          onSubmit={handleSubmit}
          className="space-y-3"
        >
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="name..."
              id="name"
              name="name"
              required
              className="min-w-0 border border-[#263b2d] bg-[#0b140e] px-4 py-4 text-xs text-white outline-none placeholder:text-zinc-600 transition-colors duration-300 focus:border-[#32ef88]/70 focus:bg-[#101c13]"
            />

            <input
              type="email"
              placeholder="email..."
              id="email"
              name="email"
              required
              className="min-w-0 border border-[#263b2d] bg-[#0b140e] px-4 py-4 text-xs text-white outline-none placeholder:text-zinc-600 transition-colors duration-300 focus:border-[#32ef88]/70 focus:bg-[#101c13]"
            />
          </div>

          <textarea
          id="message"
          name="message"
          required
            rows={5}
            placeholder="message..."
            className="w-full resize-none border border-[#263b2d] bg-[#0b140e] px-4 py-4 text-xs text-white outline-none placeholder:text-zinc-600 transition-colors duration-300 focus:border-[#32ef88]/70 focus:bg-[#101c13]"
          />

           <ValidationError
            prefix="Email"
            field="email"
            errors={state.errors}
          />

          <ValidationError
            prefix="Message"
            field="message"
            errors={state.errors}
          />

          {state.errors && (
            <p className="text-xs text-red-400">
              Something went wrong. Please try again.
            </p>
          )}
          <button
            type="submit"
            disabled={state.submitting}
            className="cursor-pointer group flex w-full items-center justify-center gap-2 bg-[#32ef88] py-4 text-xs font-medium text-[#061009] transition-colors duration-300 hover:bg-[#23d976] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#32ef88]"
          >
            {state.submitting ? "SENDING..." : "SEND MESSAGE"}
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>

         {state.succeeded&&(
           <>
           <section id="contact" className="">
        <p className="mt-4 text-sm text-[#32ef88]">
          Thanks for reaching out! Zaib will get back to you soon. :)
        </p>
      </section>
          </>
        )}

        </form>
      </div>
    </section>
  );
};

export default Contact;


       
