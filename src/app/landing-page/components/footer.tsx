import { Button } from "@/components/ui/button";
import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import Link from "next/link";
import { salesColours } from "@/components/site/layout";
import { CONTACT_DETAILS } from "@/utils/constants";

const benefits = [
  "Support regulatory compliance",
  "Improve operational visibility",
  "Standardise fleet processes",
];

type Props = {
  /** Text of the second button, which then takes the "Talk to Sales" blue; it leads to the page's contact section. */
  salesLabel?: string;
};

export default function Footer({ salesLabel }: Props) {
  return (
    <div className="bg-white font-montserrat mx-4 lg:mx-12">
      {/* Wrapped Section with Common Blue Background */}
      <div className="bg-[#0C495D] text-white text-center rounded-t-md lg:rounded-t-[3rem] xl:rounded-t-[3rem]">
        {/* Top Section */}
        <div className="py-16 px-4 md:rounded-t-4xl lg:rounded-t-[3rem] xl:rounded-t-[3rem]">
          <h2 className="text-2xl md:text-3xl font-medium mb-4">
            Reduce downtime. Protect asset value. <br />
            Support decarbonisation.
          </h2>
          <div className="flex flex-col md:flex-row justify-center items-start space-y-4 md:space-y-0 md:space-x-4 mb-8">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start space-x-2">
                <BadgeCheck className="text-blue-400 w-5 h-5 flex-shrink-0 mt-1" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          {/* Buttons Section */}
          <div className="flex justify-center space-x-4">
            <Link href="#contactus" passHref>
              <Button className="bg-[#31C4F5] text-white py-2 px-6 hover:text-[#13627c]  hover:bg-white rounded-40px">
                Get Started
              </Button>
            </Link>
            <Link href="#contactus" passHref>
              <Button className={`border border-white py-2 px-6 rounded-40px ${salesLabel ? salesColours : "text-white bg-[#0C495D]"}`}>
                {salesLabel ?? "Book a Demo"}
              </Button>
            </Link>
          </div>
        </div>

        {/* Horizontal Divider */}
        <div className="w-[70%] h-[1px] bg-white mx-auto"></div>

        {/* Bottom Section - Centered Within the Divider Width */}
        <div className="max-w-[70%] mx-auto py-8 px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col items-center md:items-start text-center md:text-left w-full">
              {/* Increased Logo Size */}
              <Image
                src="/aquanova-logo-light.webp"
                alt="Aquanova logo"
                width={360}
                height={61}
                className="mb-2 h-auto w-[170px] md:-ml-1"
              />
              <p>© 2026 Aquanova</p>

              <p>All rights reserved.</p>
            </div>
            <div className="flex flex-col items-center md:items-end text-center md:text-right">
              <p>Contact us</p>
              <p>{CONTACT_DETAILS.whatsappNumber}</p>
              <p>{CONTACT_DETAILS.email}</p>
              <div className="flex space-x-4 mt-2">
                <a href="#">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#">
                  <i className="fab fa-linkedin"></i>
                </a>
                <a href="#">
                  <i className="fas fa-envelope"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>{" "}
      {/* This was missing */}
    </div>
  );
}
