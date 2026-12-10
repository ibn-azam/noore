import PerfumeDetailsClient from "@/components/dashboard/dashboardAdmin/products/PerfumeDetailsClient";
import MotionProvider from "@/components/motion/MotionProvider";
import ProductReviews from "@/components/ProductReviews";

async function getPerfume(id) {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/perfume/${id}`,
      {
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return null;
    }

    const result = await response.json();

    return result.perfume || null;
  } catch (error) {
    console.error("Error fetching perfume:", error);
    return null;
  }
}

export default async function PerfumeDetailsPage({ params }) {
  const { id } = await params;
  const perfume = await getPerfume(id);

  if (!perfume) {
    return (
      <div className="mx-auto w-[calc(100%_-_2rem)] max-w-xl py-16 text-center">
        <h2 className="font-heading text-3xl font-semibold text-[#25221F]">
          Perfume not found
        </h2>
        <p className="mt-2 text-sm text-[#77716A]">
          This product may have been deleted or the ID is invalid.
        </p>
      </div>
    );
  }

  return (
    <MotionProvider>
      <PerfumeDetailsClient perfume={perfume} />
      <ProductReviews productId={perfume._id.toString()} />
    </MotionProvider>
  );
}
