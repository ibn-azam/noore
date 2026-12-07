import UsersClient from "@/components/dashboard/dashboardAdmin/UsersClient";
import Reveal from "@/components/motion/Reveal";
import MotionProvider from "@/components/motion/MotionProvider";

export default function AdminUsersPage() {
  return (
    <MotionProvider>
      <div className="mx-auto w-[calc(100%_-_2rem)] space-y-5 py-6 md:py-8">
        <Reveal>
          <div>
            <h1 className="font-heading text-4xl font-medium leading-tight text-[#25221F] md:text-5xl">
              Users
            </h1>

            <p className="mt-3 text-sm leading-7 text-[#77716A]">
              View and manage your registered customers.
            </p>
          </div>
        </Reveal>

        <UsersClient />
      </div>
    </MotionProvider>
  );
}
