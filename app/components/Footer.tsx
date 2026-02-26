"use client";
import Link from "next/link";
import { MagicButton } from "./buttons/MagicButton";
import { SectionWrapper } from "./HigherOrderComponents";

const Footer = () => {	

	return (
    <footer id="contact" className="mt-10 md:mb-auto">
      <div className="flex flex-col items-center">
        <h1 className="sectionHeadText text-center lg:max-w-[45vw]">
          Want to work with  <span className="text-purple">me</span>?
        </h1>

        <p className="my-5 text-center text-white-200 text-[20px] md:mt-10">
          Let&apos;s discuss how I can help you achieve your goals.
        </p>

        <Link
          href={`mailto:flywing.tech.1214@gmail.com`}
          target="_blank"
          rel="noreferrer noopener"
          className="md:mt-10"
        >
          <MagicButton
            title="Contact Me!"
            position="right"
            asChild
          />
        </Link>
      </div>

      <div className="mt-24 flex flex-col items-center justify-between md:flex-row">
        <p className="text-sm font-light md:text-base md:font-normal">
          All rights reserved. &copy; {new Date().getFullYear()}{" "}
          <Link
            href="#"
            rel="noreferrer noopener"
            className="text-purple"
          >
            Daniel
          </Link>
        </p>
      </div>
    </footer>
  );
};

export default SectionWrapper(Footer, "");
