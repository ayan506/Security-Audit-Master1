import { useEffect, useState } from "react";
import { useParams } from "wouter";
import Layout from "@/components/layout/Layout";
import { useMetaTags } from "@/hooks/use-meta-tags";
import NotFound from "./not-found";

const BASE = import.meta.env.BASE_URL?.replace(/\/$/, "") || "";

export default function CustomPage() {
  const { slug } = useParams<{ slug: string }>();
  const [page, setPage] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;
    fetch(`${BASE}/api/pages/${slug}`)
      .then(r => {
        if (!r.ok) { setNotFound(true); return null; }
        return r.json();
      })
      .then(data => {
        if (!data || data.status !== "published") {
          setNotFound(true);
        } else {
          setPage(data);
        }
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  useMetaTags({
    title: page?.metaTitle || page?.title || "Page",
    description: page?.metaDescription || "",
  });

  if (loading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center text-muted-foreground">
          <p>Loading...</p>
        </div>
      </Layout>
    );
  }

  if (notFound || !page) return <NotFound />;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <h1 className="text-3xl font-bold mb-6">{page.title}</h1>
        <div
          className="prose prose-sm max-w-none dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: page.content || "" }}
        />
      </div>
    </Layout>
  );
}
