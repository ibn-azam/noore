import ReviewsClient from "@/components/dashboard/dashboardAdmin/ReviewsClient";
import Reveal from "@/components/motion/Reveal";
import MotionProvider from "@/components/motion/MotionProvider";

function ReviewsPage() {
  return (
    <MotionProvider>
      <div className="mx-auto w-[calc(100%_-_2rem)] space-y-5 py-6 md:py-8">
        <Reveal>
          <div>
            <h1 className="font-heading text-4xl font-medium leading-tight text-[#25221F] md:text-5xl">
              Reviews
            </h1>

            <p className="mt-3 text-sm leading-7 text-[#77716A]">
              Manage and monitor customer reviews across Noore.
            </p>
          </div>
        </Reveal>

        <ReviewsClient />
      </div>
    </MotionProvider>
  );
}

export default ReviewsPage;
