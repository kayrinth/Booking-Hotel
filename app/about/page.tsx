import { Metadata } from "next";
import Image from "next/image";
import { IoEyeOutline, IoLocateOutline } from "react-icons/io5";
import HeaderSection from "../components/header-section";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn more about our company, vision, and mission.",
};
const AboutPage = () => {
  return (
    <div>
      <HeaderSection title="About Us" subtitle="lorem ipsum dolor sit amet" />
      <div className="max-w-7xl mx-auto py-20 px-4">
        <div className="grid md:grid-cols-2 gap-8">
          <Image
            src="/about-image.jpg"
            alt="about image"
            width={650}
            height={579}
          />
          <div>
            <h1 className="text-5xl font-semibold text-gray-900">Who We Are</h1>
            <p className="text-gray-700 py-5 ">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Perferendis officia possimus natus sint fuga voluptates provident
              cum debitis dignissimos repellat!
            </p>
            <ul className="list-item space-y-6 pt-8">
              <li className="flex gap-5 ">
                <div className="flex-none mt-1">
                  <IoEyeOutline className="size-7" />
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold mb-1"> Vision : </h4>
                  <p className="text-gray-600">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Quidem eum nesciunt quae suscipit illum et?
                  </p>
                </div>
              </li>
              <li className="flex gap-5 ">
                <div className="flex-none mt-1">
                  <IoLocateOutline className="size-7" />
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold mb-1">Mission : </h4>
                  <p className="text-gray-600">
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                    Atque ut voluptatibus consequatur, officiis reiciendis
                    architecto magnam? Officia eum consequatur eius!s
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
