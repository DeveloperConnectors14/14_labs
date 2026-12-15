import BlogComingSoon from "@/components/blog/BlogComingSoon";
import { getBlog, hasBlog } from "@/services/dataService";

const blog = getBlog();

// Not indexed while there are no posts, so search engines don't list an empty blog.
export const metadata = {
  title: blog.name,
  description: blog.description,
  ...(!hasBlog() && { robots: { index: false, follow: true } }),
};

// The post list and post pages are built with the first post (see src/data/blog.js).
function BlogPage() {
  return <BlogComingSoon />;
}

export default BlogPage;
