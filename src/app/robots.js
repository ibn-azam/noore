
export default function robots() {
  const baseUrl =
    process.env.BETTER_AUTH_URL;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard/", "/user/profile", "/checkout"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
