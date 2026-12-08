import type { NextConfig } from "next";

// Town pages we no longer list. Send any old links or search results home.
const droppedTowns = ["west-mifflin","pleasant-hills","baldwin","whitehall","brentwood","south-park","munhall","dravosburg","clairton","elizabeth"];

const nextConfig: NextConfig = {
  async redirects() {
    return droppedTowns.map((slug) => ({ source: `/retaining-walls/${slug}`, destination: "/", permanent: true }));
  },
};

export default nextConfig;
